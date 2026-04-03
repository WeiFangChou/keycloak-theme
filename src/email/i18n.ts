import type { GetMessages } from "keycloakify-emails";

export const getMessages: GetMessages = (props) => {
    if (props.locale === "zh-TW") {
        return {
            "requiredAction.CONFIGURE_TOTP": "設定兩步驟驗證",
            "requiredAction.TERMS_AND_CONDITIONS": "服務條款",
            "requiredAction.UPDATE_PASSWORD": "更新密碼",
            "requiredAction.UPDATE_PROFILE": "更新個人資料",
            "requiredAction.VERIFY_EMAIL": "驗證信箱",
            "linkExpirationFormatter.timePeriodUnit.minutes": "{0,choice,0#分鐘|1#分鐘|1<分鐘}"
        };
    } else {
        return {} as Record<string, string>;
    }
};
