const WEBRTC_ICE_CONFIGURATION = {
    "iceServers": [{"urls": "stun:turn.demisco.com:5349"},
        {
            "urls": "turn:turn.demisco.com:5349",
            "credential": "turn",
            "username": "turn"
        }]
}

const WEBRTC_AUDIO_ELEMENT_ID = "remoteVideo"
let rtcConnection = null
let userMediaDevices;
const closeRtcPeerConnection = () => {
    console.log('closeRtcPeerConnection  >> ', new Date())
    removeAudioElement()
    if (rtcConnection) {
        rtcConnection.close()
        rtcConnection = null;
        console.debug('rtcConnection closed.')
    }
}

const createRtcConnection = () => {
    rtcConnection = new RTCPeerConnection(WEBRTC_ICE_CONFIGURATION)
    rtcConnection.onicecandidate = ({candidate}) => {
        if (candidate) {
            sendRtcEvent('CANDIDATE', candidate)
        }
    }
    rtcConnection.addEventListener('track', ({track, streams}) => {
        let remoteElement = document.getElementById('remoteVideo')
        if (remoteElement.srcObject === streams[0]) {
            remoteElement.srcObject.addTrack(track)
        } else {
            remoteElement.srcObject = streams[0]
        }
        })
    rtcConnection.onconnectionstatechange = (event) => {
        switch (rtcConnection.connectionState) {
            case "connected":
                console.log('WebRTC connected')
                break;
            case "disconnected":
            case "failed":
            case "closed":
                endCall()
                break;
        }
    }
}

const initRtcPeerConnection = async () => {
    closeRtcPeerConnection()
    createAudioElement()
    createRtcConnection()
    return getUserMediaDevices().then(mediaStream => {
        let mediaStreamTracks = mediaStream.getTracks();
        if (!mediaStreamTracks || mediaStreamTracks.length < 1) {
            throw new Error('call error')
        }
        for (const track of mediaStreamTracks) {
            rtcConnection.addTrack(track, mediaStream)
        }
        let localElement = document.getElementById('localVideo')
        localElement.srcObject = mediaStream
        return rtcConnection
    }).catch(handleRtcErrors)
}

function sendOffer() {
    rtcConnection.createOffer({
        iceRestart: true,
        offerToReceiveAudio: true,
        offerToReceiveVideo: true
    }).then(offer => {
        rtcConnection.setLocalDescription(offer).then(() => sendRtcEvent('OFFER', {
            sdp: offer.sdp,
            type: offer.type
        }))
    }).catch(handleRtcErrors)
}

function onOffer(offer) {
    rtcConnection
        .setRemoteDescription(new RTCSessionDescription(offer))
        .then(() => {
            rtcConnection.createAnswer().then((answer) => {
                rtcConnection.setLocalDescription(answer).then(() => sendRtcEvent('ANSWER', {
                    sdp:answer.sdp,
                    type:answer.type
                }))
            }).catch(handleRtcErrors)
        }).catch(handleRtcErrors)
}

function onRTCIceCandidate(iceCandidate) {
    if (iceCandidate && rtcConnection && rtcConnection.currentRemoteDescription) {
        rtcConnection.addIceCandidate(new RTCIceCandidate(iceCandidate)).catch(handleRtcErrors)
    }
}

function onAnswer(answer) {
    if (answer && !rtcConnection.currentRemoteDescription) {
        rtcConnection.setRemoteDescription(new RTCSessionDescription(answer))
    }
}

const handleRtcEvents = (eventType, rtcObject) => {
    console.debug('rtcEvent >', eventType)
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

const handleRtcErrors = error => {
    console.error('handleRtcErrors >>> ', error)
    let errorMessage;
    if (error.name && error.message) {
        errorMessage = error.name + ": " + error.message
    } else if (error.name) {
        errorMessage = error.name
    } else {
        errorMessage = 'Error.internalServiceError'
    }
    let errorElement = document.getElementById("error-msg");
    errorElement.innerText = error.message
    errorElement.removeAttribute("hidden")
    alert(errorMessage);
    //throw error
}

function printMeetingInfo(text) {
    let errorElement = document.getElementById("meeting-info");
    errorElement.innerText = errorElement.innerText + text + "\n"
}

function endCall() {
    closeRtcPeerConnection()
    sendRtcEvent('END_CALL', {})
}

async function getUserMediaDevices() {
    const mediaStreamConstraints = {
        'video': true,
        'audio': true
    }
    return getConnectedMediaDevices(mediaStreamConstraints)
        .then(connectedMediaDevices => {
            userMediaDevices = connectedMediaDevices
            return navigator.mediaDevices.getUserMedia(connectedMediaDevices)
        })
}

const removeAudioElement = () => {
    ['remoteVideo', 'localVideo'].forEach(eId => {
        let element = document.getElementById(eId)
        if (element.srcObject) {
            element.pause()
            element.srcObject.getTracks().forEach(track => track && track.stop())
            element.srcObject = null
            console.debug(`stop audio's tracks`)
            //document.body.removeChild(audioElement)
        }
    })
}

const createAudioElement = () => {
    removeAudioElement()
    /*let audioElement = document.createElement('video')
    audioElement.setAttribute('id', WEBRTC_AUDIO_ELEMENT_ID)
    audioElement.setAttribute('autoplay', 'true')
    audioElement.setAttribute('controls', 'true')
    audioElement.setAttribute('hidden', 'false')
    document.body.appendChild(audioElement)*/
}