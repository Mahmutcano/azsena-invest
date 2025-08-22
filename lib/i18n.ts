export const defaultLocale = "tr" as const
export const locales = ["tr", "en"] as const

export type Locale = (typeof locales)[number]

export function getLocaleFromPathname(pathname: string): Locale {
  const segments = pathname.split("/")
  const locale = segments[1]
  return locales.includes(locale as Locale) ? (locale as Locale) : defaultLocale
}

export function removeLocaleFromPathname(pathname: string): string {
  const segments = pathname.split("/")
  if (locales.includes(segments[1] as Locale)) {
    return "/" + segments.slice(2).join("/")
  }
  return pathname
}
