import { SensoryCategoryTypes, type SensoryCategoryEnum } from "../enums/SensoryCategoryTypes";
import { TasteModel } from "./TasteModel";

export class SensoryModel {
    name: string;
    category: SensoryCategoryEnum;
    sight: {
        description: string;
    };
    smell: {
        description: string;
    };
    taste: TasteModel;
    texture: {
        description: string;
    };

    constructor() {
        this.name = "";
        this.category = SensoryCategoryTypes.Food;
        this.sight = { description: "" };
        this.smell = { description: ""};
        this.taste = new TasteModel();
        this.texture = { description: "" };
    }
}