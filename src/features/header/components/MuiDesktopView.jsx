import React, { useState } from "react";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import SettingsDropDown from "./SettingsDropDown";
import { NavTabs } from "../styles";
import InventoryDropDown from "./InventoryDropDown";
import { t } from "i18next";
import { useLocation, useNavigate } from "react-router-dom";
import SalesDropDown from "./SalesDropdown";
// import DropDown from "../../../components/ui/DropDown";
import { useSelector } from "react-redux";
import PermissionsGate from "../../../routes/permissions/PermissionsGate";
import PurchaseDropdown from "./PurchaseDropdown";

const MuiDesktopView = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const pathname = location.pathname.split("/")[1];
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const {
    organization,
    business_unit,
    users,
    taxes,
    payment_terms,
    reminder_profile,
    billings,
    approvals,
    inventory,
    insurance,
    patient,
    customers,
    services,
    appointment,
  } = roleHasPermissionList;
  // console.log(location.pathname.split("/")[1]);

  const [anchorElSettings, setAnchorElSettings] = useState(null);
  const [inventorySettings, setInventorySettings] = useState(null);
  const [saleSettings, setSaleSettings] = useState(null);
  const [purchasesSettings, setPurchasesSettings] = useState(null);
  // const [appointmentSettings, setAppointmentSettings] = useState(null);

  const handleOpenSettingsMenu = (event) => {
    setAnchorElSettings(event.currentTarget);
  };

  const handleOpenInventoryMenu = (event) => {
    setInventorySettings(event.currentTarget);
  };

  const handleOpenSalesMenu = (event) => {
    setSaleSettings(event.currentTarget);
  };

  return (
    <>
      <NavTabs
        variant={pathname === "forms" ? "contained" : "outlined"}
        onClick={() => {
          navigate("/forms");
        }}
      >
        {t("forms")}
      </NavTabs>
      <NavTabs
        variant={pathname === "dashboard" ? "contained" : "outlined"}
        onClick={() => {
          navigate("/dashboard");
        }}
      >
        {t("dashboard")}
      </NavTabs>
      <PermissionsGate
        access={
          // appointment?.edit ||
          // appointment?.add ||
          // appointment?.delete ||
          appointment?.view
        }
      >
        <NavTabs
          variant={
            pathname === "appointment" || pathname === "bulk-appointment"
              ? "contained"
              : "outlined"
          }
          onClick={() => {
            navigate("/appointment");
          }}
        >
          {t("appointments")}
        </NavTabs>
      </PermissionsGate>
      <PermissionsGate
        access={
          // patient?.edit || patient?.add || patient?.delete ||
          patient?.view
        }
      >
        <NavTabs
          variant={pathname === "patient" ? "contained" : "outlined"}
          onClick={() => {
            navigate("/patient");
          }}
        >
          {t("patients")}
        </NavTabs>
      </PermissionsGate>
      <PermissionsGate
        access={
          // billings?.edit || billings?.add || billings?.delete ||
          billings?.view
        }
      >
        <NavTabs
          variant={pathname === "billings" ? "contained" : "outlined"}
          onClick={() => {
            navigate("/billings/0");
          }}
        >
          {t("billings")}
        </NavTabs>
      </PermissionsGate>
      <PermissionsGate
        access={
          // approvals?.edit ||
          // approvals?.add ||
          // approvals?.delete ||
          approvals?.view
        }
      >
        <NavTabs
          variant={pathname === "approvals" ? "contained" : "outlined"}
          onClick={() => {
            navigate("/approvals");
          }}
        >
          {t("approvals")}
        </NavTabs>
      </PermissionsGate>
      <PermissionsGate
        access={
          // insurance?.edit ||
          // insurance?.add ||
          // insurance?.delete ||
          insurance?.view
        }
      >
        <NavTabs
          variant={pathname === "insurance" ? "contained" : "outlined"}
          onClick={() => {
            navigate("/insurance");
          }}
        >
          {t("insurance")}
        </NavTabs>
      </PermissionsGate>
      <PermissionsGate
        access={
          // inventory?.edit ||
          // inventory?.add ||
          // inventory?.delete ||
          inventory?.view
        }
      >
        <NavTabs
          variant={
            pathname === "products" || pathname === "services"
              ? "contained"
              : "outlined"
          }
          onClick={handleOpenInventoryMenu}
          endIcon={<KeyboardArrowDownIcon />}
        >
          {t("inventory")}
        </NavTabs>
      </PermissionsGate>
      <PermissionsGate
        access={
          // customers?.edit ||
          // customers?.add ||
          // customers?.delete ||
          customers?.view ||
          // services?.edit ||
          // services?.add ||
          // services?.delete ||
          services?.view
        }
      >
        <NavTabs
          variant={
            pathname === "customers" ||
            pathname === "quotations" ||
            pathname === "invoices" ||
            pathname === "customer-receipts"
              ? "contained"
              : "outlined"
          }
          onClick={handleOpenSalesMenu}
          endIcon={<KeyboardArrowDownIcon />}
        >
          {t("sales")}
        </NavTabs>
      </PermissionsGate>
      <NavTabs
        variant={pathname === "purchases" ? "contained" : "outlined"}
        onClick={(event) => setPurchasesSettings(event.currentTarget)}
        endIcon={<KeyboardArrowDownIcon />}
      >
        {t("purchases")}
      </NavTabs>
      <PermissionsGate
        access={
          organization?.view ||
          business_unit?.view ||
          users?.view ||
          taxes?.view ||
          payment_terms?.view ||
          reminder_profile?.view
        }
      >
        <NavTabs
          variant={
            pathname === "company" ||
            pathname === "business-unit" ||
            pathname === "users" ||
            pathname === "tax" ||
            pathname === "payment-terms" ||
            pathname === "reminder-profile"
              ? "contained"
              : "outlined"
          }
          onClick={handleOpenSettingsMenu}
          endIcon={<KeyboardArrowDownIcon />}
        >
          {t("settings")}
        </NavTabs>
      </PermissionsGate>
      <PermissionsGate
        access={
          // business_unit?.edit ||
          // business_unit?.add ||
          // business_unit?.delete ||
          business_unit?.view
        }
      >
        <NavTabs
          variant={pathname === "clinical" ? "contained" : "outlined"}
          onClick={() => {
            navigate("/clinical");
          }}
        >
          {t("clinical")}
        </NavTabs>
      </PermissionsGate>
      <PermissionsGate
        access={
          // business_unit?.edit ||
          // business_unit?.add ||
          // business_unit?.delete ||
          business_unit?.view
        }
      >
        <NavTabs
          variant={pathname === "reports" ? "contained" : "outlined"}
          onClick={() => navigate("/reports")}
        >
          {t("reports")}
        </NavTabs>
      </PermissionsGate>
      <PurchaseDropdown
        control={purchasesSettings}
        setcontrol={setPurchasesSettings}
      />
      <SettingsDropDown
        control={anchorElSettings}
        setcontrol={setAnchorElSettings}
      />
      <InventoryDropDown
        control={inventorySettings}
        setcontrol={setInventorySettings}
      />
      <SalesDropDown control={saleSettings} setcontrol={setSaleSettings} />
      {/* <DropDown
        ddlist={appointmentList}
        control={appointmentSettings}
        setcontrol={setAppointmentSettings}
      /> */}
    </>
  );
};

export default MuiDesktopView;

// const appointmentList = [
//   {
//     id: 1,
//     title: "appointments",
//     to: "/appointment",
//   },
//   {
//     id: 2,
//     title: "bulk appointments",
//     to: "/bulk-appointment",
//   },
// ];
