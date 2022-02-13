import {WindowEvents} from "../model"
import postMessageToParent from "./postMessageToParent"

const SCREEN_RECORDING_MAX_TIME = 60_000
const SCREEN_RECORDED_SUBTYPE = "webm"
const SCREEN_RECORDED_MIME_TYPE = "video/" + SCREEN_RECORDED_SUBTYPE
const MEDIA_TYPES = [
    `video/webm\;codecs=vp8`,
    `video/webm\;codecs=vp9, opus`,
    `video/webm\;codecs=h264, opus`,
];

function getMimeTypeSupport() {

    let mimeType = null;
    for (let i in MEDIA_TYPES) {
        if (window.MediaRecorder.isTypeSupported(MEDIA_TYPES[i])) {
            mimeType = MEDIA_TYPES[i]
            break;
        }
    }
    if (!mimeType) {
        throw new Error('mediaType not supported');
    }
    return mimeType;
}

async function getVoiceDisplayStream() {
    try {

        const width = window.screen.width * (window.devicePixelRatio || 1)
        const height = window.screen.height * (window.devicePixelRatio || 1)
        const displayStream = await window.navigator.mediaDevices.getDisplayMedia({
            video: {
                width,
                height,
                frameRate: 10,
                mediaSource: "screen"
            }, audio: false
        });
        //const voiceStream = await navigator.mediaDevices.getUserMedia({audio: true, video: false});
        //return new MediaStream([...displayStream.getTracks(), ...voiceStream.getAudioTracks()]);
        return new MediaStream([...displayStream.getTracks()]);
    } catch (ex) {
        alert(`error in getting stream: ${ex}`)
    }
}

async function startScreenRecording(onBeforeStart) {
    let mediaRecorder;
    let recordingTimeout;
    try {
        const stream = await getVoiceDisplayStream();
        let recordedChunks = [];
        let mimeType = getMimeTypeSupport();
        mediaRecorder = new window.MediaRecorder(stream, {mimeType: mimeType});

        mediaRecorder.ondataavailable = function (e) {
            if (e.data.size > 0) {
                recordedChunks.push(e.data);
            }
        };
        postMessageToParent(WindowEvents.HIDE_WINDOW)
        mediaRecorder.start();
        recordingTimeout = setTimeout(() => {
            if (mediaRecorder && mediaRecorder.state === 'recording') {
                mediaRecorder.stop();
            }
        }, SCREEN_RECORDING_MAX_TIME)

        return new Promise(resolve => {
            mediaRecorder.onstop = () => {
                if (recordingTimeout) {
                    clearTimeout(recordingTimeout)
                    recordingTimeout = null;
                }
                stream.getTracks().forEach(track => track.stop())

                let fileName = `screen-record-${Date.now()}.${SCREEN_RECORDED_SUBTYPE}`;
                let file = (new File(recordedChunks, fileName, {
                    type: SCREEN_RECORDED_MIME_TYPE,
                }));
                recordedChunks = []
                resolve(file);
            };
        }).then(file => {
            window.chatService.uploadFile(file)
            postMessageToParent(WindowEvents.SHOW_WINDOW)
        })
    } catch (ex) {
        if (mediaRecorder && mediaRecorder.state === 'recording') {
            mediaRecorder.stop();
        }
        alert(`error in recording: ${ex}`)
    }
}

export {startScreenRecording}
