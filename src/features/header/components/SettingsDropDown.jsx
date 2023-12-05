import React from "react";
import { Menu, MenuItem, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import { t } from "i18next";
import { useSelector } from "react-redux";

const SettingsDropDown = ({ control, setcontrol }) => {
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const {
    organization,
    business_unit,
    users,
    taxes,
    payment_terms,
    reminder_profile,
  } = roleHasPermissionList;

  return (
    <Menu
      sx={{ mt: "2.5rem" }}
      id="menu-appbar"
      anchorEl={control}
      anchorOrigin={{
        vertical: "top",
        horizontal: "right",
      }}
      keepMounted
      // transformOrigin={{
      //   vertical: "top",
      //   horizontal: "right",
      // }}
      open={Boolean(control)}
      onClose={() => setcontrol(null)}
    >
      {organization?.view && (
        <MenuItem
          component={Link}
          to="/company"
          onClick={() => setcontrol(null)}
        >
          <Typography textAlign="center">{t("org")}</Typography>
        </MenuItem>
      )}
      {business_unit?.view && (
        <MenuItem
          component={Link}
          to="/business-unit"
          onClick={() => setcontrol(null)}
        >
          <Typography textAlign="center">{t("business_units")}</Typography>
        </MenuItem>
      )}
      {users?.view && (
        <MenuItem component={Link} to="/users" onClick={() => setcontrol(null)}>
          <Typography textAlign="center">{t("users")}</Typography>
        </MenuItem>
      )}
      {taxes?.view && (
        <MenuItem component={Link} to="/tax" onClick={() => setcontrol(null)}>
          <Typography textAlign="center">{t("taxes")}</Typography>
        </MenuItem>
      )}
      {payment_terms?.view && (
        <MenuItem
          component={Link}
          to="payment-terms"
          onClick={() => setcontrol(null)}
        >
          <Typography textAlign="center">{t("payment_terms")}</Typography>
        </MenuItem>
      )}
      {reminder_profile?.view && (
        <MenuItem
          component={Link}
          to="reminder-profile"
          onClick={() => setcontrol(null)}
        >
          <Typography textAlign="center">{t("reminder_profile")}</Typography>
        </MenuItem>
      )}
    </Menu>
  );
};

export default SettingsDropDown;
