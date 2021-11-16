import ConversationApi from "../../api/ConversationApi";

const CHAT_CONVERSATION_STORE_KEY = "conversationInfo"


class ConversationService {
    constructor() {
        this._currentConversation = null;
    }

    getCurrentConversationId() {
       if(!this.isOpenConversation()){
           throw new Error('open conversation not exists!')
       }
        return this._currentConversation.conversationId
    }

    isOpenConversation() {
        return this._currentConversation && this._currentConversation.conversationId
    }

    closeConversation = () => {
        this.setCurrentConversation(null)
    }

    getConversation = () => {
        return this.checkExistsConversation().then(conversationInfo => {
            if (conversationInfo && conversationInfo.conversationId) {
                return {...conversationInfo, reopenedConversation: true}
            }
            return ConversationApi.open().then(response => {
                if (response) {
                    this.setCurrentConversation(response);
                    return response
                }
            })
        })
    }

    setCurrentConversation = (conversationInfo) => {
        if (conversationInfo) {
            this._currentConversation = conversationInfo;
            sessionStorage.setItem(CHAT_CONVERSATION_STORE_KEY, JSON.stringify(conversationInfo))
        } else {
            this._currentConversation = null
            sessionStorage.removeItem(CHAT_CONVERSATION_STORE_KEY)
        }
        window.log("current conversation is >> ",this._currentConversation)
    }
    checkExistsConversation = () => {
        if (this._currentConversation) {
            return this._currentConversation
        }
        const conversationStr = sessionStorage.getItem(CHAT_CONVERSATION_STORE_KEY)
        if (conversationStr) {
            let conversationInfo = JSON.parse(conversationStr)
            return ConversationApi.getInfo(conversationInfo.conversationId)
                .then(response => {
                    if (response) {
                        this.setCurrentConversation(conversationInfo)
                        return conversationInfo
                    }
                }).catch(err => {
                    this.setCurrentConversation(null)
                });
        }
        return Promise.resolve(null)
    }
}

export default ConversationService
