function initializeChatWidget({accessTokenResolver, extraUserInfo, chatClientUrl}) {
    const CHAT_WIDGET_PRIMARY_BTN_TEMPLATE = `<a id="chatWidget_primary-btn">
        <span class="fal fa-comment-alt-dots fa-mid"
         style="color: #f0f0f0!important;transition: all 200ms ease-in-out;">         
        </span></a>`;

    let userDetail;
    let iframeElement;

    const createIframeElement = () => {
        let iframe = document.createElement('iframe')
        iframe.title = 'chat client'
        iframe.id = 'chatWidget_chat-app-iframe'
        iframe.loading = 'lazy'
        iframe.allow = "microphone 'src';display-capture 'src'"
        iframe.src = `${chatClientUrl}/`
        return iframe;
    }
    const loadChatClient = () => {
        new Promise(resolve => {
            if (userDetail) {
                resolve(userDetail)
            } else {
                accessTokenResolver()
                    .then(accessToken => {
                        let customerPageUrl = window.location.href.substring(0, 255);
                        let _userInfo = (typeof extraUserInfo === 'function') ?
                            extraUserInfo() : extraUserInfo
                        //_userInfo.push({key: 'customerPageUrl', value: customerPageUrl})
                        resolve({accessToken, extraUserInfo:_userInfo})
                    })
            }
        }).then(userDetail => {
            chatClientPostMessage('CONNECT', {userDetail})
            changeChatClientVisibility(true)
        });
    }

    const onMessage = (event) => {
        let {data, origin} = event;
        console.log('onMessage from origin [', origin, '] event.data >> ', data.eventType)
        if (origin !== chatClientUrl) {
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
            }, chatClientUrl)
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
    document.head.appendChild(chatWidgetCss)
}
