function initializeChatWidget({accessTokenResolver, extraUserInfo, chatClientUrl}) {
    const CHAT_WIDGET_PRIMARY_BTN_TEMPLATE = `<a id="chatWidget_primary-btn">
        <span class="fal fa-comment-alt-dots fa-mid"
         style="color: #f0f0f0!important;transition: all 200ms ease-in-out;">         
        </span></a>`;
    const CHAT_CLIENT_SERVER_INFO = [
        {name: 'local', origin: 'http://127.0.0.1:3000', url: 'http://127.0.0.1:3000/'},
        {name: 'test', origin: 'https://hdtest.demisco.com', url: 'https://hdtest.demisco.com/client'},
        {name: 'prod', origin: 'https://hd.demisco.com', url: 'https://hd.demisco.com/client'},
    ]
    const getChatClientServerInfo = () => {
        let scripts = document.querySelectorAll("script[defer='defer']")
        let clientUrl = null
        scripts.forEach(s => {
            if (s.src.indexOf('chat-widget.js') > -1) {
                clientUrl = s.src
            }
        })
        let serverInfo = CHAT_CLIENT_SERVER_INFO.find(s => clientUrl.startsWith(s.url))
        if (!serverInfo) {
            serverInfo = CHAT_CLIENT_SERVER_INFO[0]
        }
        return serverInfo
    }
    const serverInfo = getChatClientServerInfo()
    let userDetail;
    let iframeElement;

    if (!chatClientUrl) {
        chatClientUrl = serverInfo.url
    }

    const createIframeElement = () => {
        let iframe = document.createElement('iframe')
        iframe.title = 'chat client'
        iframe.id = 'chatWidget_chat-app-iframe'
        iframe.loading = 'lazy'
        iframe.allow = "microphone 'src';display-capture 'src'"
        iframe.src = `${chatClientUrl}`
        return iframe;
    }
    const loadChatClient = () => {
        new Promise(resolve => {
            if (userDetail) {
                resolve(userDetail)
            } else {
                accessTokenResolver().then(accessToken => {
                    getUserInfo(extraUserInfo)
                        .then(extraUserInfo => resolve({accessToken, extraUserInfo}))
                        .catch(err => {
                            console.log('getUserInfo error >> ', err)
                            resolve({accessToken, extraUserInfo: {}})
                        })

                })
            }
        }).then(userDetail => {
            console.log('userDetails >> ', userDetail)
            chatClientPostMessage('CONNECT', {userDetail})
        });
    }

    const onMessage = (event) => {
        let {data, origin} = event;
        console.log('onMessage from origin [', origin, '] event.data >> ', data)
        if (serverInfo.origin.search(origin) === -1 || !(data && data.eventType)) {
            return null
        }
        switch (data.eventType) {
            case 'chatWidget_closeWindow':
                if (iframeElement) {
                    document.body.removeChild(iframeElement)
                    iframeElement = null
                }
                break;
            case 'chatWidget_showChatClient':
                changeChatClientVisibility(true)
                break
            case 'chatWidget_hideChatClient':
                changeChatClientVisibility(false)
                break
            case 'chatWidget_errorMessage':
                alert(data.detail.message)
                break
            default:
                console.error('unknown event type')
        }
    }
    const chatClientPostMessage = (eventType, payload) => {
        console.log('send message [' + eventType + '] to iframe , payload >> ', payload)
        iframeElement.contentWindow.postMessage(
            {
                eventType,
                ...payload
            }, serverInfo.origin)
    }

    const changeChatClientVisibility = (state) => iframeElement.style.display = state ? "block" : "none"

    let chatWidgetCss = document.createElement('link');
    chatWidgetCss.href = `${chatClientUrl}/static/css/chat-widget.css?v=140008251100`
    chatWidgetCss.rel = "stylesheet"
    chatWidgetCss.onload = () => {
        document.body.insertAdjacentHTML('beforeend', CHAT_WIDGET_PRIMARY_BTN_TEMPLATE)
        let primaryBtn = document.querySelector('#chatWidget_primary-btn');
        if (primaryBtn) {
            primaryBtn.onclick = () => {
                iframeElement = createIframeElement()
                iframeElement.onload = loadChatClient
                document.body.appendChild(iframeElement)
            }
            window.addEventListener('message', onMessage, false)
        }
    }
    const getUserInfo = (extraUserInfo) => {
        let promise = extraUserInfo.hasOwnProperty('then') ? extraUserInfo : Promise.resolve(extraUserInfo)
        return promise.then(userInfo => {
            let customerPageUrl = window.location.href.substring(0, 255);
            userInfo.push({key: 'customerPageUrl', value: customerPageUrl})
            return userInfo
        })
    }
    document.head.appendChild(chatWidgetCss)

    window.onresize = () => {
        let innerHeight = window.innerHeight
        let innerWidth = window.innerWidth;
        console.debug('window size >> ', (innerWidth + ' * ' + innerHeight))
        //let textarea=document.getElementById("#input-message")
        //textarea.value=innerWidth+' * '+innerHeight
    }
}
