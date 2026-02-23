/**
 * WARNING: Before modifying this file, run the following command:
 *
 * $ npx keycloakify own --path "login/pages/login/useProviderLogos.tsx"
 *
 * This file is provided by @oussemasahbeni/keycloakify-login-shadcn version 250004.0.15.
 * It was copied into your repository by the postinstall script: `keycloakify sync-extensions`.
 */

/* eslint-disable */

const BASE = `${import.meta.env.BASE_URL}auth/`;

const useProviderLogos: () => Record<string, string> = () => ({
    apple: `${BASE}apple.svg`,
    facebook: `${BASE}facebook.svg`,
    google: `${BASE}google.svg`,
    line: `${BASE}line.svg`
});

export default useProviderLogos;
