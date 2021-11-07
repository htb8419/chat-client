import { useState, useEffect } from "react";
import { BehaviorSubject } from "rxjs";

const subjects = {};

function getNewSubject(initValue) {
    return new BehaviorSubject(initValue);
}

export const getSharedStateValue = (subjectName) => {
    if (!subjects[subjectName]) {
        return undefined;
    }
    const subject = subjects[subjectName];
    return subject.value;
};

export const useSharedState = (subjectName, initial) => {
    const [value, setValue] = useState(initial);

    if (!subjects[subjectName]) {
        subjects[subjectName] = getNewSubject(initial);
    }

    const subject = subjects[subjectName];

    useEffect(() => {
        const subscription = subject.subscribe((message) => {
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

    return {state:value, setState};
}
