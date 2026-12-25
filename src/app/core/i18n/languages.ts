export const SUPPORTED_LANGUAGES: readonly string[] = ['pt-BR', 'en', 'es'];

export const DEFAULT_LANGUAGE: string = 'pt-BR';

export type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number];

export const LANGUAGE_STORAGE_KEY = 'pipe-language';

export const LABELS: Record<string, string> = {
  'pt-BR': 'Português',
  en: 'English',
  es: 'Español',
};

/**
 * Resolves an arbitrary language candidate (e.g. from `navigator.language`)
 * to one of the supported languages, respecting the supported set.
 *
 * - Exact match wins (e.g. "pt-BR" -> "pt-BR").
 * - Falls back to the base language match (e.g. "pt" -> "pt-BR", "en-US" -> "en").
 * - Falls back to DEFAULT_LANGUAGE when nothing matches.
 */
export function matchSupportedLanguage(candidate: string | undefined): SupportedLanguage {
	if (!candidate) {
		return DEFAULT_LANGUAGE as SupportedLanguage;
	}

	const normalized = candidate.trim();

	if (SUPPORTED_LANGUAGES.includes(normalized as SupportedLanguage)) {
		return normalized as SupportedLanguage;
	}

	const base = normalized.split('-')[0].toLowerCase();
	const match = SUPPORTED_LANGUAGES.find((lang) => lang.split('-')[0].toLowerCase() === base);

	return (match ?? DEFAULT_LANGUAGE) as SupportedLanguage;
}
