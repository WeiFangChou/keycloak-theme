import { useEffect, useState } from "react";
import { useSetClassName } from "keycloakify/tools/useSetClassName";
import { kcSanitize } from "keycloakify/lib/kcSanitize";
import type { TemplateProps } from "keycloakify/account/TemplateProps";
import { useInitialize } from "keycloakify/account/Template.useInitialize";
import type { I18n } from "./i18n";
import type { KcContext } from "./KcContext";
import { ThemeProvider } from "@/components/theme-provider";
import { ModeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { clsx } from "keycloakify/tools/clsx";
import {
    FiUser,
    FiLock,
    FiSmartphone,
    FiLink,
    FiMonitor,
    FiGrid,
    FiActivity,
    FiLogOut,
    FiChevronRight,
    FiMenu,
    FiX,
    FiHome,
} from "react-icons/fi";

const APP_NAME = "BookCourt";

type NavItem = {
    id: string;
    labelKey: string;
    url: string;
    icon: React.ReactNode;
    condition?: boolean;
};

export default function Template(props: TemplateProps<KcContext, I18n>) {
    const { kcContext, i18n, doUseDefaultCss, active, classes, children } = props;
    const { url, features, realm, message, referrer } = kcContext;
    const { msg, msgStr, currentLanguage, enabledLanguages } = i18n;
    const [sidebarOpen, setSidebarOpen] = useState(false);

    useEffect(() => {
        document.title = msgStr("accountManagementTitle");
    }, []);

    useSetClassName({
        qualifiedName: "html",
        className: "",
    });

    useSetClassName({
        qualifiedName: "body",
        className: "",
    });

    const { isReadyToRender } = useInitialize({ kcContext, doUseDefaultCss });

    if (!isReadyToRender) {
        return null;
    }

    const navItems: NavItem[] = [
        {
            id: "account",
            labelKey: "account",
            url: url.accountUrl,
            icon: <FiUser className="h-4 w-4" />,
        },
        {
            id: "password",
            labelKey: "password",
            url: url.passwordUrl,
            icon: <FiLock className="h-4 w-4" />,
            condition: features.passwordUpdateSupported,
        },
        {
            id: "totp",
            labelKey: "authenticator",
            url: url.totpUrl,
            icon: <FiSmartphone className="h-4 w-4" />,
        },
        {
            id: "social",
            labelKey: "federatedIdentity",
            url: url.socialUrl,
            icon: <FiLink className="h-4 w-4" />,
            condition: features.identityFederation,
        },
        {
            id: "sessions",
            labelKey: "sessions",
            url: url.sessionsUrl,
            icon: <FiMonitor className="h-4 w-4" />,
        },
        {
            id: "applications",
            labelKey: "applications",
            url: url.applicationsUrl,
            icon: <FiGrid className="h-4 w-4" />,
        },
        {
            id: "log",
            labelKey: "log",
            url: url.logUrl,
            icon: <FiActivity className="h-4 w-4" />,
            condition: features.log,
        },
    ];

    const visibleNavItems = navItems.filter((item) => item.condition !== false);

    const Sidebar = () => (
        <nav className="flex flex-col gap-1">
            {visibleNavItems.map((item) => (
                <a
                    key={item.id}
                    href={item.url}
                    className={clsx(
                        "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors",
                        active === item.id
                            ? "bg-primary text-primary-foreground"
                            : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                    )}
                >
                    {item.icon}
                    <span>{msg(item.labelKey as Parameters<typeof msg>[0])}</span>
                    {active === item.id && <FiChevronRight className="h-3 w-3 ml-auto" />}
                </a>
            ))}
            <hr className="my-2 border-border" />
            <a
                href={url.getLogoutUrl()}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-destructive hover:bg-destructive/10 transition-colors"
            >
                <FiLogOut className="h-4 w-4" />
                <span>{msg("doSignOut")}</span>
            </a>
        </nav>
    );

    return (
        <ThemeProvider defaultTheme="system" storageKey="isDarkMode">
            <div className="min-h-dvh bg-gray-100 dark:bg-slate-950">
                {/* Top Header */}
                <header className="sticky top-0 z-40 border-b border-border bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md">
                    <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            {/* Mobile menu button */}
                            <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                className="lg:hidden"
                                onClick={() => setSidebarOpen(!sidebarOpen)}
                            >
                                {sidebarOpen ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
                            </Button>
                            {/* Logo */}
                            <a href={url.accountUrl} className="flex items-center gap-2">
                                <div className="rounded-full aspect-square w-8 h-8 bg-primary flex items-center justify-center">
                                    <img
                                        src={`${import.meta.env.BASE_URL}logo.svg`}
                                        width={18}
                                        height={18}
                                        alt="Logo"
                                    />
                                </div>
                                <span className="font-semibold text-sm hidden sm:block">{APP_NAME}</span>
                            </a>
                        </div>

                        <div className="flex items-center gap-2">
                            {referrer?.url && (
                                <Button variant="ghost" size="sm" asChild>
                                    <a href={referrer.url}>
                                        <FiHome className="h-4 w-4 mr-1.5" />
                                        <span className="hidden sm:inline">{msg("backTo", referrer.name)}</span>
                                    </a>
                                </Button>
                            )}
                            {enabledLanguages.length > 1 && (
                                <select
                                    className="text-sm bg-transparent border border-border rounded-lg px-2 py-1 cursor-pointer"
                                    value={currentLanguage.languageTag}
                                    onChange={(e) => {
                                        const lang = enabledLanguages.find(
                                            (l) => l.languageTag === e.target.value
                                        );
                                        if (lang) window.location.href = lang.href;
                                    }}
                                >
                                    {enabledLanguages.map(({ languageTag, label }) => (
                                        <option key={languageTag} value={languageTag}>
                                            {label}
                                        </option>
                                    ))}
                                </select>
                            )}
                            <ModeToggle />
                        </div>
                    </div>
                </header>

                <div className="max-w-7xl mx-auto px-4 py-6">
                    <div className="flex gap-6">
                        {/* Desktop Sidebar */}
                        <aside className="hidden lg:block w-56 shrink-0">
                            <div className="sticky top-20 bg-white dark:bg-zinc-900 rounded-2xl p-3 shadow-sm border border-border">
                                <Sidebar />
                            </div>
                        </aside>

                        {/* Mobile Sidebar Overlay */}
                        {sidebarOpen && (
                            <div className="lg:hidden fixed inset-0 z-50 flex">
                                <div
                                    className="fixed inset-0 bg-black/50"
                                    onClick={() => setSidebarOpen(false)}
                                />
                                <div className="relative w-64 bg-white dark:bg-zinc-900 h-full p-4 shadow-xl overflow-y-auto">
                                    <div className="flex items-center gap-2 mb-4 pb-4 border-b border-border">
                                        <div className="rounded-full w-8 h-8 bg-primary flex items-center justify-center">
                                            <img
                                                src={`${import.meta.env.BASE_URL}logo.svg`}
                                                width={18}
                                                height={18}
                                                alt="Logo"
                                            />
                                        </div>
                                        <span className="font-semibold">{APP_NAME}</span>
                                    </div>
                                    <Sidebar />
                                </div>
                            </div>
                        )}

                        {/* Main Content */}
                        <main className="flex-1 min-w-0">
                            {message !== undefined && (
                                <div
                                    className={clsx(
                                        "mb-4 px-4 py-3 rounded-xl text-sm flex items-center gap-2",
                                        message.type === "success" && "bg-green-50 dark:bg-green-950/30 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-900",
                                        message.type === "error" && "bg-red-50 dark:bg-red-950/30 text-red-700 dark:text-red-400 border border-red-200 dark:border-red-900",
                                        message.type === "warning" && "bg-yellow-50 dark:bg-yellow-950/30 text-yellow-700 dark:text-yellow-400 border border-yellow-200 dark:border-yellow-900",
                                        message.type === "info" && "bg-blue-50 dark:bg-blue-950/30 text-blue-700 dark:text-blue-400 border border-blue-200 dark:border-blue-900"
                                    )}
                                >
                                    <span
                                        dangerouslySetInnerHTML={{
                                            __html: kcSanitize(message.summary),
                                        }}
                                    />
                                </div>
                            )}
                            {children}
                        </main>
                    </div>
                </div>
            </div>
        </ThemeProvider>
    );
}
