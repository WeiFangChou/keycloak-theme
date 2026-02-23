/**
 * WARNING: Before modifying this file, run the following command:
 * 
 * $ npx keycloakify own --path "login/i18n.ts"
 * 
 * This file is provided by @oussemasahbeni/keycloakify-login-shadcn version 250004.0.15.
 * It was copied into your repository by the postinstall script: `keycloakify sync-extensions`.
 */

/* eslint-disable */

import { i18nBuilder } from "@keycloakify/login-ui/i18n";
import type { ThemeName } from "../kc.gen";

/** @see: https://docs.keycloakify.dev/features/i18n */
const { I18nProvider, useI18n } = i18nBuilder
    .withThemeName<ThemeName>()
    .withCustomTranslations({
        en: {
            welcomeMessage: "Book Your Perfect Court",
            subWelcomeMessage: "Easy Reservations, More Time to Play",
            loginAccountTitle: "Log in to your account",
            registerTitle: "Create a new account",
            email: "Email",
            enterCredentials: "Enter your credentials below to log in",
            noAccount: "Don't have an account?",
            doRegister: "Go to Register",
            "organization.selectTitle": "Select your organization",
            "organization.pickPlaceholder": "Pick an organization to continue"
        },
        "zh-TW": {
            welcomeMessage: "預訂您的理想場地",
            subWelcomeMessage: "輕鬆預約，享受運動的樂趣",
            loginAccountTitle: "登入您的帳戶",
            registerTitle: "註冊新帳戶",
            email: "電子郵件",
            enterCredentials: "在下面輸入您的憑據以登入",
            noAccount: "還沒有帳戶？",
            doRegister: "前往註冊",
            "organization.selectTitle": "選擇您的組織",
            "organization.pickPlaceholder": "選擇一個組織以繼續"
        }
    })
    .build();

export { I18nProvider, useI18n };
