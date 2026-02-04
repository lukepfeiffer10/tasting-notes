import type React from "react";
import type { SensoryAspectTypes } from "../enums/SensoryAspectTypes";

export class SensoryAspectModel {
    component: React.ReactNode;
    title: string;
    type: SensoryAspectTypes;

    constructor(component: React.ReactNode, 
        title: string,
        type: SensoryAspectTypes
    ) {
        this.component = component;
        this.title = title;
        this.type = type;
    }
}