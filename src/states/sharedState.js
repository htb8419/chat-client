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

function newSharedState(subjectName, initialVal={}, isBehaviorSubject = true) {
    if (!subjects[subjectName]) {
        subjects[subjectName] = isBehaviorSubject ? new BehaviorSubject(initialVal) : new Subject();
    }
    return subjects[subjectName]
}

function updateSharedState(subjectName, newState) {
    let subject = getSharedState(subjectName)
    if (typeof newState === 'function') {
        newState(subject)
    } else {
        if (newState !== subject.value) {
            subject.next(newState)
        }
    }
}

function getSharedState(subjectName) {
    let subject = subjects[subjectName];
    if (!subject) {
        throw new Error('sharedState is undefined!');
    }
    return subject;
}

const useSharedState = (subjectName, initialVal, isBehaviorSubject) => {
    const subject = newSharedState(subjectName, initialVal, isBehaviorSubject)
    const [state, setInternalState] = useState(subject.value);
    useEffect(() => {
        const subscription = subject.subscribe(newState => {
            setInternalState(newState);
        });
        return () => {
            if (subscription) {
                subscription.unsubscribe()
            }
        };
    }, [subject]);

    function setState(val) {
        subject.next(val);
    }

    return [state, setState];
}

export {useSharedState,newSharedState, getSharedState, updateSharedState}
