import React from "react";
import { useTranslation } from "react-i18next";

export default function LanguageSelector() {
  const { i18n } = useTranslation();
  return (
    <select
      value={i18n.language}
      onChange={(e) => i18n.changeLanguage(e.target.value)}
    >
      <option value="en">English</option>
      <option value="pt">Português</option>
      <option value="es">Español</option>
      <option value="zh">中文 (Chinese)</option>
      <option value="ko">한국어 (Korean)</option>

      <!-- NEW ONES BELOW -->
      <option value="ar">العربية (Arabic)</option>
      <option value="fr">Français (French)</option>
      <option value="hi">हिन्दी (Hindi)</option>
    </select>
  );