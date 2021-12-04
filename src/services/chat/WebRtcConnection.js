import EventDispatcher from "../../utils/EventDispatcher";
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

let rtcConnection;

const initRtcPeerConnection = () => {
    rtcConnection = new RTCPeerConnection(WEBRTC_ICE_CONFIGURATION)
    rtcConnection.oniceconnectionstatechange = (e) => {
        console.log('rtcConnection.oniceconnectionstatechange >> ', rtcConnection.iceConnectionState, e)
        if (rtcConnection.iceConnectionState === 'disconnected') {
            rtcConnection.close()
            rtcConnection = null
        } else if (rtcConnection.iceConnectionState === 'failed') {

        }

    }
    rtcConnection.onicecandidate = ({candidate}) => {
        if (candidate) {
            sendEvent(EventTypes.WEBRTC_CANDIDATE, candidate);
        }
    };
    rtcConnection.addEventListener('track', ({track}) => {
        let mediaStream = new MediaStream();
        mediaStream.addTrack(track);
        let audioElement = document.querySelector('#audioElement');
        audioElement.srcObject = mediaStream;
    });

    return navigator.mediaDevices.getUserMedia(WEBRTC_MEDIA_STREAM_CONSTRAINTS)
        .then(stream => {
            stream.getTracks().forEach(track => rtcConnection.addTrack(track, stream))
            return rtcConnection
        }).catch(error => {
            console.error('Error accessing media devices.', error);
            return error
        })
}

function sendOffer() {
    console.log('onOffer rtcConnection >> ', rtcConnection.getLocalStreams())
    rtcConnection.createOffer((offer) => {
        sendEvent(EventTypes.WEBRTC_OFFER, offer)
        rtcConnection.setLocalDescription(offer)
    }, (error) => {
        alert("An error has occurred." + error);
    })
}

function onOffer(offer) {
    rtcConnection.setRemoteDescription(new RTCSessionDescription(offer))
        .then(() => {
            rtcConnection.createAnswer((answer) => {
                sendEvent(EventTypes.WEBRTC_ANSWER, answer)
                rtcConnection.setLocalDescription(answer)
            }, (error) => {
                alert("oops..." + error);
            })
        })
}

const dispatchWebRtcEvent = (eventType, detail)  => {
    if(eventType===EventTypes.WEBRTC_CONNECTION_REQUEST){
        initRtcPeerConnection().then(()=>{
            sendEvent(EventTypes.WEBRTC_CONNECTION_RESPONSE,{})
        })
    }else if(eventType===EventTypes.WEBRTC_OFFER){
        onOffer(detail.payload)
    }else if(eventType===EventTypes.WEBRTC_ANSWER){
        rtcConnection.setRemoteDescription(new RTCSessionDescription(detail.payload))
    }else if(eventType===EventTypes.WEBRTC_CANDIDATE){
        rtcConnection.addIceCandidate(new RTCIceCandidate(detail.payload))
    }
}
function sendEvent(event, payload) {
    window.chatService.buildAndSendEvent(event, payload)
}

export {dispatchWebRtcEvent, sendOffer}
