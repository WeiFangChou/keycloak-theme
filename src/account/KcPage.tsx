import { lazy, Suspense } from "react";
import type { KcContext } from "./KcContext";
import { useI18n } from "./i18n";
import Template from "./Template";
import "../login/index.css";

const Account = lazy(() => import("./pages/Account"));
const Password = lazy(() => import("./pages/Password"));
const Sessions = lazy(() => import("./pages/Sessions"));
const Totp = lazy(() => import("./pages/Totp"));
const Applications = lazy(() => import("./pages/Applications"));
const Log = lazy(() => import("./pages/Log"));
const FederatedIdentity = lazy(() => import("./pages/FederatedIdentity"));

export default function KcPage(props: { kcContext: KcContext }) {
    const { kcContext } = props;
    const { i18n } = useI18n({ kcContext });

    const pageProps = {
        Template,
        i18n,
        doUseDefaultCss: false,
        classes: undefined,
    };

    return (
        <Suspense>
            {(() => {
                switch (kcContext.pageId) {
                    case "account.ftl":
                        return <Account kcContext={kcContext} {...pageProps} />;
                    case "password.ftl":
                        return <Password kcContext={kcContext} {...pageProps} />;
                    case "sessions.ftl":
                        return <Sessions kcContext={kcContext} {...pageProps} />;
                    case "totp.ftl":
                        return <Totp kcContext={kcContext} {...pageProps} />;
                    case "applications.ftl":
                        return <Applications kcContext={kcContext} {...pageProps} />;
                    case "log.ftl":
                        return <Log kcContext={kcContext} {...pageProps} />;
                    case "federatedIdentity.ftl":
                        return <FederatedIdentity kcContext={kcContext} {...pageProps} />;
                }
            })()}
        </Suspense>
    );
}
