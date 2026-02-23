/**
 * WARNING: Before modifying this file, run the following command:
 * 
 * $ npx keycloakify own --path "login/KcContext.ts"
 * 
 * This file is provided by @oussemasahbeni/keycloakify-login-shadcn version 250004.0.15.
 * It was copied into your repository by the postinstall script: `keycloakify sync-extensions`.
 */

/* eslint-disable */

import {
    type ExtendKcContext,
    createUseKcContext
} from "@keycloakify/login-ui/KcContext";
import type { KcEnvName, ThemeName } from "../kc.gen";

export type KcContextExtension = {
    themeName: ThemeName;
    properties: Record<KcEnvName, string> & {};
    // NOTE: Here you can declare more properties to extend the KcContext
    // See: https://docs.keycloakify.dev/faq-and-help/some-values-you-need-are-missing-from-in-kccontext
    client: {
        baseUrl?: string;
    };
    darkMode?: boolean;
};

export type KcContextExtensionPerPage = {
    "login.ftl": {
        captchaRequired?: boolean;
        captchaSiteKey?: string;
        captchaAction?: string;
        captchaLanguage?: string;
    };
    "register.ftl": {
        captchaRequired?: boolean;
        captchaSiteKey?: string;
        captchaAction?: string;
        captchaLanguage?: string;
    };
    "login-reset-password.ftl": {
        captchaRequired?: boolean;
        captchaSiteKey?: string;
        captchaAction?: string;
        captchaLanguage?: string;
    };
};

export type KcContext = ExtendKcContext<KcContextExtension, KcContextExtensionPerPage>;

export const { useKcContext, KcContextProvider } = createUseKcContext<KcContext>();
