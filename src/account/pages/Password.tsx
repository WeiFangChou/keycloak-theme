import { useState } from "react";
import type { PageProps } from "keycloakify/account/pages/PageProps";
import type { KcContext } from "../KcContext";
import type { I18n } from "../i18n";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FiLock, FiEye, FiEyeOff } from "react-icons/fi";

function PasswordInput(props: React.ComponentProps<"input">) {
    const [show, setShow] = useState(false);
    return (
        <div className="relative">
            <Input {...props} type={show ? "text" : "password"} className="pr-10" />
            <button
                type="button"
                tabIndex={-1}
                onClick={() => setShow((s) => !s)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
                {show ? <FiEyeOff className="h-4 w-4" /> : <FiEye className="h-4 w-4" />}
            </button>
        </div>
    );
}

export default function Password(props: PageProps<Extract<KcContext, { pageId: "password.ftl" }>, I18n>) {
    const { kcContext, i18n, doUseDefaultCss, classes, Template } = props;
    const { url, password, account, stateChecker } = kcContext;
    const { msg, msgStr } = i18n;

    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [newPasswordConfirm, setNewPasswordConfirm] = useState("");
    const [newPasswordError, setNewPasswordError] = useState("");
    const [newPasswordConfirmError, setNewPasswordConfirmError] = useState("");
    const [hasNewPasswordBlurred, setHasNewPasswordBlurred] = useState(false);
    const [hasNewPasswordConfirmBlurred, setHasNewPasswordConfirmBlurred] = useState(false);

    const checkNewPassword = (value: string) => {
        if (!password.passwordSet) return;
        setNewPasswordError(value === currentPassword ? msgStr("newPasswordSameAsOld") : "");
    };

    const checkNewPasswordConfirm = (value: string) => {
        if (!value) return;
        setNewPasswordConfirmError(newPassword !== value ? msgStr("passwordConfirmNotMatch") : "");
    };

    return (
        <Template
            {...{
                kcContext: {
                    ...kcContext,
                    message: (() => {
                        if (newPasswordError) return { type: "error" as const, summary: newPasswordError };
                        if (newPasswordConfirmError) return { type: "error" as const, summary: newPasswordConfirmError };
                        return kcContext.message;
                    })(),
                },
                i18n,
                doUseDefaultCss,
                classes,
            }}
            active="password"
        >
            <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-border p-6">
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <FiLock className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                        <h1 className="text-lg font-semibold">{msg("changePasswordHtmlTitle")}</h1>
                        <p className="text-sm text-muted-foreground">{msg("allFieldsRequired")}</p>
                    </div>
                </div>

                <form action={url.passwordUrl} method="post" className="space-y-5">
                    <input
                        type="text"
                        id="username"
                        name="username"
                        value={account.username ?? ""}
                        autoComplete="username"
                        readOnly
                        className="hidden"
                    />
                    <input type="hidden" id="stateChecker" name="stateChecker" value={stateChecker} />

                    {password.passwordSet && (
                        <div className="space-y-2">
                            <Label htmlFor="password">{msg("password")}</Label>
                            <PasswordInput
                                id="password"
                                name="password"
                                autoFocus
                                autoComplete="current-password"
                                value={currentPassword}
                                onChange={(e) => setCurrentPassword(e.target.value)}
                            />
                        </div>
                    )}

                    <div className="space-y-2">
                        <Label htmlFor="password-new">{msg("passwordNew")}</Label>
                        <PasswordInput
                            id="password-new"
                            name="password-new"
                            autoComplete="new-password"
                            value={newPassword}
                            onChange={(e) => {
                                setNewPassword(e.target.value);
                                if (hasNewPasswordBlurred) checkNewPassword(e.target.value);
                            }}
                            onBlur={() => {
                                setHasNewPasswordBlurred(true);
                                checkNewPassword(newPassword);
                            }}
                        />
                        {newPasswordError && (
                            <p className="text-sm text-destructive">{newPasswordError}</p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="password-confirm">{msg("passwordConfirm")}</Label>
                        <PasswordInput
                            id="password-confirm"
                            name="password-confirm"
                            autoComplete="new-password"
                            value={newPasswordConfirm}
                            onChange={(e) => {
                                setNewPasswordConfirm(e.target.value);
                                if (hasNewPasswordConfirmBlurred) checkNewPasswordConfirm(e.target.value);
                            }}
                            onBlur={() => {
                                setHasNewPasswordConfirmBlurred(true);
                                checkNewPasswordConfirm(newPasswordConfirm);
                            }}
                        />
                        {newPasswordConfirmError && (
                            <p className="text-sm text-destructive">{newPasswordConfirmError}</p>
                        )}
                    </div>

                    <div className="pt-2">
                        <Button
                            type="submit"
                            name="submitAction"
                            value="Save"
                            disabled={!!newPasswordError || !!newPasswordConfirmError}
                        >
                            {msg("doSave")}
                        </Button>
                    </div>
                </form>
            </div>
        </Template>
    );
}
