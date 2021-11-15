import MessageHeaders from "../model/MessageHeaders";
import MimeTypes from "../model/MimeTypes";
import XhrRequest from "../utils/XhrRequest";
import ApplicationConfig from "../utils/ApplicationConfig";
import UserDetailsHolder from "../utils/UserDetailsHolder";

class ConversationApi {

    static getInfo(conversationId) {
        return XhrRequest.GET(`${ApplicationConfig.conversationEndpoint}/${conversationId}`, {}, false)
    }

    static open() {
        let {extraUserInfo} = UserDetailsHolder.getUserDetails()
        return XhrRequest.POST(ApplicationConfig.conversationEndpoint, JSON.stringify(extraUserInfo),
            {
                [MessageHeaders.CONTENT_TYPE]: MimeTypes.APPLICATION_JSON
            })
    }

    static sendScore(score) {
        let conversationId = sessionStorage.getItem("LAST_CONVERSATION_ID")
        if (!conversationId) {
            return Promise.reject('conversationId is null');
        }
        sessionStorage.removeItem("LAST_CONVERSATION_ID")
        return XhrRequest.POST(`${ApplicationConfig.conversationEndpoint}/score`,
            JSON.stringify({score, conversationId}),
            {
                [MessageHeaders.CONTENT_TYPE]: MimeTypes.APPLICATION_JSON
            })
    }
}


export default ConversationApi
