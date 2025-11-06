import {useSharedState} from "../../../states/sharedState";
import SubjectTypes from "../../../model/SubjectTypes";
import MessageItemList from "./MessageItemList";
import {useEffect, useRef, useState} from "react";

const ConversionContainer = () => {
    let messageContainerRef = useRef();
    let [audioOutputDevices, setAudioOutputDevices] = useState([])
    let [messages] = useSharedState(SubjectTypes.CHAT_MESSAGES, [], true)

    useEffect(() => {
        messageContainerRef.current.scrollTo(0, messageContainerRef.current.scrollHeight);
        //navigator.mediaDevices.enumerateDevices().then(devices => devices.filter(device => device.kind === 'audiooutput')).then(setAudioOutputDevices)
    }, [messages])

    return <div ref={messageContainerRef} className="chat-conversion">
        <video id="remoteVideo" autoPlay={true} controls={true} playsInline={true}
               width="100%" height="50%"
               style={{objectFit: 'cover'}}
               muted={false} hidden={true}/>
        <video id="localVideo" autoPlay={false} controls={true} playsInline={true}
               width="100%" height="50%"
               style={{objectFit: 'contain'}}
               muted={true} hidden={true}/>
        <MessageItemList messages={messages}/>
    </div>
}

function AudioOutputDevices({audioOutputDevices}) {
    console.log('@ audioOutputDevices >>> ', audioOutputDevices)
    let options = audioOutputDevices.map(device => <option key={device.deviceId}
                                                           value={device.deviceId}>{device.label}</option>)
    const changeAudioOutput = (event) => {
        console.log('deviceId >>>', event.target.value)
        document.querySelector("video#localVideo").setSinkId(event.target.value)
    }
    return <select id="audioOutputDevices" onChange={changeAudioOutput} style={{width: '300px', marginTop: '10px'}}>
        {options}
    </select>
}

export default ConversionContainer
