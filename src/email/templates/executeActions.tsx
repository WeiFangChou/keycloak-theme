// @ts-ignore: esbuild requires React for compilation even if tsc flags it as unused
import React from "react";
import type { GetSubject, GetTemplate, GetTemplateProps } from "keycloakify-emails";
import { createVariablesHelper } from "keycloakify-emails/variables";
import { render, Text } from "jsx-email";
import { EmailLayout } from "../components/EmailLayout";
import { EmailButton, EmailText, EmailHeading } from "../components/EmailButton";

interface TemplateProps extends Omit<GetTemplateProps, "plainText"> {}

export const templateName = "Execute Actions";
const { exp } = createVariablesHelper("executeActions.ftl");

export const Template = ({ locale }: TemplateProps) => (
    <EmailLayout previewText={`Update your account for ${exp("realmName")}`} locale={locale} realmName={exp("realmName") as any}>
        <Text style={EmailHeading}>
            Action Required
        </Text>
        <Text style={EmailText}>
            Your administrator has requested that you update your {exp("realmName")} account.
            Please click on the button below to start this process.
        </Text>
        <EmailButton href={exp("link") as any}>
            Update Account
        </EmailButton>
        <Text style={EmailText}>
            This link will expire within {exp("linkExpirationFormatter(linkExpiration)")}.
        </Text>
        <Text style={EmailText}>
            If you are unaware that your administrator has requested this, just ignore this message.
        </Text>
    </EmailLayout>
);

export const getTemplate: GetTemplate = async (props) => {
    return await render(<Template {...props} />, { plainText: props.plainText });
};

export const getSubject: GetSubject = async ({ locale }) => {
    return locale === "zh-TW"
        ? "更新您的帳戶"
        : "Update your account";
};
