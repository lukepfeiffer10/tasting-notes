import { useContext, type Context } from "react";

export function preventNullContext<T>(
  maybeNullContext: Context<T | null>,
  correctProviderName: string
) {
  const context = useContext<T | null>(maybeNullContext);

  if (context === null) {
    throw new Error(
      `Use the provider: ${correctProviderName} in order to access the context.`
    );
  }

  return context!;
}