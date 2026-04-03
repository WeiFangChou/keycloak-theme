import { kcSanitize } from "keycloakify/lib/kcSanitize";
import type { PageProps } from "keycloakify/account/pages/PageProps";
import type { KcContext } from "../KcContext";
import type { I18n } from "../i18n";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FiSmartphone, FiTrash2, FiShield, FiCheckCircle } from "react-icons/fi";

export default function Totp(props: PageProps<Extract<KcContext, { pageId: "totp.ftl" }>, I18n>) {
    const { kcContext, i18n, doUseDefaultCss, classes, Template } = props;
    const { totp, mode, url, messagesPerField, stateChecker } = kcContext;
    const { msg, msgStr, advancedMsg } = i18n;

    return (
        <Template {...{ kcContext, i18n, doUseDefaultCss, classes }} active="totp">
            <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-border p-6">
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <FiSmartphone className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                        <h1 className="text-lg font-semibold">{msg("authenticatorTitle")}</h1>
                        <p className="text-sm text-muted-foreground">{msg("mobileAuthenticatorSetupTitle") || "Two-factor authentication"}</p>
                    </div>
                </div>

                {/* Existing TOTP credentials */}
                {totp.enabled && totp.otpCredentials.length > 0 && (
                    <div className="mb-6">
                        <h2 className="text-sm font-medium text-muted-foreground mb-3">{msg("configureAuthenticators")}</h2>
                        <div className="space-y-2">
                            {totp.otpCredentials.map((credential, index) => (
                                <div
                                    key={index}
                                    className="flex items-center justify-between p-3 rounded-xl border border-border bg-accent/30"
                                >
                                    <div className="flex items-center gap-3">
                                        <FiCheckCircle className="h-4 w-4 text-green-500" />
                                        <div>
                                            <p className="text-sm font-medium">{msg("mobile")}</p>
                                            {credential.userLabel && (
                                                <p className="text-xs text-muted-foreground">{credential.userLabel}</p>
                                            )}
                                        </div>
                                    </div>
                                    <form action={url.totpUrl} method="post">
                                        <input type="hidden" name="stateChecker" value={stateChecker} />
                                        <input type="hidden" name="submitAction" value="Delete" />
                                        <input type="hidden" name="credentialId" value={credential.id} />
                                        <Button
                                            type="submit"
                                            variant="ghost"
                                            size="icon"
                                            className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                                        >
                                            <FiTrash2 className="h-4 w-4" />
                                        </Button>
                                    </form>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Setup new TOTP */}
                {!totp.enabled && (
                    <div className="space-y-6">
                        <div className="rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900 p-4">
                            <div className="flex items-start gap-3">
                                <FiShield className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5" />
                                <div className="space-y-4">
                                    <div>
                                        <p className="text-sm font-medium text-blue-800 dark:text-blue-300 mb-1">
                                            {msg("totpStep1")}
                                        </p>
                                        <ul className="space-y-1">
                                            {totp.supportedApplications?.map((app) => (
                                                <li key={app} className="text-sm text-blue-700 dark:text-blue-400">
                                                    • {advancedMsg(app)}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    {mode === "manual" ? (
                                        <div>
                                            <p className="text-sm font-medium text-blue-800 dark:text-blue-300 mb-2">
                                                {msg("totpManualStep2")}
                                            </p>
                                            <code className="block bg-white dark:bg-zinc-900 text-sm font-mono px-3 py-2 rounded-lg border border-blue-200 dark:border-blue-900 break-all">
                                                {totp.totpSecretEncoded}
                                            </code>
                                            <a
                                                href={totp.qrUrl}
                                                className="text-sm text-blue-600 dark:text-blue-400 underline mt-2 inline-block"
                                            >
                                                {msg("totpScanBarcode")}
                                            </a>
                                            <div className="mt-3 text-sm text-blue-700 dark:text-blue-400 space-y-1">
                                                <p className="font-medium">{msg("totpManualStep3")}</p>
                                                <p>{msg("totpType")}: {msg(`totp.${totp.policy.type}` as Parameters<typeof msg>[0])}</p>
                                                <p>{msg("totpAlgorithm")}: {totp.policy.getAlgorithmKey()}</p>
                                                <p>{msg("totpDigits")}: {totp.policy.digits}</p>
                                                {totp.policy.type === "totp" ? (
                                                    <p>{msg("totpInterval")}: {totp.policy.period}</p>
                                                ) : (
                                                    <p>{msg("totpCounter")}: {totp.policy.initialCounter}</p>
                                                )}
                                            </div>
                                        </div>
                                    ) : (
                                        <div>
                                            <p className="text-sm font-medium text-blue-800 dark:text-blue-300 mb-2">
                                                {msg("totpStep2")}
                                            </p>
                                            <img
                                                src={`data:image/png;base64, ${totp.totpSecretQrCode}`}
                                                alt="QR Code"
                                                className="w-40 h-40 rounded-lg border border-blue-200 dark:border-blue-900 bg-white p-1"
                                            />
                                            <a
                                                href={totp.manualUrl}
                                                className="text-sm text-blue-600 dark:text-blue-400 underline mt-2 inline-block"
                                            >
                                                {msg("totpUnableToScan")}
                                            </a>
                                        </div>
                                    )}

                                    <div>
                                        <p className="text-sm font-medium text-blue-800 dark:text-blue-300">
                                            {msg("totpStep3")}
                                        </p>
                                        <p className="text-sm text-blue-700 dark:text-blue-400">{msg("totpStep3DeviceName")}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <form action={url.totpUrl} id="kc-totp-settings-form" method="post" className="space-y-4">
                            <input type="hidden" name="stateChecker" value={stateChecker} />

                            <div className="space-y-2">
                                <Label htmlFor="totp" className="flex items-center gap-1">
                                    {msg("authenticatorCode")}
                                    <span className="text-destructive">*</span>
                                </Label>
                                <Input
                                    id="totp"
                                    name="totp"
                                    type="text"
                                    autoComplete="off"
                                    aria-invalid={messagesPerField.existsError("totp")}
                                    className={messagesPerField.existsError("totp") ? "border-destructive" : ""}
                                />
                                {messagesPerField.existsError("totp") && (
                                    <p
                                        className="text-sm text-destructive"
                                        dangerouslySetInnerHTML={{ __html: kcSanitize(messagesPerField.get("totp")) }}
                                    />
                                )}
                            </div>

                            <input type="hidden" name="totpSecret" value={totp.totpSecret} />
                            {mode && <input type="hidden" name="mode" value={mode} />}

                            <div className="space-y-2">
                                <Label htmlFor="userLabel" className="flex items-center gap-1">
                                    {msg("totpDeviceName")}
                                    {totp.otpCredentials.length >= 1 && <span className="text-destructive">*</span>}
                                </Label>
                                <Input
                                    id="userLabel"
                                    name="userLabel"
                                    type="text"
                                    autoComplete="off"
                                    aria-invalid={messagesPerField.existsError("userLabel")}
                                    className={messagesPerField.existsError("userLabel") ? "border-destructive" : ""}
                                />
                                {messagesPerField.existsError("userLabel") && (
                                    <p
                                        className="text-sm text-destructive"
                                        dangerouslySetInnerHTML={{ __html: kcSanitize(messagesPerField.get("userLabel")) }}
                                    />
                                )}
                            </div>

                            <div className="flex gap-3 pt-2">
                                <Button type="submit" id="saveTOTPBtn">
                                    {msg("doSave")}
                                </Button>
                                <Button
                                    type="submit"
                                    variant="outline"
                                    id="cancelTOTPBtn"
                                    name="submitAction"
                                    value="Cancel"
                                >
                                    {msg("doCancel")}
                                </Button>
                            </div>
                        </form>
                    </div>
                )}
            </div>
        </Template>
    );
}
