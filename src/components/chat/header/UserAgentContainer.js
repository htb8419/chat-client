import CurrentAgentInfo from "./CurrentAgentInfo";
import OnlineAgentList from "./OnlineAgentList";
import {useSharedState} from "../../../states/sharedState";
import SubjectTypes from "../../../model/SubjectTypes";

function UserAgentContainer() {
    let [currentAgent] = useSharedState(SubjectTypes.CURRENT_AGENT, null, true)
    return <div className="col-10 pt-2">
        <div className=" px-2">
            {
                currentAgent ? <CurrentAgentInfo agent={currentAgent}/> : <OnlineAgentList/>
            }
        </div>
    </div>
}

export default UserAgentContainer
