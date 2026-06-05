import React from "react";
import { useTranslation } from "react-i18next";
import { Dropdown } from "../ui/Dropdown";
import { SettingContainer } from "../ui/SettingContainer";
import { useSettings } from "../../hooks/useSettings";
import { useOsType } from "../../hooks/useOsType";
import type { TrayIconVariantSetting } from "@/bindings";

interface TrayIconVariantProps {
  descriptionMode?: "inline" | "tooltip";
  grouped?: boolean;
}

export const TrayIconVariant: React.FC<TrayIconVariantProps> = React.memo(
  ({ descriptionMode = "tooltip", grouped = false }) => {
    const { t } = useTranslation();
    const { getSetting, updateSetting, isUpdating } = useSettings();
    const osType = useOsType();

    if (osType !== "windows") {
      return null;
    }

    const options = [
      {
        value: "auto",
        label: t("settings.advanced.trayIconVariant.options.auto"),
      },
      {
        value: "light",
        label: t("settings.advanced.trayIconVariant.options.light"),
      },
      {
        value: "dark",
        label: t("settings.advanced.trayIconVariant.options.dark"),
      },
    ];

    const selectedVariant = (getSetting("tray_icon_variant") ||
      "auto") as TrayIconVariantSetting;

    return (
      <SettingContainer
        title={t("settings.advanced.trayIconVariant.title")}
        description={t("settings.advanced.trayIconVariant.description")}
        descriptionMode={descriptionMode}
        grouped={grouped}
        tooltipPosition="bottom"
      >
        <Dropdown
          options={options}
          selectedValue={selectedVariant}
          onSelect={(value) =>
            updateSetting("tray_icon_variant", value as TrayIconVariantSetting)
          }
          disabled={isUpdating("tray_icon_variant")}
        />
      </SettingContainer>
    );
  },
);
