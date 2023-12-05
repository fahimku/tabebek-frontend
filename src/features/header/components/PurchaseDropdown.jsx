import React from "react";
import { Menu, MenuItem, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import { t } from "i18next";
import { useSelector } from "react-redux";

const PurchaseDropdown = ({ control, setcontrol }) => {
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { organization, business_unit, users, taxes } = roleHasPermissionList;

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
      open={Boolean(control)}
      onClose={() => setcontrol(null)}
    >
      {organization?.view && (
        <MenuItem
          component={Link}
          to="/vendors"
          onClick={() => setcontrol(null)}
        >
          <Typography textAlign="center">{t("vendors")}</Typography>
        </MenuItem>
      )}
      {business_unit?.view && (
        <MenuItem
          component={Link}
          to="/purchase-orders/0"
          onClick={() => setcontrol(null)}
        >
          <Typography textAlign="center">{t("purchase orders")}</Typography>
        </MenuItem>
      )}
      {users?.view && (
        <MenuItem
          component={Link}
          to="/purchase-bills"
          onClick={() => setcontrol(null)}
        >
          <Typography textAlign="center">{t("bills")}</Typography>
        </MenuItem>
      )}
      {taxes?.view && (
        <MenuItem
          component={Link}
          to="/vendor-payment"
          onClick={() => setcontrol(null)}
        >
          <Typography textAlign="center">{t("vendor payments")}</Typography>
        </MenuItem>
      )}
    </Menu>
  );
};

export default PurchaseDropdown;
