const userAccounts = {
    h: {
        sessionId: 'hadi6546491f',
        accessToken: 'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJhZGRpdGlvbmFsSW5mb3JtYXRpb24iOnsiT1dORVJfSUQiOjEsIlNJRCI6Inh4eGJ3NjZuZCIsIlBST0RVQ1RTIjpbbnVsbF19LCJ1c2VyX25hbWUiOiJoYWRpNjU0NjQ5MWYiLCJhdXRob3JpdGllcyI6WyJST0xFX0NVU1RPTUVSIl0sImp0aSI6ImM4MzVmNDQ2LWUyYWYtNGI2Yy05NTk1LTljODI0NWZkMTNmOCIsImNsaWVudF9pZCI6ImRlbWlzQ2xpZW50Iiwic2NvcGUiOlsidXNlckluZm8iXX0.eQkxyqYF5S8HthFt8IHE_3r8L1eSoRrLtN_zYjpvRS8_LvkWq8oTiOB0xHoYG3Gcq6OuO4Rzdy3gOVeeRa3L17olLS7aQt8QzcIcRdj8KstV9DqLyoI9YyIZkEj5sy4P-NvzO8yDjner-netFV-tS161vGCtpyeuMx8mq45F88sPbrvvY6CmhQNIPkaP_bHVdL3atsfftwa9HG9Jd0ncQ_m0x90gN1EK9jhWP1EVR5cG6H0TyP7duMP794-ESX3gC-jeIKuARGFny2HGv-mvTsyDJKOj-HsCxoTeDwBiPSDqJaQDM6spkPGipNI69SBDgO9qiJNjf1DRakpcvtWoNw'
    },
    r:{
        sessionId: 'rasool6546491f',
        accessToken: 'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJhZGRpdGlvbmFsSW5mb3JtYXRpb24iOnsiT1dORVJfSUQiOjEsIlNJRCI6ImpxeHlqbW02dyIsIlBST0RVQ1RTIjpbbnVsbF19LCJ1c2VyX25hbWUiOiJyYXNvb2w2NTQ2NDkxZiIsImF1dGhvcml0aWVzIjpbIlJPTEVfQ1VTVE9NRVIiXSwianRpIjoiNjRiZTE4ZWQtMzFiOC00M2UwLWFjMzMtNGZlZWM1MjMyMTBlIiwiY2xpZW50X2lkIjoiZGVtaXNDbGllbnQiLCJzY29wZSI6WyJ1c2VySW5mbyJdfQ.jb0oJDV3C121OFpGsbAQCwafv09A_bRWsMHy-PuUfTMsa8v7qBc8SpH9x3w1ge7JEt6_9_bXi32tqOsBUzvj3ltmH4BImfmdyMGfRVotTCwji5JAKFg46rmozxaAfzESSDspe7WD-8UN7YbboqOYtABf_lRVHUHFP2WmlQ2lvud9x6raoEy7Yx-S_WPsYdgKemGBfUIHcPTJroBnc1kcgX0KDkQQ5_XWla0lSKfnLnXmwU_B2Xf_KTnDl5GbHCmE6EsR8hw8O3fP5jSn6asAMIbyBGe6vAzM2NshK81xYMgrbkROk5zc85iuyy5TAjAUJD4ivJykhFBAxKznXIvUHg'
    }
}

let stompClient;
let userAccount;

function createStompClient({accessToken, sessionId}, onConnect, messageHandler) {
    const serverUrl = `wss://hdtest.demisco.com/ws-adapter/websocket?access_token=${accessToken}&sid=${sessionId}`
    stompClient = Stomp.client(serverUrl)
    stompClient.debug = (msg) => {
        console.debug("$stomp: ", msg)
    }
    stompClient.connect({"heart-beat": "10000,10000"}, () => {
        stompClient.subscribe(`/user/${sessionId}/queue/im`, messageHandler, {'ack': 'client'})
        stompClient.subscribe(`/user/${sessionId}/queue/event`, messageHandler, {'ack': 'client'})
        onConnect()
    })
    return stompClient
}

function meetingApp() {

    let username = prompt("Please enter username", "");
    if (!username) {
        alert('enter h/r for username.')
        return 0;
    }
    userAccount = userAccounts[username];
    const onStompConnect = () => {
        // initRtcPeerConnection()
    }

    function messageHandler(msg) {
        console.log('received message > ', msg)
        msg.ack()
        let payload = JSON.parse(msg.body)

        console.debug("message >>", payload)
        if (payload.messageType === 'EVENT') {
            if (payload.type === 'WRTC') {
                handleRtcEvents(payload.state, payload.rtcObject)
            }
        }
    }
    stompClient = createStompClient(userAccount, onStompConnect, messageHandler)
}

const sendMessage = (type, message) => {
    let headers = {
        'sent': Date.now(),
        'content-type': 'application/json'
    }
    let payload = {
        room: '6546491f08926075ce9cd109',
        from: userAccount.sessionId,
        messageType: 'EVENT',
        ...message
    }
    let destination;
    if (type === 'EVENT') {
        destination = '/app/event'
    } else {
        destination = '/app/im'
    }

    stompClient.send(destination, headers, JSON.stringify(payload))
}
