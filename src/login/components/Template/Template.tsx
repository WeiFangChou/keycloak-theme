/**
 * WARNING: Before modifying this file, run the following command:
 *
 * $ npx keycloakify own --path "login/components/Template/Template.tsx"
 *
 * This file is provided by @oussemasahbeni/keycloakify-login-shadcn version 250004.0.15.
 * It was copied into your repository by the postinstall script: `keycloakify sync-extensions`.
 */

/* eslint-disable */

import { Languages } from "@/components/langauges";
import { ModeToggle } from "@/components/theme-toggle";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { redirectUrlOrigin } from "@/login/shared/redirectUrlOrigin";
import { kcSanitize } from "@keycloakify/login-ui/kcSanitize";
import { useKcClsx } from "@keycloakify/login-ui/useKcClsx";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@radix-ui/react-tooltip";
import { useSetClassName } from "keycloakify/tools/useSetClassName";
import { RotateCcw } from "lucide-react";
import type { ReactNode } from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import { FiHome } from "react-icons/fi";
import { useI18n } from "../../i18n";
import { useKcContext } from "../../KcContext";
import { useInitializeTemplate } from "./useInitializeTemplate";

const APP_NAME = "BookCourt";

const HERO_IMAGES = [
  `${import.meta.env.BASE_URL}hero_bg_image1.jpg`,
  `${import.meta.env.BASE_URL}hero_bg_image2.jpg`,
  `${import.meta.env.BASE_URL}hero_bg_image3.jpg`,
];

