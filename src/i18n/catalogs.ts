import { createContext, useContext } from "react";
import { en, type Messages } from "./en";

/** Supported UI locales. Add e.g. `"id"` here together with its catalog. */
export type Locale = "en";

export const catalogs: Record<Locale, Messages> = { en };

export const I18nContext = createContext<{
  locale: Locale;
  messages: Messages;
}>({ locale: "en", messages: en });

/** The active locale's UI strings. */
export function useMessages(): Messages {
  return useContext(I18nContext).messages;
}
