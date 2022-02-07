import CurrentAgentInfo from "./CurrentAgentInfo";
import OnlineAgentList from "./OnlineAgentList";
import {useSharedState} from "../../../states/sharedState";
import SubjectTypes from "../../../model/SubjectTypes";

function UserAgentContainer() {
    let [currentAgent] = useSharedState(SubjectTypes.CURRENT_AGENT, null, true)
    return <div className="col-10 useragent-container">
            {
                currentAgent ? <CurrentAgentInfo agent={currentAgent}/> : <OnlineAgentList/>
            }
    </div>
}

export default UserAgentContainer
