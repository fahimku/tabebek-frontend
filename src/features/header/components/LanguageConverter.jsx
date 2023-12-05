import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import i18next from "i18next";
import { Button } from "@mui/material";

const LanguageConverter = () => {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    document.body.dir = i18n.dir();
  }, [i18n.dir()]);

  return (
    <Button
      onClick={() => {
        i18next.changeLanguage(i18n.dir() !== "rtl" ? "ar" : "en");
      }}
      sx={{
        color: (t) => t.palette.primary.dark,
      }}
    >
      {i18n.dir() !== "ltr" ? "english" : t("arabic")}
    </Button>
  );
};

export default LanguageConverter;
