export const LANGUAGES = ["en", "ru"];

export const langCodes = {
  en: "en-GB",
  ru: "ru-RU",
};

export const LOCALE_VARIANTS = {
  en: ["en-gb", "en-us"],
};

export function getLocaleVariant(locale: string, variant: string) {
  // locale variant like en-GB from navigator.language
  if (locale !== variant.slice(2)) {
    return locale;
  }
  const formatVariant = variant.toLowerCase();
  return formatVariant;
}
