function initializeChatWidget({accessTokenResolver, extraUserInfo, serverUrl}) {
    let applicationUrl = `http://127.0.0.1:5000/` //'..'//serverUrl? serverUrl: `https://hd.demisco.com/client`;
    const CHAT_WIDGET_CSS_URL = `${applicationUrl}static/css/chat-widget.css?v=140008251100`
    const CHAT_CLIENT_URL = `${applicationUrl}`
    const IFRAME_ELEMENT_ID = 'chatWidget_chat-app-iframe'
    const CHAT_WIDGET_PRIMARY_BTN_TEMPLATE = `<a id="chatWidget_primary-btn">        
        <span id="chatWidget_primary-btn-icon" class="fal fa-comment-alt-dots fa-2x"></span>        
    </a>`;

    let userDetail;
    let iframeElement;

    const createIframeElement = () => {
        let iframe = document.createElement('iframe')
        iframe.title = 'chat client'
        iframe.id = IFRAME_ELEMENT_ID
        iframe.loading = 'lazy'
        iframe.allow = "microphone 'src';display-capture 'src'; encrypted-media 'src'"
        iframe.src = CHAT_CLIENT_URL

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
                        userDetail = createUserDetails(accessToken);
                        userDetail.userInfo = (typeof extraUserInfo === 'function') ?
                            extraUserInfo() : extraUserInfo
                        resolve(userDetail)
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
                changeChatClientVisibility(false)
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
        iframeElement.contentWindow.postMessage(
            {
                eventType,
                ...payload
            }, '*')
    }
    const createUserDetails = (accessToken) => {
        let tokenParts = accessToken.split('.', 3);
        let claim = JSON.parse(atob(tokenParts[1]));
        return {
            username: claim['user_name'],
            accessToken: accessToken
        }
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

    loadDynamicResources('link', CHAT_WIDGET_CSS_URL);
    document.body.insertAdjacentHTML('beforeend', CHAT_WIDGET_PRIMARY_BTN_TEMPLATE)
    let primaryBtn = document.querySelector('#chatWidget_primary-btn');
    primaryBtn.onclick = () => {
        iframeElement =iframeElement ? iframeElement : createIframeElement()
        loadChatClient()
    }
    window.addEventListener('message', onMessage);

}
