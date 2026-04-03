// @ts-ignore: esbuild requires React for compilation even if tsc flags it as unused
import React from "react";
import { Body, Container, Head, Html, Preview, Section, Text } from "jsx-email";

export interface EmailLayoutProps {
    previewText: string;
    children: React.ReactNode;
    locale: string;
    realmName?: string;
}

const main = {
    backgroundColor: "#f9fafb", // Tailwind gray-50
    fontFamily:
        '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Oxygen-Sans,Ubuntu,Cantarell,"Helvetica Neue",sans-serif',
};

const container = {
    margin: "0 auto",
    padding: "40px 0 64px",
    width: "560px",
    maxWidth: "100%",
};

const card = {
    backgroundColor: "#ffffff",
    border: "1px solid #e5e7eb", // Tailwind gray-200 (border-border)
    borderRadius: "8px",
    overflow: "hidden",
    boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
};

const header = {
    padding: "32px 32px 0",
};

const content = {
    padding: "32px",
};

const footer = {
    padding: "0 32px 32px",
};

const companyName = {
    fontSize: "20px",
    lineHeight: "28px",
    fontWeight: "600",
    color: "#111827", // Tailwind gray-900 (foreground)
    margin: "0",
};

const footerText = {
    fontSize: "12px",
    lineHeight: "16px",
    color: "#6b7280", // Tailwind gray-500 (muted-foreground)
    margin: "0",
    marginTop: "16px",
};

export const EmailLayout = ({
    previewText,
    children,
    locale,
    realmName = "BookCourt",
}: EmailLayoutProps) => {
    return (
        <Html lang={locale}>
            <Head />
            <Preview>{previewText}</Preview>
            <Body style={main}>
                <Container style={container}>
                    <Section style={card}>
                        <Section style={header}>
                           <Text style={companyName}>{realmName}</Text>
                        </Section>
                        <Section style={content}>
                            {children}
                        </Section>
                        <Section style={footer}>
                            <Text style={footerText}>
                                {locale === "zh-TW"
                                    ? "如果您沒有請求此郵件，請忽略它。"
                                    : "If you did not request this email, you can safely ignore it."}
                            </Text>
                            <Text style={footerText}>
                                © {new Date().getFullYear()} {realmName}.{" "}
                                {locale === "zh-TW" ? "版權所有。" : "All rights reserved."}
                            </Text>
                        </Section>
                    </Section>
                </Container>
            </Body>
        </Html>
    );
};
