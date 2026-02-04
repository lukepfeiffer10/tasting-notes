import React, {
  createContext,
  useReducer,
  type PropsWithChildren,
} from "react";
import { preventNullContext } from "./utils";

export const AppTitleContext = createContext<string | null>(null);
export const AppTitleDispatchContext =
  createContext<React.Dispatch<AppTitleAction> | null>(null);

export type AppTitleAction = { type: "set"; value: string };

export function AppTitleProvider({ children }: PropsWithChildren) {
  const [title, dispatch] = useReducer(appTitleReducer, "");

  return (
    <AppTitleContext value={title}>
      <AppTitleDispatchContext value={dispatch}>
        {children}
      </AppTitleDispatchContext>
    </AppTitleContext>
  );
}

export function useAppTitle() {
  return preventNullContext(AppTitleContext, "AppTitleContext");
}

export function useAppTitleDispatch() {
  return preventNullContext(AppTitleDispatchContext, "AppTitleDispatchContext");
}

function appTitleReducer(currentTitle: string, action: AppTitleAction) {
  switch (action.type) {
    case "set":
      return action.value;
    default:
      return currentTitle;
  }
}
