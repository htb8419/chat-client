import {getState,} from '../states/sharedState'
import MessageTypes from "../model/MessageTypes";
import StateNames from "../model/StateNames";


class ChatService {
    static sendTextMessage(payload) {
        ChatService.sendMessage(MessageTypes.TEXT,payload)
    }
    static sendMessage(messageType, payload) {

        window.chatManager.buildAndSendMessage(messageType, payload)
            .then(message => {
                window.log("message >> ",message)
            });

        let sentTime=new Date().toLocaleTimeString('en-US', {hour12: false});
        let newMessage={id:Math.random(),messageType,payload,sentTime:sentTime,isMessageOut:true}
        let state = getState(StateNames.MESSAGES,[]);
        //state.next([...state.value,newMessage ])
    }
}

export default ChatService
