function initializeChatWidget({accessTokenResolver, extraUserInfo, options = {}}) {
    const CHAT_WIDGET_DEFAULT_OPTIONS = {
        chatClientUrl: null,
        containerId: null,
        visibility: true,
        position: {
            alignTo: 'left',
            sideSpacing: '2rem',
            bottomSpacing: '2rem'
        }
    }
    const CHAT_WIDGET_PRIMARY_BTN_TEMPLATE = `<a id="chatWidget_primary-btn" style="text-align: center;">
        <span class="fa-comment-alt-dots"
         style="font-family: CHAT_WIDGET__Font_Awesome_5_Pro;font-min-size: 16px;font-size: 1.5rem; flex-basis: 100%;
          color: #f0f0f0!important;animation: all 200ms ease-in-out;">         
        </span></a>`;

    const getChatClientServerInfo = () => {
        const CHAT_WIDGET_SERVER_INFO = [
            {name: 'local', origin: 'http://localhost:3000', contextPath: '/client'},
            {name: 'test', origin: 'https://hdtest.demisco.com', contextPath: '/client'},
            {name: 'prod', origin: 'https://hd.demisco.com', contextPath: '/client'},
        ]
        let scripts = document.querySelectorAll("script")
        let clientUrl = null
        scripts.forEach(s => {
            if (s.src.indexOf('chat-widget.js') > -1) {
                clientUrl = s.src
            }
        })
        let serverInfo = CHAT_WIDGET_SERVER_INFO.find(s => clientUrl.startsWith(s.origin))
        if (!serverInfo) {
            serverInfo = CHAT_WIDGET_SERVER_INFO[0]
        }
        console.log('chatClient.serverInfo >> ', serverInfo)
        return serverInfo
    }

    options = {
        ...CHAT_WIDGET_DEFAULT_OPTIONS,
        ...options,
        position: {
            ...CHAT_WIDGET_DEFAULT_OPTIONS.position,
            ...options.position
        }
    }

    const serverInfo = getChatClientServerInfo()
    let userDetail;
    let iframeElement;
    let chatClientUrl = (options.chatClientUrl) ? options.chatClientUrl : serverInfo.origin + serverInfo.contextPath

    const createIframeElement = () => {
        let iframeLoadingType = 'eager' //'(eager|lazy)'
        let iframe = document.createElement('iframe')
        iframe.title = 'chat client'
        iframe.id = 'chatWidget_chat-app-iframe'
        iframe.loading = iframeLoadingType
        iframe.allow = "camera 'src';microphone 'src';display-capture 'src'"
        iframe.src = `${chatClientUrl}`
        iframe.style[options.position.alignTo] = options.position.sideSpacing
        iframe.style['bottom'] = options.position.bottomSpacing
        return iframe;
    }
    const loadChatClient = () => {
        new Promise(resolve => {
            if (userDetail) {
                resolve(userDetail)
            } else {
                let customerPageUrl = window.location.href.substring(0, 255);
                let _userInfo = (typeof extraUserInfo === 'function') ?
                    extraUserInfo() : extraUserInfo
                _userInfo.push({key: 'customerPageUrl', value: customerPageUrl})
                accessTokenResolver().then(accessToken => {
                    resolve({accessToken, extraUserInfo: _userInfo})
                })
            }
        }).then(userDetail => {
            chatClientPostMessage('CONNECT', {userDetail})
        });
    }
    const onMessage = (event) => {
        let {data, origin} = event;
        if (origin !== serverInfo.origin || !(data && data.eventType)) {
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
            case 'chatWidget_error':
                alert(data.detail.message)
                break
            default:
                console.error('unknown event type')
        }
    }
    const chatClientPostMessage = (eventType, payload) => {
        iframeElement.contentWindow.postMessage(
            {
                eventType,
                ...payload
            }, serverInfo.origin)
    }
    const changeChatClientVisibility = (state) => iframeElement.style.display = state ? "block" : "none"

    let chatWidgetCss = document.createElement('link');
    chatWidgetCss.href = `${chatClientUrl}/static/css/chat-widget.css?v1.2.7-b2210111415`
    chatWidgetCss.rel = "stylesheet"
    chatWidgetCss.onload = () => {
        document.body.insertAdjacentHTML('beforeend', CHAT_WIDGET_PRIMARY_BTN_TEMPLATE)
        let primaryBtn = document.querySelector('#chatWidget_primary-btn');
        if (!primaryBtn) {
            return 0;
        }
        primaryBtn.style[options.position.alignTo] = options.position.sideSpacing
        primaryBtn.style['bottom'] = options.position.bottomSpacing
        if (!options.visibility) {
            primaryBtn.style.display = 'none'
        }
        primaryBtn.onclick = () => {
            iframeElement = createIframeElement()
            iframeElement.onload = loadChatClient

            let targetElement = options.containerId ?
                document.getElementById(options.containerId) : document.body
            targetElement.appendChild(iframeElement)
        }
    }
    window.addEventListener('message', onMessage, false)
    document.head.appendChild(chatWidgetCss)
}