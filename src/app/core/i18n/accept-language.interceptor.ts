import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { TranslationService } from './translation.service';

/**
 * Adds the `Accept-Language` header to every outgoing HTTP request based on
 * the active application language, so the back-end can negotiate content
 * (e.g. artifacts, e-mails) in the user's preferred language.
 */
export const acceptLanguageInterceptor: HttpInterceptorFn = (req, next) => {
	const translation = inject(TranslationService);
	const lang = translation.currentLang() ?? 'pt-BR';

	const modified = req.clone({
		setHeaders: {
			'Accept-Language': lang,
		},
	});

	return next(modified);
};
