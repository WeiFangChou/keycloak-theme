import type { PageProps } from "keycloakify/account/pages/PageProps";
import type { KcContext } from "../KcContext";
import type { I18n } from "../i18n";
import { FiActivity } from "react-icons/fi";

export default function Log(props: PageProps<Extract<KcContext, { pageId: "log.ftl" }>, I18n>) {
    const { kcContext, i18n, doUseDefaultCss, classes, Template } = props;
    const { log } = kcContext;
    const { msg } = i18n;

    return (
        <Template {...{ kcContext, i18n, doUseDefaultCss, classes }} active="log">
            <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-border p-6">
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <FiActivity className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                        <h1 className="text-lg font-semibold">{msg("accountLogHtmlTitle")}</h1>
                        <p className="text-sm text-muted-foreground">{log.events.length} {msg("log")}</p>
                    </div>
                </div>

                {/* Desktop table */}
                <div className="hidden md:block overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-border">
                                <th className="text-left py-2.5 px-3 text-xs font-medium text-muted-foreground">{msg("date")}</th>
                                <th className="text-left py-2.5 px-3 text-xs font-medium text-muted-foreground">{msg("event")}</th>
                                <th className="text-left py-2.5 px-3 text-xs font-medium text-muted-foreground">{msg("ip")}</th>
                                <th className="text-left py-2.5 px-3 text-xs font-medium text-muted-foreground">{msg("client")}</th>
                                <th className="text-left py-2.5 px-3 text-xs font-medium text-muted-foreground">{msg("details")}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {log.events.map((event, index) => (
                                <tr key={index} className="border-b border-border last:border-0 hover:bg-accent/30 transition-colors">
                                    <td className="py-3 px-3 text-muted-foreground whitespace-nowrap">
                                        {event.date ? new Date(event.date).toLocaleString() : ""}
                                    </td>
                                    <td className="py-3 px-3">
                                        <span className="bg-secondary text-secondary-foreground text-xs px-2 py-0.5 rounded-full font-medium">
                                            {event.event}
                                        </span>
                                    </td>
                                    <td className="py-3 px-3 font-mono text-muted-foreground">{event.ipAddress}</td>
                                    <td className="py-3 px-3 text-muted-foreground">{event.client || "—"}</td>
                                    <td className="py-3 px-3 text-muted-foreground text-xs">
                                        {event.details.map((d, i) => (
                                            <span key={i}>
                                                <span className="font-medium">{d.key}</span>={d.value}
                                                {i < event.details.length - 1 && ", "}
                                            </span>
                                        ))}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Mobile cards */}
                <div className="md:hidden space-y-3">
                    {log.events.map((event, index) => (
                        <div key={index} className="rounded-xl border border-border p-3 space-y-2">
                            <div className="flex items-center justify-between">
                                <span className="bg-secondary text-secondary-foreground text-xs px-2 py-0.5 rounded-full font-medium">
                                    {event.event}
                                </span>
                                <span className="text-xs text-muted-foreground">
                                    {event.date ? new Date(event.date).toLocaleString() : ""}
                                </span>
                            </div>
                            <div className="grid grid-cols-2 gap-2 text-xs">
                                <div>
                                    <p className="text-muted-foreground">{msg("ip")}</p>
                                    <p className="font-mono">{event.ipAddress}</p>
                                </div>
                                <div>
                                    <p className="text-muted-foreground">{msg("client")}</p>
                                    <p>{event.client || "—"}</p>
                                </div>
                            </div>
                            {event.details.length > 0 && (
                                <div className="text-xs text-muted-foreground">
                                    {event.details.map((d, i) => (
                                        <span key={i}>
                                            <span className="font-medium">{d.key}</span>={d.value}
                                            {i < event.details.length - 1 && ", "}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {log.events.length === 0 && (
                    <div className="text-center py-10 text-muted-foreground text-sm">
                        {msg("log")}
                    </div>
                )}
            </div>
        </Template>
    );
}
