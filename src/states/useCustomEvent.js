import {useEffect, useState} from 'react';
import {fromEvent, map} from "rxjs";

function useCustomEvent(eventType) {
    let [message, setMessage] = useState(null)
    useEffect(() => {
        const subscription = fromEvent(window, eventType)
            .pipe(map((event) => event.detail))
            .subscribe(newMessage => setMessage(newMessage))
        return () => {
            subscription.unsubscribe()
        }
    }, [eventType]);
    return message
}

export default useCustomEvent
