function initializeChatWidget({accessTokenResolver, extraUserInfo, chatClientUrl, options={}}) {
    const CHAT_WIDGET_DEFAULT_CONFIGS = {
        containerId: null,
        visibility: true,
        position: {
            alignTo: 'left',
            sideSpacing: '2rem',
            bottomSpacing: '2rem'
        }
    }
    const CHAT_WIDGET_PRIMARY_BTN_TEMPLATE = `<a id="chatWidget_primary-btn">
        <span class="fal fa-comment-alt-dots fa-mid"
         style="color: #f0f0f0!important;transition: all 200ms ease-in-out;">         
        </span></a>`;
    const CHAT_WIDGET_SERVER_INFO = [
        {name: 'local', origin: 'http://192.168.103.34:3000', url: '/client'},
        {name: 'test', origin: 'https://hdtest.demisco.com', url: '/client'},
        {name: 'prod', origin: 'https://hd.demisco.com', url: '/client'},
    ]

    const getChatClientServerInfo = () => {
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
        return serverInfo
    }

    options = {
        ...CHAT_WIDGET_DEFAULT_CONFIGS,
        ...options,
        position: {
            ...CHAT_WIDGET_DEFAULT_CONFIGS.position,
            ...options.position
        }
    }

    const serverInfo = getChatClientServerInfo()
    let userDetail;
    let iframeElement;

    if (!chatClientUrl) {
        chatClientUrl = serverInfo.origin + serverInfo.url
    }

    const createIframeElement = () => {
        let iframeLoadingType = 'eager' //'(eager|lazy)'
        let iframe = document.createElement('iframe')
        iframe.title = 'chat client'
        iframe.id = 'chatWidget_chat-app-iframe'
        iframe.loading = iframeLoadingType
        iframe.allow = "microphone 'src';display-capture 'src'"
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
            console.log('userDetails >> ', userDetail)
            chatClientPostMessage('CONNECT', {userDetail})
        });
    }
    const onMessage = (event) => {
        let {data, origin} = event;
        console.log('onMessage from origin [', origin, '] event.data >> ', data)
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
    chatWidgetCss.href = `${chatClientUrl}/static/css/chat-widget.css?v=140008251100`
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