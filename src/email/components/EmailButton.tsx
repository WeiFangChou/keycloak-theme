// @ts-ignore: esbuild requires React for compilation even if tsc flags it as unused
import React from "react";
import { Button } from "jsx-email";

export interface EmailButtonProps {
    href: string;
    children: React.ReactNode;
}

const buttonStyle = {
    backgroundColor: "#111827", // Tailwind gray-900 (primary)
    color: "#ffffff", // primary-foreground
    borderRadius: "6px",
    fontSize: "14px",
    fontWeight: "500",
    lineHeight: "20px",
    padding: "12px 24px",
    textDecoration: "none",
    textAlign: "center" as const,
    display: "inline-block",
    marginTop: "24px",
    marginBottom: "24px",
};

export const EmailButton = ({ href, children }: EmailButtonProps) => {
    return (
        <Button href={href} style={buttonStyle} width={200} height={44}>
            {children}
        </Button>
    );
};

export const EmailText = {
    color: "#374151", // Tailwind gray-700
    fontSize: "15px",
    lineHeight: "24px",
    margin: "0 0 16px",
};

export const EmailHeading = {
    color: "#111827", // Tailwind gray-900
    fontSize: "24px",
    fontWeight: "600",
    lineHeight: "32px",
    margin: "0 0 24px",
};
