import { ApplicationConfig, APP_INITIALIZER } from "@angular/core";
import { provideBrowserGlobalErrorListeners } from "@angular/core";
import { provideRouter } from "@angular/router";
import { routes } from "./app.routes";
import { provideClientHydration } from "@angular/platform-browser";
import { provideAnimations } from "@angular/platform-browser/animations";
import { provideHttpClient, withInterceptors } from "@angular/common/http";

import { provideTranslateService } from "@ngx-translate/core";
import { provideTranslateHttpLoader } from "@ngx-translate/http-loader";

import { TranslationService } from "./core/i18n/translation.service";
import { acceptLanguageInterceptor } from "./core/i18n/accept-language.interceptor";
import { DEFAULT_LANGUAGE, SUPPORTED_LANGUAGES } from "./core/i18n/languages";

export function initTranslation(translation: TranslationService): () => Promise<void> {
	return () => translation.init();
}

export const appConfig: ApplicationConfig = {
	providers: [
		provideBrowserGlobalErrorListeners(),
		provideRouter(routes),
		provideClientHydration(),
		provideAnimations(),
		provideHttpClient(withInterceptors([acceptLanguageInterceptor])),
		provideTranslateService({
			lang: DEFAULT_LANGUAGE,
			fallbackLang: DEFAULT_LANGUAGE,
			langs: [...SUPPORTED_LANGUAGES],
		}),
		provideTranslateHttpLoader({
			prefix: "assets/i18n/",
			suffix: ".json",
		}),
		{
			provide: APP_INITIALIZER,
			useFactory: initTranslation,
			deps: [TranslationService],
			multi: true,
		},
	],
};
