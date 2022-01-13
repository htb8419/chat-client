import {useEffect, useState} from "react";
import {BehaviorSubject, Subject} from "rxjs";

const subjects = {};

/*class State {

    constructor(initialValue) {
        this.subject = new BehaviorSubject(initialValue);
    }

    add = (message) => this.subject.next(message)
    subscribe = () => this.subject.subscribe
    value = () => this.subject.value
}*/

function getSharedState(subjectName, initialVal, isBehavior) {
    if (!subjects[subjectName]) {
        subjects[subjectName] = isBehavior ? new BehaviorSubject(initialVal) : new Subject();
    }
    return subjects[subjectName];
}

function newSharedState(subjectName, initialVal, isBehavior) {
    if (!subjects[subjectName]) {
        subjects[subjectName] = isBehavior ? new BehaviorSubject(initialVal) : new Subject();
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

const useSharedState = (subjectName, initialVal, isBehavior) => {
    const [state, setInternalState] = useState();
    const subject = getSharedState(subjectName, initialVal, isBehavior);

    useEffect(() => {
        const subscription = subject.subscribe(newState => {
            setInternalState(newState);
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

    return [state, setState];
}

export {useSharedState,newSharedState , getSharedState, getSharedStateValue}
