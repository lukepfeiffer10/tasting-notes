
export const SensoryAspectTypes = {
    Sight: "Sight",
    Smell: "Smell",
    Taste: "Taste",
    Texture: "Texture"
} as const;

export type SensoryAspectEnum = typeof SensoryAspectTypes[keyof typeof SensoryAspectTypes];