export function Template(props: {
  displayInfo?: boolean;
  displayMessage?: boolean;
  displayRequiredFields?: boolean;
  headerNode: ReactNode;
  socialProvidersNode?: ReactNode;
  infoNode?: ReactNode;
  documentTitle?: string;
  bodyClassName?: string;
  children: ReactNode;
}) {
  const {
    displayInfo = false,
    displayMessage = true,
    displayRequiredFields = false,
    headerNode,
    socialProvidersNode = null,
    infoNode = null,
    documentTitle,
    bodyClassName,
    children,
  } = props;

  const { kcContext } = useKcContext();

  const { auth, url, message, isAppInitiatedAction } = kcContext;

  const { msg, msgStr, enabledLanguages } = useI18n();

  const { kcClsx } = useKcClsx();

  useEffect(() => {
    document.title =
      documentTitle ??
      msgStr("loginTitle", kcContext.realm.displayName || kcContext.realm.name);
  }, []);

  useSetClassName({
    qualifiedName: "html",
    className: kcClsx("kcHtmlClass"),
  });

  useSetClassName({
    qualifiedName: "body",
    className: bodyClassName ?? kcClsx("kcBodyClass"),
  });

  const [heroIndex, setHeroIndex] = useState(0);
  const dragStartX = useRef<number | null>(null);

  const goNext = useCallback(() => {
    setHeroIndex(i => (i + 1) % HERO_IMAGES.length);
  }, []);

  const goPrev = useCallback(() => {
    setHeroIndex(i => (i - 1 + HERO_IMAGES.length) % HERO_IMAGES.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(goNext, 15000);
    return () => clearInterval(timer);
  }, [goNext]);

  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    dragStartX.current = e.clientX;
  }, []);

  const handlePointerUp = useCallback((e: React.PointerEvent) => {
    if (dragStartX.current === null) return;
    const diff = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(diff) < 50) return;
    if (diff < 0) goNext();
    else goPrev();
  }, [goNext, goPrev]);

  const { isReadyToRender } = useInitializeTemplate();

  if (!isReadyToRender) {
    return null;
  }

  return (
    <div className="min-h-dvh dark:bg-slate-950 p-4 lg:p-10">
      <div className="grid min-h-[calc(100dvh-2rem)] lg:min-h-[calc(100dvh-5rem)] lg:grid-cols-2 rounded-3xl overflow-hidden shadow-2xl">
        {/* Left side - hero image */}
        <div
          className="relative hidden lg:block cursor-grab active:cursor-grabbing"
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
        >
          <img
            key={heroIndex}
            alt="Background"
            className="absolute inset-0 h-full w-full object-cover animate-fade-in"
            src={HERO_IMAGES[heroIndex]}
          />
          <div className="absolute inset-0 bg-black/30" />
          <div className="absolute top-8 left-8 z-10">
            <div className="flex items-center gap-3">
              <div className="rounded-full aspect-square w-10 h-10 bg-white flex items-center justify-center">
                <img
                  src={`${import.meta.env.BASE_URL}logo.svg`}
                  width={24}
                  height={24}
                  alt="Logo"
                />
              </div>
              <span className="text-white text-xl font-semibold">
                {APP_NAME}
              </span>
            </div>
          </div>
          <div className="absolute bottom-8 left-8 right-8 z-10">
            <h2 className="text-white text-4xl font-bold mb-2">
              {msg("welcomeMessage")}
            </h2>
            <h2 className="text-white/60 text-xl font-bold mb-2">
              {msg("subWelcomeMessage")}
            </h2>
            <div className="flex gap-2 mt-4">
              {HERO_IMAGES.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setHeroIndex(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === heroIndex ? "w-8 bg-white" : "w-2 bg-white/50 hover:bg-white/70"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Right side - form */}
        <div className="flex flex-col bg-gray-100 dark:bg-zinc-800">
          {/* Navigation bar */}
          <div className="flex justify-between items-center p-4 lg:p-6">
            <Button type="button" variant="ghost" size="icon" asChild>
              <a href={kcContext.client.baseUrl ?? redirectUrlOrigin}>
                <FiHome className="h-5 w-5" />
              </a>
            </Button>
            <div className="flex items-center gap-2">
              {enabledLanguages.length > 1 && <Languages />}
              {kcContext.darkMode !== false && <ModeToggle />}
            </div>
          </div>

          {/* Mobile header with logo */}
          <div className="lg:hidden flex flex-col items-center justify-center gap-2 mb-6 px-6">
            <img
              src={`${import.meta.env.BASE_URL}logo.svg`}
              width={48}
              height={48}
              alt="Logo"
            />
            <span className="text-xl font-semibold">{APP_NAME}</span>
          </div>

          <div className="flex flex-1 items-center justify-center px-6 lg:px-12">
            <div className="w-full max-w-md">
              {/* Header */}
              <div className="mb-8">
                {(() => {
                  const node = !(
                    auth !== undefined &&
                    auth.showUsername &&
                    !auth.showResetCredentials
                  ) ? (
                    <div className="text-start">
                      <h1 className="text-2xl font-bold">{headerNode}</h1>
                    </div>
                  ) : (
                    <div id="kc-username" className="flex items-center gap-2">
                      <label
                        className="font-semibold text-lg"
                        id="kc-attempted-username"
                      >
                        {auth.attemptedUsername}
                      </label>

                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button variant="outline" size="icon" asChild>
                              <a
                                id="reset-login"
                                href={url.loginRestartFlowUrl}
                                aria-label={msgStr("restartLoginTooltip")}
                              >
                                <RotateCcw className="h-4 w-4" />
                              </a>
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>{msg("restartLoginTooltip")}</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </div>
                  );

                  if (displayRequiredFields) {
                    return (
                      <div className="flex items-center justify-between gap-2">
                        <div>{node}</div>
                        <div>
                          <span className="subtitle">
                            <span className="text-red-500">*</span>
                            {msg("requiredFields")}
                          </span>
                        </div>
                      </div>
                    );
                  }

                  return node;
                })()}
              </div>

              {/* Content */}
              <div id="kc-content">
                <div id="kc-content-wrapper">
                  {displayMessage &&
                    message !== undefined &&
                    (message.type !== "warning" || !isAppInitiatedAction) && (
                      <Alert variant={message.type} className="my-3">
                        <AlertDescription>
                          <div>
                            <span
                              dangerouslySetInnerHTML={{
                                __html: kcSanitize(message.summary),
                              }}
                            />
                          </div>
                        </AlertDescription>
                      </Alert>
                    )}
                  <div className="children">{children}</div>
                  {socialProvidersNode}
                  {auth !== undefined && auth.showTryAnotherWayLink && (
                    <form
                      id="kc-select-try-another-way-form"
                      action={url.loginAction}
                      method="post"
                    >
                      <div className={kcClsx("kcFormGroupClass")}>
                        <input type="hidden" name="tryAnotherWay" value="on" />
                        <a
                          href="#"
                          id="try-another-way"
                          onClick={(event) => {
                            document.forms[
                              "kc-select-try-another-way-form" as never
                            ].submit();
                            event.preventDefault();
                            return false;
                          }}
                        >
                          {msg("doTryAnotherWay")}
                        </a>
                      </div>
                    </form>
                  )}
                  {displayInfo && (
                    <div className="text-center text-sm mt-4">{infoNode}</div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
