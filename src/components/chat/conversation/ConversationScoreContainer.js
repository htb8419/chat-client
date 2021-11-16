import {useSharedState} from "../../../states/sharedState";
import {memo} from "react";
import SubjectTypes from "../../../model/SubjectTypes";
import ConversationService from "../../../services/chat/ConversationService";
import EventDispatcher from "../../../utils/EventDispatcher";
import {EventTypes} from "../../../model";

const ConversationScoreContainer = () => {
    let [conversationState] = useSharedState(SubjectTypes.CONVERSATION_STATE, {}, true)
    console.log('change conversationState >> ', conversationState)
    if (!(conversationState && conversationState.conversationId)) {
        return null
    }
    const sendConversationScore = (e) => {
        let score = e.target.dataset['score']
        if (!score || score < 1 || score > 5) {
            console.log('score [', score, ']')
            throw new Error('invalid score ')
        }
        ConversationService.sendScore({conversationId: conversationState.conversationId, score})
            .finally(() => {
                EventDispatcher.dispatchEvent(EventTypes.CLOSE_APP)
            })
    }
    return <div id="conversation-score-container">
        <div style={{opacity: 1}}>
            <div className="row py-2">
                <span style={{textAlign: 'center', fontSize: 'medium', color: '#15AABF'}}>
                    این گفتگو توسط کاربر پشتیبانی خاتمه پذیرفت
                </span>
            </div>
            <div className="row py-2">
                <span style={{textAlign: 'center', fontSize: 'medium', color: '#15AABF'}}>لطفا امتیاز بدین</span>
            </div>
            <div className="row  px-3 py-3">
                <i onClick={sendConversationScore} className="score col-2 mx-1 fal fa-laugh fa-lx" data-score="5"/>
                <i onClick={sendConversationScore} className="score col-2 mx-1 fal fa-smile fa-lx" data-score="4"/>
                <i onClick={sendConversationScore} className="score col-2 mx-1 fal fa-meh fa-lx" data-score="3"/>
                <i onClick={sendConversationScore} className="score col-2 mx-1 fal fa-frown fa-lx" data-score="2"/>
                <i onClick={sendConversationScore} className="score col-2 mx-1 fal fa-angry fa-lx" data-score="1"/>
            </div>
        </div>
    </div>
}
export default memo(ConversationScoreContainer)
