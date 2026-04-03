// @ts-ignore: esbuild requires React for compilation even if tsc flags it as unused
import React from "react";
import type { GetSubject, GetTemplate, GetTemplateProps } from "keycloakify-emails";
import { createVariablesHelper } from "keycloakify-emails/variables";
import { render, Text } from "jsx-email";
import { EmailLayout } from "../components/EmailLayout";
import { EmailButton, EmailText, EmailHeading } from "../components/EmailButton";

interface TemplateProps extends Omit<GetTemplateProps, "plainText"> {}

export const templateName = "Email Verification";
const { exp } = createVariablesHelper("email-verification.ftl");

export const Template = ({ locale }: TemplateProps) => (
    <EmailLayout previewText={`Verification link from ${exp("realmName")}`} locale={locale} realmName={exp("realmName") as any}>
        <Text style={EmailHeading}>
            Verify your email address
        </Text>
        <Text style={EmailText}>
            Someone has created a {exp("realmName")} account with this email address.
            If this was you, click the button below to verify your email address.
        </Text>
        <EmailButton href={exp("link") as any}>
            Verify Email Address
        </EmailButton>
        <Text style={EmailText}>
            This link will expire within {exp("linkExpirationFormatter(linkExpiration)")}.
        </Text>
        <Text style={EmailText}>
            If you didn't create this account, just ignore this message.
        </Text>
    </EmailLayout>
);

export const getTemplate: GetTemplate = async (props) => {
    return await render(<Template {...props} />, { plainText: props.plainText });
};

export const getSubject: GetSubject = async ({ locale }) => {
    return locale === "zh-TW"
        ? "驗證您的電子郵件信箱"
        : "Verify your email address";
};
