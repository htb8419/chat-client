import XhrRequest from "../../utils/XhrRequest";
import ApplicationConfig from "../../utils/ApplicationConfig";
import {MessageHeaders} from "../../model";
import MimeTypes from "../../model/MimeTypes";
import UserDetailsHolder from "../../utils/UserDetailsHolder";

const CHAT_CONVERSATION_STORE_KEY = "conversationInfo"


class ConversationService {
    constructor() {
        this._currentConversation = null;
    }

    getCurrentConversationId() {
        if (!this.isOpenConversation()) {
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
            return ConversationService.open().then(response => {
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
    }
    checkExistsConversation = () => {
        if (this._currentConversation) {
            return this._currentConversation
        }
        const conversationStr = sessionStorage.getItem(CHAT_CONVERSATION_STORE_KEY)
        if (conversationStr) {
            let conversationInfo = JSON.parse(conversationStr)
            return ConversationService.getInfo(conversationInfo.conversationId)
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

    static getInfo(conversationId) {
        return XhrRequest.GET(`${ApplicationConfig.conversationEndpoint}/${conversationId}`, {}, false)
    }

    static open() {
        let {extraUserInfo} = UserDetailsHolder.getUserDetails()
        return XhrRequest.POST(ApplicationConfig.conversationEndpoint, extraUserInfo,
            {
                [MessageHeaders.CONTENT_TYPE]: MimeTypes.APPLICATION_JSON
            })
    }

    static sendScore = (conversationScore) => {
        return XhrRequest.POST(`${ApplicationConfig.conversationEndpoint}/score`, conversationScore,
            {
                [MessageHeaders.CONTENT_TYPE]: MimeTypes.APPLICATION_JSON
            }
        )
    }
}

export default ConversationService
