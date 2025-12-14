import React from "react";
import { useTranslation } from "react-i18next";
import LanguageSelector from "../components/LanguageSelector";

export default function Home({ onNavigate }: { onNavigate: (r: any) => void }) {
    const { t } = useTranslation();

    return (
        <div style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}>
            <h2 style={{ marginTop: 6 }}>{t("welcome")}</h2>
            <div style={{ margin: "12px 0" }}><LanguageSelector /></div>

            <div className="grid">
                <div className="card" onClick={() => onNavigate("video")}>
                    <i>🎥</i>
                    <span>{t("videoCall")}</span>
                </div>

                <div className="card" onClick={() => onNavigate("voice")}>
                    <i>📞</i>
                    <span>{t("voiceCall")}</span>
                </div>

                <div className="card" onClick={() => onNavigate("record")}>
                    <i>🎙</i>
                    <span>{t("record")}</span>
                </div>

                <div className="card" onClick={() => onNavigate("chat")}>
                    <i>💬</i>
                    <span>{t("chat")}</span>
                </div>

                <div className="card" onClick={() => onNavigate("market")}>
                    <i>🛒</i>
                    <span>{t("marketplace")}</span>
                </div>

                <div className="card" onClick={() => onNavigate("profile")}>
                    <i>👤</i>
                    <span>{t("profile")}</span>
                </div>
            </div>
        </div>
    );
}