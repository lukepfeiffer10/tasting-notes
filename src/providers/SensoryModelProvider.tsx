import React, {
  createContext,
  useReducer,
  type PropsWithChildren,
} from "react";
import { SensoryModel } from "../models/SensoryModel";
import {
  SensoryAspectTypes,
  type SensoryAspectEnum,
} from "../enums/SensoryAspectTypes";
import type { TasteModel } from "../models/TasteModel";
import type { SensoryCategoryEnum } from "../enums/SensoryCategoryTypes";
import { preventNullContext } from "./utils";

export const SensoryModelContext = createContext<SensoryModel | null>(null);
export const SensoryModelDispatchContext =
  createContext<React.Dispatch<SensoryModelAction> | null>(null);

export type SensoryModelAction =
  | {
      type: SensoryAspectEnum;
      value: Partial<TasteModel> | string;
    }
  | {
      type: "name";
      value: string;
    }
  | {
      type: "category";
      value: SensoryCategoryEnum;
    };

export interface SensoryModelProviderProps extends PropsWithChildren {
  model?: SensoryModel;
}

export function SensoryModelProvider({
  children,
  model,
}: SensoryModelProviderProps) {
  const [sensoryModel, dispatch] = useReducer(
    sensoryModelReducer,
    model ?? new SensoryModel(),
  );

  return (
    <SensoryModelContext value={sensoryModel}>
      <SensoryModelDispatchContext value={dispatch}>
        {children}
      </SensoryModelDispatchContext>
    </SensoryModelContext>
  );
}

export function useSensoryModel() {
  return preventNullContext(SensoryModelContext, "SensoryModelProvider");
}

export function useSensoryModelDispatch() {
  return preventNullContext(
    SensoryModelDispatchContext,
    "SensoryModelProvider",
  );
}

function sensoryModelReducer(
  sensoryModel: SensoryModel,
  action: SensoryModelAction,
) {
  let newSensoryModel: SensoryModel = { ...sensoryModel };
  switch (action.type) {
    case SensoryAspectTypes.Sight:
      newSensoryModel.sight.description = action.value as string;
      break;
    case SensoryAspectTypes.Smell:
      newSensoryModel.smell.description = action.value as string;
      break;
    case SensoryAspectTypes.Taste:
      newSensoryModel.taste = {
        ...sensoryModel.taste,
        ...(action.value as TasteModel),
      };
      break;
    case SensoryAspectTypes.Texture:
      newSensoryModel.texture.description = action.value as string;
      break;
    case "name":
      newSensoryModel.name = action.value;
      break;
    case "category":
      newSensoryModel.category = action.value;
      break;
    default:
      break;
  }

  return newSensoryModel;
}
