/**
 * WARNING: Before modifying this file, run the following command:
 *
 * $ npx keycloakify own --path "login/pages/register/Form.tsx"
 *
 * This file is provided by @oussemasahbeni/keycloakify-login-shadcn version 250004.0.15.
 * It was copied into your repository by the postinstall script: `keycloakify sync-extensions`.
 */

/* eslint-disable */

import { Button } from "@/components/ui/button";
import { useState } from "react";
import { assert } from "tsafe/assert";
import { useKcContext } from "../../KcContext";
import { UserProfileFormFields } from "../../components/UserProfileFormFields";
import { useI18n } from "../../i18n";
import { TermsAcceptance } from "./TermsAcceptance";

export function Form() {
  const { kcContext } = useKcContext();
  assert(kcContext.pageId === "register.ftl");
  const { msg, msgStr } = useI18n();

  const [isFormSubmittable, setIsFormSubmittable] = useState(false);
  const [areTermsAccepted, setAreTermsAccepted] = useState(false);

  return (
    <form
      id="kc-register-form"
      action={kcContext.url.registrationAction}
      className="space-y-3"
      method="post"
    >
      <UserProfileFormFields
        onIsFormSubmittableValueChange={setIsFormSubmittable}
      />
      {kcContext.termsAcceptanceRequired && (
        <TermsAcceptance
          messagesPerField={kcContext.messagesPerField}
          areTermsAccepted={areTermsAccepted}
          onAreTermsAcceptedValueChange={setAreTermsAccepted}
        />
      )}
      {kcContext.captchaRequired && (
        <div
          className="cf-turnstile"
          data-sitekey={kcContext.captchaSiteKey}
          data-action={kcContext.captchaAction}
          data-language={kcContext.captchaLanguage}
          data-size="flexible"
        />
      )}
      <Button
        disabled={
          !isFormSubmittable ||
          (kcContext.termsAcceptanceRequired && !areTermsAccepted)
        }
        className="w-full mt-2"
        name="register"
        type="submit"
      >
        {msgStr("doRegister")}
      </Button>

      <div className=" flex justify-end">
        <Button type="button" variant="ghost">
          <a href={kcContext.url.loginUrl}>{msg("backToLogin")}</a>
        </Button>
      </div>
    </form>
  );
}
