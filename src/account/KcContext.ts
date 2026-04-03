import type { ExtendKcContext } from "keycloakify/account";

export type KcContextExtension = {
    // Add custom properties here if needed
};

export type KcContextExtensionPerPage = {};

export type KcContext = ExtendKcContext<KcContextExtension, KcContextExtensionPerPage>;
