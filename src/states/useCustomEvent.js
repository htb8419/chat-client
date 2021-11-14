import {useEffect, useState} from 'react';
import {fromEvent, map} from "rxjs";

function useCustomEvent(eventType,operators=[], subscribeFunc) {
    let [message, setMessage] = useState(null)
    useEffect(() => {
        //let [eventType,...operators]=arguments;
        const subscription = fromEvent(window, eventType)
            .pipe(map((event) => event.detail),...operators)
            .subscribe((newMessage) => {
                if (subscribeFunc) {
                    subscribeFunc.call(null, newMessage, setMessage)
                } else {
                    setMessage(newMessage)
                }

            })
        return () => {
            subscription.unsubscribe()
        }
    }, []);
    return message
}

export default useCustomEvent
