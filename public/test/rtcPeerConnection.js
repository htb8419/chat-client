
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

const closeRtcPeerConnection = () => {
    console.log('closeRtcPeerConnection  >> ', new Date())
    if (rtcConnection) {
        removeAudioElement()
        rtcConnection.removeTrack(rtcRtpSender)
        rtcConnection.close()
        rtcConnection = null;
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
        errorMessage = 'Error.internalServiceError'
    }

    alert(errorMessage);
    //throw error
}

function endCall() {
    closeRtcPeerConnection()
    sendRtcEvent('END_CALL',{})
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
                sendRtcEvent('CANDIDATE', candidate)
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
                    console.log('WebRTC connected')
                    break;
                case "disconnected":
                    endCall()
                    break;
                case "failed":
                    endCall()
                    break;
                case "closed":
                    endCall()
                    break;
            }
        }
    }
    return navigator.mediaDevices.getUserMedia(WEBRTC_MEDIA_STREAM_CONSTRAINTS).then(stream => {
        setUserMedia(stream)
        return rtcConnection
    }).catch(handleRtcErrors)
}

function sendOffer() {
    initRtcPeerConnection().then(rtcConnection => {
        console.log('sendWebRtcOffer >> ', rtcConnection)
        rtcConnection.createOffer({iceRestart: true}).then(offer => {
            sendRtcEvent('OFFER', offer)
            rtcConnection.setLocalDescription(offer)
        }).catch(error => {
            alert("An error has occurred." + error)
        })
    }).catch(error => {
        //handleRtcErrors(error)
        // EventDispatcher.dispatchEvent(EventTypes.REJECT_VOICE_CALL, {})
    })
}

function onOffer(offer) {
    rtcConnection
        .setRemoteDescription(new RTCSessionDescription(offer))
        .then(() => {
            rtcConnection.createAnswer((answer) => {
                sendRtcEvent('ANSWER', answer)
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

function onAnswer(answer) {
    rtcConnection.setRemoteDescription(new RTCSessionDescription(answer))
}

const handleRtcEvents = (eventType, rtcObject) => {
    console.debug('rtcEvent >',eventType)
    switch (eventType) {
        case 'CALL_REQUEST':
            initRtcPeerConnection().then(() => {
                sendRtcEvent('CALL_ACCEPTED', {})
            })
            break
        case 'CALL_ACCEPTED':
            sendOffer()
            break
        case 'OFFER':
            onOffer(rtcObject)
            break
        case 'ANSWER':
            onAnswer(rtcObject)
            break
        case 'CANDIDATE':
            onRTCIceCandidate(rtcObject)
            break
        case 'END_CALL':
            closeRtcPeerConnection()
            break
    }
}

function sendRtcEvent(state, rtcObject) {
    sendMessage('EVENT', {
        type: 'WRTC',
        state,
        rtcObject
    })
}
