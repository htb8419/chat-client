import EventDispatcher from "../util/EventDispatcher";
import {EventTypes} from "../../model";

import EventDispatcher from "../util/EventDispatcher";
import EventTypes from "../model/EventTypes";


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
const getOrCreateRtcConnection = () => {
    if (window.rtcPeerConnection) {
        return  Promise.resolve(window.rtcPeerConnection)
    }
    return createPeerConnection().then(rtcPeerConnection=>{
        window.rtcPeerConnection=rtcPeerConnection
        return rtcPeerConnection
    })
}
const getRtcConnection = () => {
    if (window.rtcPeerConnection) {
        return window.rtcPeerConnection
    }
    throw new Error('There is not rtcConnection')
}
const createPeerConnection = () => {
    let rtcConnection = new RTCPeerConnection(WEBRTC_ICE_CONFIGURATION)
    rtcConnection.oniceconnectionstatechange = (e) => {
        console.log('rtcConnection.oniceconnectionstatechange >> ', rtcConnection.iceConnectionState, e)
        if (rtcConnection.iceConnectionState === 'disconnected') {
            rtcConnection.close()
            window.rtcPeerConnection = null
        } else if (rtcConnection.iceConnectionState === 'failed') {
            //window.rtcPeerConnection = null
        }

    }
    rtcConnection.onicecandidate = (event) => {

        if (event.candidate) {
            sendEvent(EventTypes.WEBRTC_CANDIDATE, event.candidate);
        }
    };
    rtcConnection.addEventListener('track', (event) => {
        let mediaStream = new MediaStream();
        mediaStream.addTrack(event.track);
        let audioElement = document.querySelector('#audioElement');
        audioElement.srcObject = mediaStream;
    });
    return registerMediaDevices(rtcConnection)
}
const registerMediaDevices = (rtcConnection) => {
    return  navigator.mediaDevices.getUserMedia(WEBRTC_MEDIA_STREAM_CONSTRAINTS)
        .then(stream => {
            stream.getTracks().forEach(track => {
                console.log('addTrack >> ', track)
                rtcConnection.addTrack(track, stream);
            })
            return rtcConnection
        }).catch(error => {
            console.error('Error accessing media devices.', error);
        })

}

function sendOffer() {
    getOrCreateRtcConnection().then(rtcConnection=>{
        console.log('onOffer rtcConnection >> ', rtcConnection.getLocalStreams())
        rtcConnection.createOffer((offer) => {
            sendEvent(EventTypes.WEBRTC_OFFER, offer)
            rtcConnection.setLocalDescription(offer)
        }, (error) => {
            alert("An error has occurred." + error);
        })
    })
}

function onOffer(offer) {
    getOrCreateRtcConnection().then(rtcConnection=>{
        rtcConnection.setRemoteDescription(new RTCSessionDescription(offer))
            .then(() => {
                rtcConnection.createAnswer((answer) => {
                    sendEvent(EventTypes.WEBRTC_ANSWER, answer)
                    rtcConnection.setLocalDescription(answer)
                }, (error) => {
                    alert("oops..." + error);
                })
            })
    })
}

function onAnswer(answer) {
    try {
        let rtcConnection = getRtcConnection()
        rtcConnection.setRemoteDescription(new RTCSessionDescription(answer))
    } catch (e) {
        console.error("error answer >> ", e)
    }
}

function onIceCandidate(iceCandidate) {
    try {
        let rtcConnection = getRtcConnection()
        rtcConnection.addIceCandidate(new RTCIceCandidate(iceCandidate))
    } catch (e) {
        console.error("error onIceCandidate >> ", e)
    }
}
getOrCreateRtcConnection()
const webRtcRegisterEventListener = () => {
    EventDispatcher.registerEventListener(EventTypes.WEBRTC_OFFER, ({payload}) => onOffer(payload))
    EventDispatcher.registerEventListener(EventTypes.WEBRTC_ANSWER, ({payload}) => onAnswer(payload))
    EventDispatcher.registerEventListener(EventTypes.WEBRTC_CANDIDATE, ({payload}) => onIceCandidate(payload))
}

function sendEvent(event, payload) {
    return chatManager.buildAndSendEvent(event, payload)
}

export {webRtcRegisterEventListener, sendOffer}

function sendEvent(event,payload) {
    window.chatService.buildAndSendEvent(event,payload)
}
export {createPeerConnection, webRtcRegisterEventListener, sendOffer}
