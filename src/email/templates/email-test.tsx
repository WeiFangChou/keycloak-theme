// emails/templates/email-test.tsx
import { GetSubject, GetTemplate } from "keycloakify-emails";

export const getTemplate: GetTemplate = async (props) => {
    return "<p>This is a test message</p>";
};

export const getSubject: GetSubject = async (props) => {
    return "[KEYCLOAK] - SMTP test message";
};