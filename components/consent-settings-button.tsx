"use client";

import { openConsentSettings } from "./analytics";

export function ConsentSettingsButton() {
  if (!process.env.NEXT_PUBLIC_GA_ID) return null;
  return (
    <button type="button" onClick={openConsentSettings} className="hover:text-paper">
      Cookie settings
    </button>
  );
}
