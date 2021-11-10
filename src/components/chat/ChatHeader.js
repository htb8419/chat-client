import React, {useEffect, useState} from "react"
import {useSharedState} from "../../states/sharedState";
import StateNames from "../../model/StateNames";
import ApplicationConfig from "../../util/ApplicationConfig";
import XhrRequest from "../../util/XhrRequest";
import {fromEvent} from "rxjs"
import ChatApplicationEvents from "../../model/EventTypes"

function ChatHeader() {
    return <React.Fragment>
        <div className="chat-header col">
            <div className="row">
                <UserAgentContainer/>
                <ChatHeaderToolbar/>
            </div>
            <ConnectionState/>
        </div>
    </React.Fragment>
}

function ChatHeaderToolbar() {
    return <div className="chat-header-toolbars col-2 px-3">
                    <span className="fal fa-window-minimize fa-1x" id="chat_box_minimize" style={{display: 'none'}}
                          title="minimize">
                    </span>
        <span className="fal fa-window-maximize fa-1x" id="chat_fullscreen_loader" style={{display: 'none'}}
              title="maximize">
                    </span>

        <i className="fal fa-question-circle" onClick={() => document.querySelector('#help-link').click()}
           style={{fontSize: '1.2em'}}/>
        <i className="fal fa-times fa-mid" id="chat_box_close" title="close"/>
    </div>
}

function UserAgentContainer() {
    let [currentAgent,setCurrentAgent] = useState( null)
    console.log("render UserAgentContainer")
    useEffect(() => {
        const subscription= fromEvent(window,ChatApplicationEvents.OPEN_CONVERSATION).subscribe(message=>{
            console.log('fromEvent >> ',message)
            setCurrentAgent(message.detail.payload)
        })
        return () => subscription.unsubscribe();
    }, []);
    return <div className="col-10 pt-2">
        {
            currentAgent ? <CurrentAgent agentInfo={currentAgent}/> :
                <OnlineAgentList/>
        }
    </div>
}

function OnlineAgentList() {
    let [agentList,setAgentList]=useState([])
    useEffect(()=>{
        const ONLINE_AGENT_URL = `${ApplicationConfig.serverUrl}/onlineAgents`;
        XhrRequest.GET(ONLINE_AGENT_URL).then(onlineAgents => {
            if (onlineAgents && onlineAgents.length > 0) {
                setAgentList(onlineAgents)
            }
        }).catch(ex => {
            console.error("exception server ", ex)
           /* EventDispatcher.dispatchEvent(ApplicationEvent.buildEvent(EventTypes.SERVER_EXCEPTION,
                {
                    errorMessage: 'service is unavailable'
                }))*/
        })
    },[])

    return <div className="online-agent-list">
        {
            agentList.map(({nickname, image}, index) => (
                <img key={index} src={image} title={nickname} className={`agent-profile-image ${index > 0 ? 'overlap-image' : ''}`}  alt="profile"/>
            ))
        }
    </div>
}

function CurrentAgent({agentInfo}) {
    let { agentNickname, agentImage}=agentInfo
    return <div id="useragent-profile" >
        <div className="row" style={{alignItems: 'center'}}>
            <div className="col-auto">
                <img src={agentImage} alt="profile" className="agent-profile-image" id="useragent-image"/>
            </div>
            <div className="col p-0">
                <div className="row">
                    <div className="online-agent-name col-12" id="useragent-name">
                        {agentNickname}
                    </div>
                    <div className="col-12">
                        <span className="useragent-state" id="useragent-state">online</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
}

function ConnectionState() {
    return <div className="row" id="connection-state"
                style={{color: '#F5F5F5', direction: 'ltr', textAlign: 'center'}}/>
}

export default ChatHeader
