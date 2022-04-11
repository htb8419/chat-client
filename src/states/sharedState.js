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

function updateSharedState(subjectName, newState) {
    let subject = subjects[subjectName];
    if (!subject) {
        throw new Error('sharedState not founded!');
    }
    if (typeof newState === 'function') {
        newState(subject)
    } else {
        if (newState !== subject.value) {
            subject.next(newState)
        }
    }
}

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
        throw new Error('sharedState not founded!');
    }
    const subject = subjects[subjectName];
    return subject.value;
}

const useSharedState = (subjectName, initialVal, isBehavior) => {
    const subject = getSharedState(subjectName, initialVal, isBehavior);
    const [state, setInternalState] = useState(subject.value);
    if (subjectName === 'PEER_PRESENCE_STATUS') {
        console.info('subjectName [', subjectName, '], state [', state, '], initialVal [', initialVal, '] ')
    }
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

export {useSharedState, newSharedState, getSharedState, getSharedStateValue, updateSharedState}
