/**
 * Locale configuration for react-datepicker
 * Registers all supported locales from date-fns
 */
import { registerLocale } from "react-datepicker";
import { enUS, enGB, es, fr, de, nl, it, pt, ja, zhCN } from "date-fns/locale";

/**
 * Initialize and register all supported locales
 * This function is automatically called when the module is imported
 */
export const initializeLocales = (): void => {
    registerLocale("enUS", enUS);
    registerLocale("enGB", enGB);
    registerLocale("es", es);
    registerLocale("fr", fr);
    registerLocale("de", de);
    registerLocale("nl", nl);
    registerLocale("it", it);
    registerLocale("pt", pt);
    registerLocale("ja", ja);
    registerLocale("zh", zhCN);
};

// Auto-initialize locales on module load
initializeLocales();
