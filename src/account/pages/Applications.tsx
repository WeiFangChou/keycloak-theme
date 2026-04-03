import type { PageProps } from "keycloakify/account/pages/PageProps";
import type { KcContext } from "../KcContext";
import type { I18n } from "../i18n";
import { Button } from "@/components/ui/button";
import { FiGrid, FiExternalLink } from "react-icons/fi";

function isArrayWithEmptyObject(variable: unknown): boolean {
    return Array.isArray(variable) && variable.length === 1 && typeof variable[0] === "object" && Object.keys(variable[0] as object).length === 0;
}

export default function Applications(props: PageProps<Extract<KcContext, { pageId: "applications.ftl" }>, I18n>) {
    const { kcContext, i18n, doUseDefaultCss, classes, Template } = props;
    const { url, applications: { applications }, stateChecker } = kcContext;
    const { msg, advancedMsg } = i18n;

    return (
        <Template {...{ kcContext, i18n, doUseDefaultCss, classes }} active="applications">
            <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-border p-6">
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <FiGrid className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                        <h1 className="text-lg font-semibold">{msg("applicationsHtmlTitle")}</h1>
                        <p className="text-sm text-muted-foreground">{applications.length} {msg("applications")}</p>
                    </div>
                </div>

                <form action={url.applicationsUrl} method="post">
                    <input type="hidden" id="stateChecker" name="stateChecker" value={stateChecker} />
                    <input type="hidden" id="referrer" name="referrer" value={stateChecker} />

                    <div className="space-y-3">
                        {applications.map((application) => {
                            const appName = (application.client.name && advancedMsg(application.client.name)) || application.client.clientId;
                            const canRevoke =
                                (application.client.consentRequired && application.clientScopesGranted.length > 0) ||
                                application.additionalGrants.length > 0;

                            return (
                                <div
                                    key={application.client.clientId}
                                    className="rounded-xl border border-border p-4 hover:bg-accent/30 transition-colors"
                                >
                                    <div className="flex items-start justify-between gap-4">
                                        <div className="flex-1 space-y-2 min-w-0">
                                            <div className="flex items-center gap-2">
                                                <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center text-xs font-bold text-secondary-foreground uppercase shrink-0">
                                                    {appName.charAt(0)}
                                                </div>
                                                <div>
                                                    {application.effectiveUrl ? (
                                                        <a
                                                            href={application.effectiveUrl}
                                                            className="text-sm font-medium hover:underline flex items-center gap-1"
                                                        >
                                                            {appName}
                                                            <FiExternalLink className="h-3 w-3" />
                                                        </a>
                                                    ) : (
                                                        <p className="text-sm font-medium">{appName}</p>
                                                    )}
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                                                {!isArrayWithEmptyObject(application.realmRolesAvailable) && application.realmRolesAvailable.length > 0 && (
                                                    <div>
                                                        <p className="text-muted-foreground mb-1">{msg("availableRoles")}</p>
                                                        <div className="flex flex-wrap gap-1">
                                                            {application.realmRolesAvailable.map((role, i) => (
                                                                <span key={i} className="bg-secondary text-secondary-foreground px-2 py-0.5 rounded-full">
                                                                    {role.description ? advancedMsg(role.description) : advancedMsg(role.name)}
                                                                </span>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}

                                                {application.client.consentRequired && application.clientScopesGranted.length > 0 && (
                                                    <div>
                                                        <p className="text-muted-foreground mb-1">{msg("grantedPermissions")}</p>
                                                        <div className="flex flex-wrap gap-1">
                                                            {application.clientScopesGranted.map((scope, i) => (
                                                                <span key={i} className="bg-green-100 dark:bg-green-950/40 text-green-700 dark:text-green-400 px-2 py-0.5 rounded-full">
                                                                    {advancedMsg(scope)}
                                                                </span>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}

                                                {!application.client.consentRequired && (
                                                    <div>
                                                        <p className="text-muted-foreground mb-1">{msg("grantedPermissions")}</p>
                                                        <span className="bg-blue-100 dark:bg-blue-950/40 text-blue-700 dark:text-blue-400 px-2 py-0.5 rounded-full">
                                                            {msg("fullAccess")}
                                                        </span>
                                                    </div>
                                                )}

                                                {application.additionalGrants.length > 0 && (
                                                    <div>
                                                        <p className="text-muted-foreground mb-1">{msg("additionalGrants")}</p>
                                                        <div className="flex flex-wrap gap-1">
                                                            {application.additionalGrants.map((grant, i) => (
                                                                <span key={i} className="bg-yellow-100 dark:bg-yellow-950/40 text-yellow-700 dark:text-yellow-400 px-2 py-0.5 rounded-full">
                                                                    {advancedMsg(grant)}
                                                                </span>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        {canRevoke && (
                                            <Button
                                                type="submit"
                                                variant="outline"
                                                size="sm"
                                                className="text-destructive border-destructive/30 hover:bg-destructive/10 shrink-0"
                                                name="clientId"
                                                value={application.client.id}
                                            >
                                                {msg("revoke")}
                                            </Button>
                                        )}
                                    </div>
                                </div>
                            );
                        })}

                        {applications.length === 0 && (
                            <div className="text-center py-10 text-muted-foreground text-sm">
                                {msg("applications")}
                            </div>
                        )}
                    </div>
                </form>
            </div>
        </Template>
    );
}
