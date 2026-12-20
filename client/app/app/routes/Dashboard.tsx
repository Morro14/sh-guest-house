import { useTranslation } from "react-i18next";

export default function Dashboard() {
  const { t } = useTranslation();
  return (
    <div className="index-container-1">
      <h2>{t("dashboard-title")}</h2>
    </div>
  );
}
