import React from "react";
import { Menu, MenuItem, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import { t } from "i18next";
import { useSelector } from "react-redux";

const InventoryDropDown = ({ control, setcontrol }) => {
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { services } = roleHasPermissionList;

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
          width: "8rem",
        },
        mt: "2.5rem",
      }}
      open={Boolean(control)}
      onClose={() => setcontrol(null)}
    >
      {services?.view && (
        <MenuItem
          component={Link}
          to="/products"
          onClick={() => setcontrol(null)}
        >
          <Typography textAlign="center">{t("products")}</Typography>
        </MenuItem>
      )}
      {services?.view && (
        <MenuItem
          component={Link}
          to="/services"
          onClick={() => setcontrol(null)}
        >
          <Typography textAlign="center">{t("services")}</Typography>
        </MenuItem>
      )}
    </Menu>
  );
};

export default InventoryDropDown;
