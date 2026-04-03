import type { PageProps } from "keycloakify/account/pages/PageProps";
import type { KcContext } from "../KcContext";
import type { I18n } from "../i18n";
import { Button } from "@/components/ui/button";
import { FiLink, FiLink2, FiMinusCircle } from "react-icons/fi";

export default function FederatedIdentity(props: PageProps<Extract<KcContext, { pageId: "federatedIdentity.ftl" }>, I18n>) {
    const { kcContext, i18n, doUseDefaultCss, classes, Template } = props;
    const { url, federatedIdentity, stateChecker } = kcContext;
    const { msg } = i18n;

    return (
        <Template {...{ kcContext, i18n, doUseDefaultCss, classes }} active="social">
            <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-border p-6">
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <FiLink className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                        <h1 className="text-lg font-semibold">{msg("federatedIdentitiesHtmlTitle")}</h1>
                        <p className="text-sm text-muted-foreground">
                            {federatedIdentity.identities.filter((i) => i.connected).length} / {federatedIdentity.identities.length} {msg("federatedIdentity")}
                        </p>
                    </div>
                </div>

                <div className="space-y-3">
                    {federatedIdentity.identities.map((identity) => (
                        <div
                            key={identity.providerId}
                            className="flex items-center justify-between p-4 rounded-xl border border-border hover:bg-accent/30 transition-colors"
                        >
                            <div className="flex items-center gap-3">
                                <div className={`w-9 h-9 rounded-full flex items-center justify-center ${identity.connected ? "bg-green-100 dark:bg-green-950/40" : "bg-muted"}`}>
                                    {identity.connected ? (
                                        <FiLink2 className="h-4 w-4 text-green-600 dark:text-green-400" />
                                    ) : (
                                        <FiMinusCircle className="h-4 w-4 text-muted-foreground" />
                                    )}
                                </div>
                                <div>
                                    <p className="text-sm font-medium">{identity.displayName}</p>
                                    {identity.connected && identity.userName && (
                                        <p className="text-xs text-muted-foreground">{identity.userName}</p>
                                    )}
                                </div>
                            </div>

                            <div>
                                {identity.connected ? (
                                    federatedIdentity.removeLinkPossible && (
                                        <form action={url.socialUrl} method="post" className="inline">
                                            <input type="hidden" name="stateChecker" value={stateChecker} />
                                            <input type="hidden" name="action" value="remove" />
                                            <input type="hidden" name="providerId" value={identity.providerId} />
                                            <Button
                                                type="submit"
                                                variant="outline"
                                                size="sm"
                                                className="text-destructive border-destructive/30 hover:bg-destructive/10"
                                            >
                                                {msg("doRemove")}
                                            </Button>
                                        </form>
                                    )
                                ) : (
                                    <form action={url.socialUrl} method="post" className="inline">
                                        <input type="hidden" name="stateChecker" value={stateChecker} />
                                        <input type="hidden" name="action" value="add" />
                                        <input type="hidden" name="providerId" value={identity.providerId} />
                                        <Button type="submit" size="sm" variant="outline">
                                            {msg("doAdd")}
                                        </Button>
                                    </form>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </Template>
    );
}
