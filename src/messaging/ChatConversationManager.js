import EventDispatcher from "../util/EventDispatcher";
import EventTypes from "../model/EventTypes";
import SecurityService from "../util/SecurityService";

import ConversationApi from "../api/ConversationApi";
import {getSharedState} from "../states/sharedState";
import SubjectTypes from "../model/SubjectTypes";

const CHAT_CONVERSATION_STORE_KEY = "conversationInfo"

class ChatConversationManager {

    constructor() {
        EventDispatcher.registerEventListener(EventTypes.OPEN_CONVERSATION, this.openConversationListener)
        this.initial()
    }

    async initial() {
        const conversationStr = sessionStorage.getItem(CHAT_CONVERSATION_STORE_KEY)
        if (conversationStr) {
            const that = this;
            let conversationInfo = JSON.parse(conversationStr)
            let response = await ConversationApi.getInfo(conversationInfo.conversationId).catch(err => {
                that.setCurrentConversation(null)
            });
            if (response) {
                this.setCurrentConversation(conversationInfo)
                this.publishOpenConversationEvent({...conversationInfo, reopenedConversation: true})
            }
        }
    }

    isOpenConversation() {
        return !!this.conversationId
    }

    closeConversation = () => {
        sessionStorage.setItem("LAST_CONVERSATION_ID", this.getCurrentConversation())
        this.setCurrentConversation(null)
    }

    getCurrentConversation = () => {
        if (this.conversationId) {
            return this.conversationId
        }
        throw new Error('open conversation not exists!')
    }

    getConversation = () => {
        let that = this;
        if (this.conversationId) {
            return Promise.resolve(that.conversationId)
        }
        return ConversationApi.open().then((payload) => {
            if (payload) {
                let {conversationId} = payload;
                this.setCurrentConversation(payload);
                this.publishOpenConversationEvent(payload)
                return conversationId
            }
        })
    }

    openConversationListener = (eventMessage) => {
        this.setCurrentConversation(eventMessage.payload);
    }

    setCurrentConversation(conversationInfo) {
        if (conversationInfo) {
            this.conversationId = conversationInfo.conversationId;
            sessionStorage.setItem(CHAT_CONVERSATION_STORE_KEY, JSON.stringify(conversationInfo))
        } else {
            this.conversationId = null
            sessionStorage.removeItem(CHAT_CONVERSATION_STORE_KEY)
        }
    }

    publishOpenConversationEvent = (eventDetail) => {
        if (SecurityService.isCustomerUser()) {

            getSharedState(SubjectTypes.CURRENT_AGENT,null,true).next(eventDetail)
            /*dispatchEvent(EventTypes.OPEN_CONVERSATION,{
                applicationEvent: true,
                payload: eventDetail
            })*/
        }
    }
}

export default ChatConversationManager;
