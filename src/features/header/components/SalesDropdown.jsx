import React from "react";
import { Menu, MenuItem, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import { t } from "i18next";
import { useSelector } from "react-redux";

const SalesDropDown = ({ control, setcontrol }) => {
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  // console.log(roleHasPermissionList)
  const { customers, services } = roleHasPermissionList;
  
  return (
    <Menu
      id="menu-appbar"
      anchorEl={control}
      anchorOrigin={{
        vertical: "top",
        horizontal: "right",
      }}
      keepMounted
      sx={{
        "& .MuiMenu-list": {
          width: "10rem",
        },
        mt: "2.5rem",
      }}
      open={Boolean(control)}
      onClose={() => setcontrol(null)}
    >
      {customers?.view && (
        <MenuItem
          component={Link}
          to="/customers"
          onClick={() => setcontrol(null)}
        >
          <Typography textTransform="capitalize">{t("customers")}</Typography>
        </MenuItem>
      )}
      {services?.view && (
        <MenuItem
          component={Link}
          to="/services"
          onClick={() => setcontrol(null)}
        >
          <Typography textTransform="capitalize">{t("quotations")}</Typography>
        </MenuItem>
      )}
      {services?.view && (
        <MenuItem
          component={Link}
          to="/services"
          onClick={() => setcontrol(null)}
        >
          <Typography textTransform="capitalize">{t("invoices")}</Typography>
        </MenuItem>
      )}
      {services?.view && (
        <MenuItem
          component={Link}
          to="/services"
          onClick={() => setcontrol(null)}
        >
          <Typography textTransform="capitalize">
            {t("customer_receipts")}
          </Typography>
        </MenuItem>
      )}
    </Menu>
  );
};

export default SalesDropDown;
