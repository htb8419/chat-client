import ChatApplicationEvents from "../../../model/EventTypes";
import CurrentAgentInfo from "./CurrentAgentInfo";
import OnlineAgentList from "./OnlineAgentList";
import useCustomEvent from "../../../states/useCustomEvent";
import {map} from "rxjs";

function UserAgentContainer() {

    let currentAgent = useCustomEvent(ChatApplicationEvents.OPEN_CONVERSATION,[map(m=>m.payload)])
    console.log('currentAgent >>>>>>>> ', currentAgent)
    return <div className="col-10 pt-2">
        {
            currentAgent ? <CurrentAgentInfo agent={currentAgent}/> :
                <OnlineAgentList/>
        }
    </div>
}

export default UserAgentContainer
