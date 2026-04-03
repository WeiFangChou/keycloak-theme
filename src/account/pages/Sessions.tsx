import type { PageProps } from "keycloakify/account/pages/PageProps";
import type { KcContext } from "../KcContext";
import type { I18n } from "../i18n";
import { Button } from "@/components/ui/button";
import { FiMonitor, FiAlertTriangle } from "react-icons/fi";

export default function Sessions(props: PageProps<Extract<KcContext, { pageId: "sessions.ftl" }>, I18n>) {
    const { kcContext, i18n, doUseDefaultCss, classes, Template } = props;
    const { url, stateChecker, sessions } = kcContext;
    const { msg } = i18n;

    return (
        <Template {...{ kcContext, i18n, doUseDefaultCss, classes }} active="sessions">
            <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-border p-6">
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-border">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                            <FiMonitor className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                            <h1 className="text-lg font-semibold">{msg("sessionsHtmlTitle")}</h1>
                            <p className="text-sm text-muted-foreground">
                                {sessions.sessions.length} {msg("sessions")}
                            </p>
                        </div>
                    </div>
                    <form action={url.sessionsUrl} method="post">
                        <input type="hidden" id="stateChecker" name="stateChecker" value={stateChecker} />
                        <Button type="submit" variant="destructive" size="sm" className="gap-2">
                            <FiAlertTriangle className="h-4 w-4" />
                            {msg("doLogOutAllSessions")}
                        </Button>
                    </form>
                </div>

                <div className="space-y-3">
                    {sessions.sessions.map((session, index) => (
                        <div
                            key={index}
                            className="rounded-xl border border-border p-4 hover:bg-accent/50 transition-colors"
                        >
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
                                <div>
                                    <p className="text-xs text-muted-foreground mb-0.5">{msg("ip")}</p>
                                    <p className="font-medium font-mono">{session.ipAddress}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground mb-0.5">{msg("started")}</p>
                                    <p className="font-medium">{session.started}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground mb-0.5">{msg("lastAccess")}</p>
                                    <p className="font-medium">{session.lastAccess}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground mb-0.5">{msg("expires")}</p>
                                    <p className="font-medium">{session.expires}</p>
                                </div>
                            </div>
                            {session.clients.length > 0 && (
                                <div className="mt-3 pt-3 border-t border-border">
                                    <p className="text-xs text-muted-foreground mb-1.5">{msg("clients")}</p>
                                    <div className="flex flex-wrap gap-1.5">
                                        {session.clients.map((client, clientIndex) => (
                                            <span
                                                key={clientIndex}
                                                className="text-xs bg-secondary text-secondary-foreground px-2 py-0.5 rounded-full"
                                            >
                                                {client}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                    {sessions.sessions.length === 0 && (
                        <div className="text-center py-10 text-muted-foreground text-sm">
                            {msg("sessions")}
                        </div>
                    )}
                </div>
            </div>
        </Template>
    );
}
