import ConversationApi from "../../api/ConversationApi";

const CHAT_CONVERSATION_STORE_KEY = "conversationInfo"

let currentConversation = null;
const setCurrentConversation = (conversationInfo) => {
    if (conversationInfo) {
        currentConversation = conversationInfo;
        sessionStorage.setItem(CHAT_CONVERSATION_STORE_KEY, JSON.stringify(conversationInfo))
    } else {
        currentConversation = null
        sessionStorage.removeItem(CHAT_CONVERSATION_STORE_KEY)
    }
}
const checkExistsConversation = () => {
    if (currentConversation) {
        return currentConversation
    }
    const conversationStr = sessionStorage.getItem(CHAT_CONVERSATION_STORE_KEY)
    if (conversationStr) {
        let conversationInfo = JSON.parse(conversationStr)
        return ConversationApi.getInfo(conversationInfo.conversationId)
            .then(response => {
                if (response) {
                    setCurrentConversation(conversationInfo)
                    return conversationInfo
                }
            }).catch(err => {
                setCurrentConversation(null)
            });
    }
    return Promise.resolve(null)
}

const getConversation = () => {
    return checkExistsConversation().then(conversationInfo => {
        if (conversationInfo) {
            return {...conversationInfo,reopenedConversation:true}
        }
        return ConversationApi.open().then(response => {
            if (response) {
                setCurrentConversation(response);
                return response
            }
        })
    })
}
export default getConversation
