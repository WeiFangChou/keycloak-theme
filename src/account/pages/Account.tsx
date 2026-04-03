import type { PageProps } from "keycloakify/account/pages/PageProps";
import type { KcContext } from "../KcContext";
import type { I18n } from "../i18n";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FiUser } from "react-icons/fi";

export default function Account(props: PageProps<Extract<KcContext, { pageId: "account.ftl" }>, I18n>) {
    const { kcContext, i18n, doUseDefaultCss, classes, Template } = props;
    const { url, realm, messagesPerField, stateChecker, account, referrer } = kcContext;
    const { msg } = i18n;

    return (
        <Template {...{ kcContext, i18n, doUseDefaultCss, classes }} active="account">
            <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-border p-6">
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <FiUser className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                        <h1 className="text-lg font-semibold">{msg("editAccountHtmlTitle")}</h1>
                        <p className="text-sm text-muted-foreground">{msg("allFieldsRequired")}</p>
                    </div>
                </div>

                <form action={url.accountUrl} method="post" className="space-y-5">
                    <input type="hidden" id="stateChecker" name="stateChecker" value={stateChecker} />

                    {!realm.registrationEmailAsUsername && (
                        <div className="space-y-2">
                            <Label htmlFor="username" className="flex items-center gap-1">
                                {msg("username")}
                                {realm.editUsernameAllowed && (
                                    <span className="text-destructive">*</span>
                                )}
                            </Label>
                            <Input
                                id="username"
                                name="username"
                                type="text"
                                disabled={!realm.editUsernameAllowed}
                                defaultValue={account.username ?? ""}
                                className={messagesPerField.existsError("username") ? "border-destructive" : ""}
                            />
                            {messagesPerField.existsError("username") && (
                                <p className="text-sm text-destructive">{messagesPerField.get("username")}</p>
                            )}
                        </div>
                    )}

                    <div className="space-y-2">
                        <Label htmlFor="email" className="flex items-center gap-1">
                            {msg("email")}
                            <span className="text-destructive">*</span>
                        </Label>
                        <Input
                            id="email"
                            name="email"
                            type="text"
                            autoFocus
                            defaultValue={account.email ?? ""}
                            className={messagesPerField.existsError("email") ? "border-destructive" : ""}
                        />
                        {messagesPerField.existsError("email") && (
                            <p className="text-sm text-destructive">{messagesPerField.get("email")}</p>
                        )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div className="space-y-2">
                            <Label htmlFor="firstName" className="flex items-center gap-1">
                                {msg("firstName")}
                                <span className="text-destructive">*</span>
                            </Label>
                            <Input
                                id="firstName"
                                name="firstName"
                                type="text"
                                defaultValue={account.firstName ?? ""}
                                className={messagesPerField.existsError("firstName") ? "border-destructive" : ""}
                            />
                            {messagesPerField.existsError("firstName") && (
                                <p className="text-sm text-destructive">{messagesPerField.get("firstName")}</p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="lastName" className="flex items-center gap-1">
                                {msg("lastName")}
                                <span className="text-destructive">*</span>
                            </Label>
                            <Input
                                id="lastName"
                                name="lastName"
                                type="text"
                                defaultValue={account.lastName ?? ""}
                                className={messagesPerField.existsError("lastName") ? "border-destructive" : ""}
                            />
                            {messagesPerField.existsError("lastName") && (
                                <p className="text-sm text-destructive">{messagesPerField.get("lastName")}</p>
                            )}
                        </div>
                    </div>

                    <div className="flex items-center gap-3 pt-2">
                        <Button type="submit" name="submitAction" value="Save">
                            {msg("doSave")}
                        </Button>
                        <Button type="submit" variant="outline" name="submitAction" value="Cancel">
                            {msg("doCancel")}
                        </Button>
                        {referrer !== undefined && (
                            <Button variant="ghost" asChild>
                                <a href={referrer.url}>{msg("backToApplication")}</a>
                            </Button>
                        )}
                    </div>
                </form>
            </div>
        </Template>
    );
}
