import { Grid } from "@mui/material";
import { t } from "i18next";
import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { offersImg, packagesImg, servicesImg } from "../constants/images";
import ServicesCard from "../features/Inventory/components/ServicesCard";
import PermissionsGate from "../routes/permissions/PermissionsGate";
import { HeadTitle, TitleWrapper } from "../services/shared/sharedStyle";

const ServicesDashboard = () => {
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { services, packages } = roleHasPermissionList;

  const list = [
    {
      id: 1,
      image: servicesImg,
      text: t("services"),
      to: "/services/list",
      permissionType: services?.view,
    },
    {
      id: 2,
      image: packagesImg,
      text: t("packages"),
      to: "/services/packages/list",
      permissionType: packages?.view,
    },
    // {
    //   id: 3,
    //   image: offersImg,
    //   text: t("offers"),
    //   to: "/packages",
    //   permissionType: services?.view,
    // },
  ];

  return (
    <>
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t("services")}</HeadTitle>
          </TitleWrapper>
        </Grid>
        {list.map((item) => (
          <PermissionsGate access={item?.permissionType}>
            <Grid item xs={12} sm={6} md={4} lg={4} xl={2} key={item.id}>
              <Link to={item.to}>
                <ServicesCard srimg={item.image} text={item.text} />
              </Link>
            </Grid>
          </PermissionsGate>
        ))}
      </Grid>
    </>
  );
};

export default ServicesDashboard;
