const SCREENSHOT_MIME_TYPE = 'image/jpeg'

async function takeScreenshot(onBeforeStart) {
    let stream = await navigator.mediaDevices.getDisplayMedia({audio: false, video: true});
    const video = document.createElement('video')
    if (onBeforeStart) {
        onBeforeStart();
    }
    video.onpause = () => {
        stream.getTracks().forEach((track) => {
            track.stop()
        })
    }
    setTimeout(() => {
        video.srcObject = stream
    }, 300)

    return new Promise((resolve) => {
        video.onloadeddata = () => {
            video.play()
            video.pause()
            const canvas = document.createElement('canvas')
            canvas.width = video.videoWidth
            canvas.height = video.videoHeight
            const context = canvas.getContext('2d')
            context.drawImage(video, 0, 0, video.videoWidth, video.videoHeight)
            resolve(canvas)
        }
    }).then(canvas => {
        return new Promise(resolve => canvas.toBlob((blob) => {
            let file = new File([blob], `screenshot-${Date.now()}.jpeg`, {type: SCREENSHOT_MIME_TYPE})
            resolve(file)
        }, SCREENSHOT_MIME_TYPE, 0.8))
    })
}

export default takeScreenshot
