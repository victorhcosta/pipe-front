import { inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { TranslateService } from '@ngx-translate/core';
import { DEFAULT_LANGUAGE, LANGUAGE_STORAGE_KEY, matchSupportedLanguage, SUPPORTED_LANGUAGES } from './languages';

let authTokenKey = 'pipe-auth-token';

/**
 * Wrapper around `@ngx-translate/core` that owns the language preference
 * persistence rules of the application:
 *
 * - Unauthenticated users: preference kept in `localStorage`.
 * - Authenticated users: preference saved in the account profile, with a
 *   local cache for fast initialization.
 * - First visit: browser language detected, respecting supported languages.
 * - Fallback: `pt-BR`.
 */
export class TranslationService {
	private readonly translate = inject(TranslateService);

	/** Whether the current user is considered authenticated. */
	protected readonly isAuthenticated = signal<boolean>(false);

	constructor() {
		this.translate.addLangs(SUPPORTED_LANGUAGES as unknown as string[]);
		this.translate.setFallbackLang(DEFAULT_LANGUAGE);

		// Keep `<html lang>` in sync with the active language.
		this.translate.onLangChange.subscribe(() => {
			this.syncHtmlLang();
		});
	}

	/** Reactive current language. */
	readonly currentLang = this.translate.currentLang;

	/** Reactive loading state of the translation service. */
	readonly isLoading = this.translate.isLoading;

	/** Returns the list of supported languages. */
	getSupportedLanguages(): readonly string[] {
		return SUPPORTED_LANGUAGES;
	}

	/** Marks the user as authenticated or not. Used to pick the persistence strategy. */
	setAuthenticated(value: boolean): void {
		this.isAuthenticated.set(value);
	}

	/**
	 * Initializes the language following the priority:
	 * 1. Local cache (fast init) — always read first.
	 * 2. Authenticated users: account profile (source of truth).
	 * 3. Unauthenticated users: `localStorage`.
	 * 4. First visit: browser language detection.
	 * 5. Fallback: `pt-BR`.
	 */
	async init(): Promise<void> {
		const cached = this.readLocalCache();

		if (this.isAuthenticated()) {
			// Fast init from the local cache while the profile loads.
			if (cached) {
				await this.switchLanguage(cached);
			}
			const profileLang = await this.loadProfileLanguage();
			if (profileLang) {
				await this.switchLanguage(profileLang);
			} else if (!cached) {
				await this.switchLanguage(DEFAULT_LANGUAGE);
			}
			return;
		}

		if (cached) {
			await this.switchLanguage(cached);
			return;
		}

		// First visit: detect browser language.
		const browserLang = this.translate.getBrowserLang();
		const matched = matchSupportedLanguage(browserLang);
		await this.switchLanguage(matched);
	}

	/**
	 * Changes the active language and persists it according to the
	 * authentication state:
	 * - Unauthenticated: `localStorage` only.
	 * - Authenticated: account profile + local cache.
	 */
	async setLanguage(lang: string): Promise<void> {
		const resolved = matchSupportedLanguage(lang);
		await this.switchLanguage(resolved);

		this.translate.use(resolved).subscribe({
			error: (err) => console.error('[i18n] Failed to load translations', err),
		});

		if (this.isAuthenticated()) {
			await this.saveToProfile(resolved);
			this.writeLocalCache(resolved);
		} else {
			this.writeLocalCache(resolved);
		}
	}

	private async switchLanguage(lang: string): Promise<void> {
		const resolved = matchSupportedLanguage(lang);
		await firstValueFrom(this.translate.use(resolved));
		this.syncHtmlLang();
	}

	private syncHtmlLang(): void {
		const lang = this.translate.getCurrentLang() ?? DEFAULT_LANGUAGE;
		if (typeof document !== 'undefined') {
			document.documentElement.lang = lang;
		}
	}

	private readLocalCache(): string | null {
		if (typeof localStorage === 'undefined') {
			return null;
		}
		return localStorage.getItem(LANGUAGE_STORAGE_KEY);
	}

	private writeLocalCache(lang: string): void {
		if (typeof localStorage === 'undefined') {
			return;
		}
		localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
	}

	/**
	 * Loads the preferred language from the authenticated user's profile.
	 * Replace the implementation with the real account API call when the
	 * auth module is wired.
	 */
	private async loadProfileLanguage(): Promise<string | null> {
		try {
			const token = this.readAuthToken();
			if (!token) {
				return null;
			}
			// TODO: call GET /users/me/language and return the stored preference.
			return null;
		} catch {
			return null;
		}
	}

	/**
	 * Persists the preferred language to the authenticated user's profile.
	 * Replace the implementation with the real account API call when the
	 * auth module is wired.
	 */
	private async saveToProfile(lang: string): Promise<void> {
		try {
			const token = this.readAuthToken();
			if (!token) {
				return;
			}
			// TODO: call PATCH /users/me/language with { language: lang }.
		} catch {
			// Profile persistence must not block the UI.
		}
	}

	private readAuthToken(): string | null {
		if (typeof localStorage === 'undefined') {
			return null;
		}
		return localStorage.getItem(authTokenKey);
	}
}
