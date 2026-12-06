import { t } from "@/i18n";

import packageJson from "../../package.json";

const currentYear = new Date().getFullYear();

export const APP_CONFIG = {
  name: "云途Agent",
  version: packageJson.version,
  copyright: `© ${currentYear}, 云途Agent.`,
  meta: {
    title: t("ARTEX — Autonomous Penetration Testing Console"),
    description: t("Console for the LLM-driven autonomous penetration testing system"),
  },
};
