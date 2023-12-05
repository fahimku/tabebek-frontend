import { useState } from "react";
import i18next from "i18next";
import i18n from "../../../i18n/i18n";
// @mui
import { alpha } from "@mui/material/styles";
import { Box, MenuItem, Stack, IconButton, Popover } from "@mui/material";
import { useEffect } from "react";

// ----------------------------------------------------------------------

const LANGS = [
  {
    value: "en",
    label: "ENGLISH",
    icon: "/assets/ic_flag_en.svg",
  },
  {
    value: "ar",
    label: "ARABIC",
    icon: "/assets/ic_flag_sar.svg",
  },
];

// ----------------------------------------------------------------------

export default function LanguagePopover() {
  const [open, setOpen] = useState(null);
  const [optionValue, setOptionValue] = useState(LANGS[0]);

  useEffect(() => {
    document.body.dir = i18n.dir();
    setOptionValue(i18n.dir() === "rtl" ? LANGS[1] : LANGS[0]);
  }, [i18n.dir()]);

  const handleOpen = (event) => {
    setOpen(event.currentTarget);
  };

  const handleClose = (selected) => {
    setOpen(null);
    setOptionValue(selected);
    i18next.changeLanguage(selected?.value);
  };

  return (
    <>
      <IconButton
        onClick={handleOpen}
        sx={{
          padding: 0,
          width: 40,
          height: 40,
          ...(open && {
            bgcolor: (theme) =>
              alpha(
                theme.palette.primary.main,
                theme.palette.action.focusOpacity
              ),
          }),
        }}
      >
        <img
          src={i18n.dir() === "rtl" ? LANGS[1]?.icon : LANGS[0]?.icon}
          alt={optionValue?.label}
        />
      </IconButton>

      <Popover
        open={Boolean(open)}
        anchorEl={open}
        onClose={handleClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
        PaperProps={{
          sx: {
            p: 1,
            mt: 1.5,
            ml: 0.75,
            width: 180,
            "& .MuiMenuItem-root": {
              px: 1,
              typography: "body2",
              borderRadius: 0.75,
            },
          },
        }}
      >
        <Stack spacing={0.75}>
          {LANGS.map((option) => (
            <MenuItem
              key={option.value}
              selected={option?.value === optionValue?.value}
              onClick={() => handleClose(option)}
            >
              <Box
                component="img"
                alt={option.label}
                src={option.icon}
                sx={{ width: 28, mr: 2 }}
              />

              {option.label}
            </MenuItem>
          ))}
        </Stack>
      </Popover>
    </>
  );
}
