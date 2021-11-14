import {useEffect, useState} from 'react';
import {fromEvent, map} from "rxjs";

function useSubscribeCustomEvent(eventType,subscribeFunc) {
    useEffect(() => {
        const subscription = fromEvent(window, eventType)
            .pipe(map((event) => event.detail))
            .subscribe(subscribeFunc)
        return () => {
            subscription.unsubscribe()
        }
    }, []);
}
