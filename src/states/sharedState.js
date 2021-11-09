import {useEffect, useState} from "react";
import {BehaviorSubject} from "rxjs";

const subjects = {};

/*class State {

    constructor(initialValue) {
        this.subject = new BehaviorSubject(initialValue);
    }

    add = (message) => this.subject.next(message)
    subscribe = () => this.subject.subscribe
    value = () => this.subject.value
}*/

function getState(subjectName, initialVal) {
    if (!subjects[subjectName]) {
        subjects[subjectName] = new BehaviorSubject(initialVal);
    }
    return subjects[subjectName];
}

const getSharedStateValue = (subjectName) => {
    if (!subjects[subjectName]) {
        return undefined;
    }
    const subject = subjects[subjectName];
    return subject.value;
}

const useSharedState = (subjectName, initialVal) => {
    const [value, setValue] = useState(initialVal);
    const subject = getState(subjectName, initialVal);

    useEffect(() => {
        const subscription = subject.subscribe((message) => {
            console.log('subject.subscribe , ',message)
            setValue(message);
        });

        return () => {
            if (subscription) {
                subscription.unsubscribe();
            }
        };
    }, [subject]);

    function setState(val) {
        subject.next(val);
    }

    return {state: value, setState};
}

export {useSharedState, getState, getSharedStateValue}
