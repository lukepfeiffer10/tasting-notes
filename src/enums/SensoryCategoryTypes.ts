export const SensoryCategoryTypes = {
    Food: "Food",
    Beverage: "Beverage"
} as const;

export type SensoryCategoryEnum = typeof SensoryCategoryTypes[keyof typeof SensoryCategoryTypes];