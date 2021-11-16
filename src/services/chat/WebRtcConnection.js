import EventDispatcher from "../../utils/EventDispatcher";
import EventTypes from "../../model/EventTypes";

let rtcConnection;

const createPeerConnection = () => {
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

    rtcConnection = new RTCPeerConnection(WEBRTC_ICE_CONFIGURATION);
    rtcConnection.onicecandidate = (event) => {
        if (event.candidate) {
            chatManager.sendEventMessage(EventTypes.WEBRTC_CANDIDATE, event.candidate);
        }
    };
    rtcConnection.addEventListener('track', (event) => {
        let mediaStream = new MediaStream();
        mediaStream.addTrack(event.track);
        let audioElement = document.querySelector('#audioElement');
        audioElement.srcObject = mediaStream;
    });

    navigator.mediaDevices
        .getUserMedia(WEBRTC_MEDIA_STREAM_CONSTRAINTS)
        .then(stream => {
            stream.getTracks().forEach(track => {
                rtcConnection.addTrack(track, stream);
            });
        }).catch(error => {
        console.error('Error accessing media devices.', error);
    });
}

function sendOffer() {
    rtcConnection.createOffer((offer) => {
        chatManager.sendEventMessage(EventTypes.WEBRTC_OFFER, offer);
        rtcConnection.setLocalDescription(offer);
    }, (error) => {
        alert("An error has occurred." + error);
    })
}

function onOffer(offer) {
    rtcConnection.setRemoteDescription(new RTCSessionDescription(offer))
        .then(() => {
            rtcConnection.createAnswer((answer) => {
                rtcConnection.setLocalDescription(answer);
                chatManager.sendEventMessage(EventTypes.WEBRTC_ANSWER, answer);
            }, (error) => {
                alert("oops..." + error);
            });
        })
}

function onAnswer(answer) {
    rtcConnection.setRemoteDescription(new RTCSessionDescription(answer))
}

const webRtcRegisterEventListener = () => {
    EventDispatcher.registerEventListener(EventTypes.WEBRTC_OFFER, ({payload}) => onOffer(payload))
    EventDispatcher.registerEventListener(EventTypes.WEBRTC_ANSWER, ({payload}) => onAnswer(payload))
    EventDispatcher.registerEventListener(EventTypes.WEBRTC_CANDIDATE, ({payload}) => rtcConnection.addIceCandidate(new RTCIceCandidate(payload)))
};
export {createPeerConnection, webRtcRegisterEventListener, sendOffer}
