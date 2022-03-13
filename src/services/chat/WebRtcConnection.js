import {EventTypes, SubjectTypes} from "../../model"
import I18nMessages from "../../utils/I18nMessages"
import notify from "../../utils/notify";
import EventDispatcher from "../../utils/EventDispatcher";
import {CallStateCodes} from "../../model/VoiceCallState";
import {updateSharedState} from "../../states/sharedState";

const WEBRTC_ICE_CONFIGURATION = {
    "iceServers": [{"urls": "stun:turn.demisco.com:5349"},
        {
            "urls": "turn:turn.demisco.com:5349",
            "credential": "turn",
            "username": "turn"
        }]
}
const WEBRTC_MEDIA_STREAM_CONSTRAINTS = {
    'video': false,
    'audio': {
        echoCancellation: true,
        noiseSuppression: true,
    }
}
const WEBRTC_AUDIO_ELEMENT_ID = "web-rtc-audio"
let rtcConnection = null, rtcRtpSender = null

const closeRtcPeerConnection = (force = false) => {
    console.log('closeRtcPeerConnection  >> ', new Date())
    if (rtcConnection) {
        removeAudioElement()
        rtcConnection.removeTrack(rtcRtpSender)
        rtcConnection.close()
        rtcConnection = null;
    }
    if (!force) {

    }
}

const removeAudioElement = () => {
    let audioElement = document.getElementById(WEBRTC_AUDIO_ELEMENT_ID)
    if (audioElement) {
        let stream = audioElement.srcObject
        if (stream && stream.getTracks()) {
            stream.getTracks().forEach(track => track.stop())
            stream = null
        }
        audioElement.pause()
        audioElement.srcObject = null
        document.body.removeChild(audioElement)
    }
}

const createAudioElement = () => {
    removeAudioElement()
    let audioElement = document.createElement('audio')
    audioElement.setAttribute('id', WEBRTC_AUDIO_ELEMENT_ID)
    audioElement.setAttribute('autoplay', 'true')
    audioElement.setAttribute('controls', 'true')
    audioElement.setAttribute('hidden', 'true')
    document.body.appendChild(audioElement)
    return audioElement
}
const handleRtcErrors = error => {
    let errorMessage;
    if (error.name) {
        errorMessage = error.name
        if (!errorMessage) {
            errorMessage = error.name + ": " + error.message
        }
    } else {
        errorMessage = I18nMessages.Error.internalServiceError
    }

    notify(errorMessage, 'error');
    //throw error
}

const initRtcPeerConnection = async () => {
    // closeRtcPeerConnection(true)
    if (rtcConnection) {
        return rtcConnection
    }
    console.log('create new RtcPeerConnection')
    const setUserMedia = (stream) => {
        rtcConnection = new RTCPeerConnection(WEBRTC_ICE_CONFIGURATION)
        rtcConnection.onicecandidate = ({candidate}) => {
            if (candidate) {
                sendEvent(EventTypes.WEBRTC_CANDIDATE, candidate)
            }
        }
        rtcConnection.addEventListener('track', ({track}) => {
            let mediaStream = new MediaStream()
            mediaStream.addTrack(track)
            audioElement.srcObject = mediaStream
        })
        let audioElement = createAudioElement()
        let mediaStreamTracks = stream.getAudioTracks();
        if (!mediaStreamTracks || mediaStreamTracks.length < 1) {
            throw new Error('call error')
        }
        rtcRtpSender = rtcConnection.addTrack(mediaStreamTracks[0], stream)

        rtcConnection.onconnectionstatechange = (event) => {
            switch (rtcConnection.connectionState) {
                case "connected":
                    let voiceCallState = {startTime: new Date(), state: CallStateCodes.CALLING}
                    updateSharedState(SubjectTypes.VOICE_CALL, voiceCallState)
                    console.log('WebRTC connected')
                    break;
                case "disconnected":
                    window.chatService.endCall()
                    break;
                case "failed":
                    window.chatService.endCall()
                    break;
                case "closed":
                    window.chatService.endCall()
                    break;
            }
        }
    }
    return navigator.mediaDevices.getUserMedia(WEBRTC_MEDIA_STREAM_CONSTRAINTS).then(stream => {
        setUserMedia(stream)
        return rtcConnection
    }).catch(handleRtcErrors)
}

function sendWebRtcOffer() {
    initRtcPeerConnection().then(rtcConnection => {
        console.log('sendWebRtcOffer >> ', rtcConnection)
        rtcConnection.createOffer({iceRestart: true}).then(offer => {
            sendEvent(EventTypes.WEBRTC_OFFER, offer)
            rtcConnection.setLocalDescription(offer)
        }).catch(error => {
            alert("An error has occurred." + error)
        })
    }).catch(error => {
        //handleRtcErrors(error)
        EventDispatcher.dispatchEvent(EventTypes.REJECT_VOICE_CALL, {})
    })
}

function onOffer(offer) {
    rtcConnection
        .setRemoteDescription(new RTCSessionDescription(offer))
        .then(() => {
            rtcConnection.createAnswer((answer) => {
                sendEvent(EventTypes.WEBRTC_ANSWER, answer)
                rtcConnection.setLocalDescription(answer)
            }, (error) => {
                alert("oops..." + error);
            })
        }).catch(error => {
        alert("oops..." + error)
    })
}

function onRTCIceCandidate(iceCandidate) {
    if (iceCandidate && rtcConnection && rtcConnection.currentRemoteDescription) {
        rtcConnection.addIceCandidate(new RTCIceCandidate(iceCandidate)).catch((err) => {
            console.error("error onRTCIceCandidate >>  ", err, " variables [ ", rtcConnection, " ]")
        })
    }
}

const dispatchWebRtcEvent = (eventType, detail) => {
    if (eventType === EventTypes.WEBRTC_OFFER) {
        onOffer(detail.payload)
    } else if (eventType === EventTypes.WEBRTC_ANSWER) {
        rtcConnection.setRemoteDescription(new RTCSessionDescription(detail.payload))
    } else if (eventType === EventTypes.WEBRTC_CANDIDATE) {
        onRTCIceCandidate(detail.payload)
    }
}

function sendEvent(event, payload) {
    window.chatService.buildAndSendEvent(event, payload)
}


export {dispatchWebRtcEvent, initRtcPeerConnection, sendWebRtcOffer, closeRtcPeerConnection}
