import CurrentAgentInfo from "./CurrentAgentInfo";
import OnlineAgentList from "./OnlineAgentList";
import {useSharedState} from "../../../states/sharedState";
import SubjectTypes from "../../../model/SubjectTypes";

function UserAgentContainer() {
    let [currentAgent] = useSharedState(SubjectTypes.CURRENT_AGENT)
    let [onlineAgents] = useSharedState(SubjectTypes.ONLINE_AGENT_LIST, [], true)

    return <div className="col-10 useragent-container">
            {
                (currentAgent && currentAgent['agentNickname']) ? <CurrentAgentInfo agent={currentAgent}/> : <OnlineAgentList onlineAgents={onlineAgents}/>
            }
    </div>
}

export default UserAgentContainer
