import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
    en: { translation: { welcome: "Welcome to Magic World", videoCall: "Video Call", voiceCall: "Voice Call", record: "Record & Send Voice Note", chat: "Chat / Messages", marketplace: "Marketplace / Store Items", profile: "Profile" } },
    pt: { translation: { welcome: "Bem-vindo ao Magic World", videoCall: "Chamada de Vídeo", voiceCall: "Chamada de Voz", record: "Gravar e Enviar Nota de Voz", chat: "Chat / Mensagens", marketplace: "Mercado / Itens", profile: "Perfil" } }
    // Add es, zh, ko similarly
};

i18n.use(initReactI18next).init({
    resources,
    lng: "en",
    fallbackLng: "en",
    interpolation: { escapeValue: false }
});

export default i18n;