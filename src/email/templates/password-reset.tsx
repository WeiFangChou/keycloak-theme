// @ts-ignore: esbuild requires React for compilation even if tsc flags it as unused
import React from "react";
import type { GetSubject, GetTemplate, GetTemplateProps } from "keycloakify-emails";
import { createVariablesHelper } from "keycloakify-emails/variables";
import { render, Text } from "jsx-email";
import { EmailLayout } from "../components/EmailLayout";
import { EmailButton, EmailText, EmailHeading } from "../components/EmailButton";

interface TemplateProps extends Omit<GetTemplateProps, "plainText"> {}

export const templateName = "Password Reset";
const { exp } = createVariablesHelper("password-reset.ftl");

export const Template = ({ locale }: TemplateProps) => (
    <EmailLayout previewText={`Reset your password for ${exp("realmName")}`} locale={locale} realmName={exp("realmName") as any}>
        <Text style={EmailHeading}>
            Reset Your Password
        </Text>
        <Text style={EmailText}>
            Someone just requested to change your {exp("realmName")} credentials.
            If this was you, click the button below to reset them.
        </Text>
        <EmailButton href={exp("link") as any}>
            Reset Password
        </EmailButton>
        <Text style={EmailText}>
            This link will expire within {exp("linkExpirationFormatter(linkExpiration)")}.
        </Text>
        <Text style={EmailText}>
            If you don't want to reset your credentials, just ignore this message and nothing will be changed.
        </Text>
    </EmailLayout>
);

export const getTemplate: GetTemplate = async (props) => {
    return await render(<Template {...props} />, { plainText: props.plainText });
};

export const getSubject: GetSubject = async ({ locale }) => {
    return locale === "zh-TW"
        ? "重設您的密碼"
        : "Reset your password";
};
