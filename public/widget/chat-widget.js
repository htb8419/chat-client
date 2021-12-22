function initializeChatWidget({accessTokenResolver, extraUserInfo, baseUrl}) {

    const CHAT_WIDGET_PRIMARY_BTN_TEMPLATE = `<a id="chatWidget_primary-btn">        
        <span id="chatWidget_primary-btn-icon" class="fal fa-comment-alt-dots fa-lx"></span>        
    </a>`;

    let userDetail;
    let iframeElement;

    const createIframeElement = () => {
        let iframe = document.createElement('iframe')
        iframe.title = 'chat client'
        iframe.id = 'chatWidget_chat-app-iframe'
        iframe.loading = 'lazy'
        iframe.allow = "microphone 'src';display-capture 'src'; encrypted-media 'src'"
        iframe.src = `${baseUrl}/`

        document.body.appendChild(iframe)
        return iframe;
    }
    const loadChatClient = () => {
        new Promise(resolve => {
            if (userDetail) {
                resolve(userDetail)
            } else {
                accessTokenResolver()
                    .then(accessToken => {
                        let _userInfo = (typeof extraUserInfo === 'function') ?
                            extraUserInfo() : extraUserInfo
                        resolve({accessToken, extraUserInfo: _userInfo})
                    })
            }
        }).then(userDetail => {
            chatClientPostMessage('CONNECT', {userDetail})
            changeChatClientVisibility(true)
        });
    }

    const onMessage = (event) => {
        let {eventType} = event.data;
        if (!eventType) {
            return 0;
        }
        switch (eventType) {
            case 'chatWidget_closeWindow':
                //changeChatClientVisibility(false)
                console.log('---------------------------- ',window.parent,new Date())
                if(iframeElement) {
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
        }
    }
    const chatClientPostMessage = (eventType, payload) => {
        console.log('send message [' + eventType + '] to iframe , payload >> ', payload)
        iframeElement.contentWindow.postMessage(
            {
                eventType,
                ...payload
            }, '*')
    }

    const loadDynamicResources = (tagName, url) => {
        let tag = document.createElement(tagName);
        if (tagName === 'script') {
            tag.src = url;
            tag.type = "application/javascript"
        } else {
            tag.href = url;
            tag.rel = "stylesheet"
        }
        document.head.appendChild(tag);
    }
    const changeChatClientVisibility = (state) => iframeElement.style.display = state ? "block" : "none"

    loadDynamicResources('link', `${baseUrl}/static/css/chat-widget.css?v=140008251100`)
    document.body.insertAdjacentHTML('beforeend', CHAT_WIDGET_PRIMARY_BTN_TEMPLATE)
    let primaryBtn = document.querySelector('#chatWidget_primary-btn');
    primaryBtn.onclick = () => {
        iframeElement = iframeElement ? iframeElement : createIframeElement()
        loadChatClient()
    }
    window.addEventListener('message', onMessage);

}
