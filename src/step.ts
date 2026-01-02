import type React from "react";

export class Step {
    previous: Step | null;
    next: Step | null;
    component: React.ReactNode;
    title: string;

    constructor(previous: Step | null, 
        next: Step | null, 
        component: React.ReactNode, 
        title: string) {
            
        this.previous = previous;
        this.next = next;
        this.component = component;
        this.title = title;
    }
}