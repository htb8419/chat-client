import {EventTypes} from "../../model";

const WEBRTC_ICE_CONFIGURATION = {
    "iceServers": [{"urls": "stun:stun.l.google.com:19302"},
        {
            "urls": "turn:core-dev2.demisco.com:3478",
            "username": "turn",
            "credential": "turn"
        }]
}
const WEBRTC_MEDIA_STREAM_CONSTRAINTS = {
    'video': false,
    'audio': true
}

let rtcConnection=null;

const closeRtcPeerConnection = () => {
    if (rtcConnection) {
        rtcConnection.close()
        rtcConnection = null;
    }
}
const createAudioElement = () => {
    let audioElement = document.getElementById("web-rtc-audio")
    if (audioElement) {
        document.body.removeChild(audioElement)
    }
    audioElement = document.createElement('audio')
    audioElement.setAttribute('id', 'web-rtc-audio')
    audioElement.setAttribute('autoplay', 'true')
    audioElement.setAttribute('controls', 'true')
    audioElement.setAttribute('hidden', 'true')
    document.body.appendChild(audioElement)
    return audioElement
}
const initRtcPeerConnection = () => {
    //closeRtcPeerConnection()
    if(rtcConnection){
        return Promise.resolve(rtcConnection)
    }
    rtcConnection = new RTCPeerConnection(WEBRTC_ICE_CONFIGURATION)
    /*rtcConnection.oniceconnectionstatechange = (e) => {
        console.log('rtcConnection.oniceconnectionstatechange >> ', rtcConnection.iceConnectionState, e)
        if (rtcConnection.iceConnectionState === 'disconnected') {
            rtcConnection.close()
            rtcConnection = null
        } else if (rtcConnection.iceConnectionState === 'failed') {
        }
    }*/
    rtcConnection.onicecandidate = ({candidate}) => {
        console.log('rtcConnection.onicecandidate >> ', candidate)
        if(candidate){
            sendEvent(EventTypes.WEBRTC_CANDIDATE, candidate)
        }
    }
    //let audioElement = document.querySelector('#audioElement')
    let audioElement = createAudioElement()
    rtcConnection.addEventListener('track', ({track}) => {
        let mediaStream = new MediaStream()
        mediaStream.addTrack(track)
        audioElement.srcObject = mediaStream
    })

    return navigator.mediaDevices.getUserMedia(WEBRTC_MEDIA_STREAM_CONSTRAINTS)
        .then(stream => {
            stream.getTracks().forEach(track => rtcConnection.addTrack(track, stream))
            return rtcConnection
        }).catch(error => {
            console.error('Error accessing media devices.', error)
            return error
        })
}

function sendWebRtcOffer() {
    initRtcPeerConnection().then(rtcConnection => {
        console.log('onOffer rtcConnection >> ', rtcConnection.getLocalStreams())
        rtcConnection.createOffer((offer) => {
            sendEvent(EventTypes.WEBRTC_OFFER, offer)
            rtcConnection.setLocalDescription(offer).then(value => {
                console.log('after setLocalDescription >> ',value)
            })
        }, (error) => {
            alert("An error has occurred." + error)
        })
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
    try {
        console.log("onRTCIceCandidate >>  ",iceCandidate)
        if (iceCandidate) {
            rtcConnection.addIceCandidate(new RTCIceCandidate(iceCandidate))
        }
    } catch (e) {
        console.log("error onRTCIceCandidate >>  ", e, " variables [ ", rtcConnection, " ]")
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

initRtcPeerConnection()
export {dispatchWebRtcEvent, initRtcPeerConnection, sendWebRtcOffer}
