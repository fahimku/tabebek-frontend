import { configureStore } from '@reduxjs/toolkit';
import { combineReducers } from 'redux';
import { persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import thunk from 'redux-thunk';
import SharedSlice from './shared/SharedSlice';
import AuthSlice from '../features/authentication/config/AuthSlice';
import HeaderSlice from '../features/header/config/HeaderSlice';
import CompanyProfileSlice from '../features/comapny-profile/config/CompanyProfileSlice';
import BusinessUnitProfileSlice from '../features/business-unit/business-unit-profile/config/BusinessUnitSlice';
import RolesSlice from '../features/business-unit/Roles/config/RolesSlice';
import UsersSlice from '../features/business-unit/Users/config/UsersSlice';
import ServiceSlice from '../features/Inventory/pages/services/config/ServiceSlice';
import PackagesSlice from '../features/Inventory/pages/packages/config/PackagesSlice';
import OffersSlice from '../features/Inventory/pages/offers/config/OffersSlice';
import CustomerSlice from '../features/sales/pages/customers/config/CustomerSlice';
import InsuranceSlice from 'src/features/insurance/pages/insurance/config/InsuranceSlice';
import CreditSlice from 'src/features/insurance/pages/credits/config/CreditSlice';
import PolicySlice from '../features/insurance/pages/policies/config/PolicySlice';
import EligibilitySlice from '../features/insurance/pages/nphies/eligibility/config/EligibilitySlice';
import PreauthorizationSlice from '../features/insurance/pages/nphies/preauthorization/config/PreauthorizationSlice';
import PatientSlice from '../features/patients/config/PatientSlice';
import AppointmentSlice from '../features/schedules/pages/appointments/config/AppointmentSlice';
import ApptCalendarSlice from 'src/features/schedules/appt-calendar/config/ApptCalendarSlice';
import BillingSlice from '../features/billing/config/BillingSlice';
import ServiceOrderSlice from 'src/features/billing-new/service-orders/config/ServiceOrderSlice';
import InvoiceSlice from 'src/features/billing-new/invoices/config/InvoiceSlice';
import SalesInvoiceSlice from 'src/features/sales/pages/sales-invoice/config/SalesInvoiceSlice';
import SalesReturnsSlice from 'src/features/sales/pages/sales-return/config/SalesReturnsSlice';

// import CreateInvoiceSlice from 'src/features/billing-new/invoices/create-invoice/config/CreateInvoiceSlice';
import CashInvoiceSlice from 'src/features/billing-new/invoices/cash-invoice/config/CashInvoiceSlice';
import DirectInvoiceSlice from 'src/features/billing/utils/add-update-direct-invoice/config/DirectInvoiceSlice';
import BulkAppointmentSlice from '../features/schedules/pages/bulk-appointments/config/BulkAppointmentSlice';
import ApprovalSlice from '../features/approvals/config/ApprovalSlice';
import ReportsSlice from '../features/reports/config/ReportsSlice';
import ClinicalSlice from '../features/clinical/config/ClinicalSlice';
import DoctorDashboardSlice from '../features/clinical/doctor-dashboard/config/DoctorDashboardSlice';
import TreatmentNotesTemplatesSlice from '../features/forms/pages/treatment-notes-templates/config/TreatmentNotesTemplatesSlice';
import VendorSlice from '../features/purchases/pages/vendors/config/VendorSlice';
import VendorsGroupsSlice from '../features/purchases/pages/vendor-groups/config/VendorsGroupsSlice';
import ProductsSlice from 'src/features/Inventory/pages/products/config/ProductsSlice';
import PurchasesSlice from 'src/features/purchases/pages/purchase-orders/config/PurchasesSlice';
import ProductCategorySlice from 'src/features/Inventory/pages/product-categories/config/ProductCategorySlice';
import ProductUnitTypeSlice from 'src/features/Inventory/pages/product-unit-types/config/ProductUnitTypeSlice';
import DashboardSlice from 'src/features/dashboard/config/DashboardSlice';
import TemporaryAptSlice from 'src/features/schedules/pages/temporary-appointments/config/TemporaryAptSlice';
import ConsentFormsSlice from 'src/features/forms/pages/consent-forms-templates/config/ConsentFormsSlice';
import AccountsSlice from 'src/features/accounts/config/AccountsSlice';
import TabebekApplicationSettingsSlice from 'src/features/tabebek-settings/tabebek-application-settings/config/TabebekApplicationSettingsSlice';
import CommunicationsEmailSettingSlice from 'src/features/tabebek-settings/communications/emails/config/CommunicationsEmailSettingSlice';
import CommunicationsSmsSettingSlice from 'src/features/tabebek-settings/communications/sms/config/CommunicationsSmsSettingSlice';
import GeneralSettingsSlice from 'src/features/tabebek-settings/gernal-settings/config/GeneralSettingsSlice';
import DimentionsSlice from 'src/features/accounts/pages/dimentions/config/DimentionsSlice';
import JournalSlice from 'src/features/accounts/pages/journal-entry/config/JournalSlice';
import ApptClassSlice from 'src/features/schedules/pages/appointment-classes/config/ApptClassSlice';
import InventoryCategoriesSlice from 'src/features/Inventory/pages/categories/configs/ProductCategorySlice';
import InventoryUnitTypesSlice from 'src/features/Inventory/pages/unite-type/configs/UniteTypeSlice';
import InventoryProductsSlice from 'src/features/Inventory/pages/product/configs/ProductCategorySlice';
import DocBreakTimeSlice from 'src/features/schedules/pages/appointments/components/utils/blocks/break-time-modal/config/DocBreakTimeSlice';
import ClassificationSlice from 'src/features/Classifications/config/ClassificationSlice';
import RequestQuotationSlice from 'src/features/purchases/pages/purchase-orders/request-quotation/config/RequestQuotationSlice';
import VendorQoutationSlice from 'src/features/purchases/pages/purchase-orders/vendor-quotation/config/VendorQoutationSlice';
import PurchaseOrderSlice from 'src/features/purchases/pages/purchase-orders/purchase-order/config/PurchaseOrderSlice';
import PurchaseBillSlice from 'src/features/purchases/pages/purchase-orders/purchase-bill/config/PurchaseBillSlice';
import PurchaseReceiptSlice from 'src/features/purchases/pages/purchase-orders/purchase-receipt/config/PurchaseReceiptSlice';
// import SpecialitiesSlice from 'src/features/specialities/config/SpecialitiesSlice';
import SpecialitiesSlice from 'src/features/Specialities/config/SpecialitiesSlice';
import ModeOfPaymentSlice from 'src/features/accounts/pages/mode-of-payment/config/ModeOfPaymentSlice';
import BillsPaymentSlice from 'src/features/billing-new/payments/config/BillsPaymentSlice';
import CCItemsSlice from 'src/features/clinical/pages/current-Items/config/CCItemsSlice';
import ClassApptSlice from 'src/features/schedules/class-appointments/config/ClassApptSlice';
import DeliveryNoteSlice from 'src/features/billing-new/delivery-notes/config/DeliveryNoteSlice';
import InventoryWhereHouseSlice from 'src/features/Inventory/pages/warehouse/configs/InventoryWhereHouseSlice';
import ClinicalCalendarSlice from 'src/features/clinical/clinical-doctor-calendar/config/ClinicalCalendarSlice';
import ApptSlice from 'src/features/schedules/new-appointments/config/ApptSlice';
import WaitingAppointmentSlice from 'src/features/schedules/waiting/configs/WaitingAppointmentSlice';
import AddUpdateApptSlice from 'src/features/schedules/add-update-appt/config/AddUpdateApptSlice';
import ApptFormsSlice from 'src/features/schedules/add-update-appt/appt-forms/config/ApptFormsSlice';
import BreakTimeSlice from 'src/features/break-time-modal/config/BreakTimeSlice';
import CustomerGroupSlice from 'src/features/sales/pages/customer-groups/config/CustomerGroupSlice';
import ServiceOrderInsuranceSlice from 'src/features/billing-new/service-orders/insurance-service-order/config/ServiceOrderInsuranceSlice';
import CreditServiceOrderSlice from 'src/features/billing-new/service-orders/credit-service-order/config/CreditServiceOrderSlice';
import CashServiceOrderSlice from 'src/features/billing-new/service-orders/cash-service-order/config/CashServiceOrderSlice';
import LaboratorySettingSliceSlice from 'src/features/laboratory/config/LaboratorySettingSliceSlice';
// import PatientSettingSlice from 'src/features/tabebek-settings/patient-settings/config/PatitentSettingSlice';
import ReferralSettingSlice from 'src/features/tabebek-settings/appointment-referrals/referrals/config/ReferralSettingSlice';
import RescheduleApptSlice from 'src/features/schedules/re-schedule-appt/config/RescheduleApptSlice';
import NotificationSettingsSlice from 'src/features/tabebek-settings/notification-settings/config/NotificationSettingsSlice';
import ChatSlice from 'src/features/chat/config/ChatSlice';
import SalesOrderSlice from 'src/features/sales/pages/sales-order/config/SalesOrderSlice';
import NotificationSlice from 'src/features/notifications/config/NotificationsSlice';
import IntegerationTabebekSlice from 'src/features/tabebek-settings/tabebek-integerations-settings/config/IntegerationTabebekSlice';
import ProformaInvoiceSlice from 'src/features/billing-new/proforma-invoices/config/ProformaInvoiceSlice';
// patient portal slices are goes here
import PatientAuthSlice from 'src/patient-portal/features/authentication/config/PatientAuthSlice';
import PatientAptSlice from 'src/patient-portal/features/appointments/config/PatientAptSlice';
import PatientInvoiceSlice from 'src/patient-portal/features/invoices/config/PatientInvoiceSlice';
import PatientPaymentsSlice from 'src/patient-portal/features/payments/config/PatientPaymentsSlice';
import PatientServiceOrderSlice from 'src/patient-portal/features/service-order/config/PatientServiceOrderSlice';
import JournalLedgerSlice from 'src/features/accounts/pages/journal-ledger/config/JournalLedgeSlice';
import MaterialRequestSlice from 'src/features/purchases/pages/purchase-orders/material-request/config/MaterialRequestSlice';
import CreditNoteSlice from 'src/features/billing-new/credit-notes/config/CreditNoteSlice';
import SalesCNSlice from 'src/features/sales/pages/sales-invoice/sales-credit-note/config/SalesCNSlice';
import StockSlice from 'src/features/Inventory/pages/services/stock-entry/config/StockSlice';
import BalanceSheetSlice from 'src/features/accounts/pages/balance-sheet/config/BalanceSheetSlice';
import ProfitAndLossSlice from 'src/features/accounts/pages/profit-and-loss/config/ProfitAndLossSlice';
import TabebekPatientSettingSlice from 'src/features/tabebek-settings/tabebek-patient-settings/config/TabebekPatientSettingSlice';
import TabebekUserSettingSlice from 'src/features/tabebek-settings/tabebek-user-settings/config/TabebekUserSettingSlice';

const reducers = combineReducers({
  SharedSlice,
  AuthSlice,
  PatientAuthSlice,
  HeaderSlice,
  CompanyProfileSlice,
  BusinessUnitProfileSlice,
  RolesSlice,
  UsersSlice,
  ServiceSlice,
  PackagesSlice,
  OffersSlice,
  CustomerSlice,
  InsuranceSlice,
  CreditSlice,
  PolicySlice,
  PatientSlice,
  AppointmentSlice,
  ApptCalendarSlice,
  BillingSlice,
  ServiceOrderSlice,
  CashServiceOrderSlice,
  BulkAppointmentSlice,
  ApprovalSlice,
  ReportsSlice,
  ClinicalSlice,
  DoctorDashboardSlice,
  TreatmentNotesTemplatesSlice,
  VendorSlice,
  VendorsGroupsSlice,
  RequestQuotationSlice,
  VendorQoutationSlice,
  PurchaseOrderSlice,
  PurchaseBillSlice,
  PurchaseReceiptSlice,
  ProductsSlice,
  PurchasesSlice,
  ProductCategorySlice,
  ProductUnitTypeSlice,
  DashboardSlice,
  TemporaryAptSlice,
  ConsentFormsSlice,
  NotificationSlice,
  // CreateInvoiceSlice,
  CashInvoiceSlice,
  InvoiceSlice,
  AccountsSlice,
  DirectInvoiceSlice,
  TabebekApplicationSettingsSlice,
  CommunicationsEmailSettingSlice,
  CommunicationsSmsSettingSlice,
  GeneralSettingsSlice,
  DimentionsSlice,
  JournalSlice,
  ApptClassSlice,
  InventoryCategoriesSlice,
  InventoryUnitTypesSlice,
  InventoryProductsSlice,
  DocBreakTimeSlice,
  BreakTimeSlice,
  SpecialitiesSlice,
  ClassificationSlice,
  ModeOfPaymentSlice,
  BillsPaymentSlice,
  CCItemsSlice,
  ClassApptSlice,
  DeliveryNoteSlice,
  InventoryWhereHouseSlice,
  ClinicalCalendarSlice,
  ApptSlice,
  CustomerGroupSlice,
  WaitingAppointmentSlice,
  AddUpdateApptSlice,
  ApptFormsSlice,
  ServiceOrderInsuranceSlice,
  CreditServiceOrderSlice,
  LaboratorySettingSliceSlice,
  ChatSlice,
  ReferralSettingSlice,
  SalesOrderSlice,
  SalesInvoiceSlice,
  SalesReturnsSlice,
  IntegerationTabebekSlice,
  ProformaInvoiceSlice,
  // PatientSettingSlice,
  RescheduleApptSlice,
  NotificationSettingsSlice,
  PatientAptSlice,
  PatientInvoiceSlice,
  PatientPaymentsSlice,
  PatientServiceOrderSlice,
  JournalLedgerSlice,
  EligibilitySlice,
  PreauthorizationSlice,
  MaterialRequestSlice,
  CreditNoteSlice,
  SalesCNSlice,
  StockSlice,
  BalanceSheetSlice,
  ProfitAndLossSlice,
  TabebekPatientSettingSlice,
  TabebekUserSettingSlice
});

const persistConfig = {
  key: 'root',
  storage,
  whitelist: [
    'AuthSlice',
    'PatientAuthSlice',
    // "SharedSlice",
    // "HeaderSlice",
    // "CompanyProfileSlice",
    // "BusinessUnitProfileSlice",
    // "RolesSlice",
    // "UsersSlice",
    // "ServiceSlice",
    // "PackagesSlice",
    // "CustomerSlice",
    // "InsuranceSlice",
    // "PolicySlice",
    // "PatientSlice",
    // "AppointmentSlice",
    // "BillingSlice",
    // "BulkAppointmentSlice",
    // "ApprovalSlice",
    // "ReportsSlice",
  ],
};

const persistedReducer = persistReducer(persistConfig, reducers);

const store = configureStore({
  reducer: persistedReducer,
  devTools: process.env.NODE_ENV !== 'production',
  middleware: [thunk],
});

export default store;

/*import { configureStore } from "@reduxjs/toolkit";
import { combineReducers } from "redux";
import { persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";
import thunk from "redux-thunk";
import {
  createStateSyncMiddleware,
  initMessageListener,
  initStateWithPrevTab,
  withReduxStateSync,
} from "redux-state-sync";

import SharedSlice from "./shared/SharedSlice";
import AuthSlice from "../features/authentication/config/AuthSlice";
import HeaderSlice from "../features/header/config/HeaderSlice";
import CompanyProfileSlice from "../features/comapny-profile/config/CompanyProfileSlice";
import BusinessUnitProfileSlice from "../features/business-unit/business-unit-profile/config/BusinessUnitSlice";
import RolesSlice from "../features/business-unit/Roles/config/RolesSlice";
import UsersSlice from "../features/business-unit/Users/config/UsersSlice";
import ServiceSlice from "../features/Inventory/pages/services/config/ServiceSlice";
import PackagesSlice from "../features/Inventory/pages/packages/config/PackagesSlice";
import CustomerSlice from "../features/sales/pages/customers/config/CustomerSlice";
import InsuranceSlice from "../features/insurance/pages/insurance/config/InsuranceSlice";
import PolicySlice from "../features/insurance/pages/policies/config/PolicySlice";
import PatientSlice from "../features/patients/config/PatientSlice";
import AppointmentSlice from "../features/schedules/pages/appointments/config/AppointmentSlice";
import BillingSlice from "../features/billing/config/BillingSlice";
import BulkAppointmentSlice from "../features/schedules/pages/bulk-appointments/config/BulkAppointmentSlice";
import ApprovalSlice from "../features/approvals/config/ApprovalSlice";
import ReportsSlice from "../features/reports/config/ReportsSlice";
import ClinicalSlice from "../features/clinical/config/ClinicalSlice";
import TreatmentNotesTemplatesSlice from "../features/forms/pages/treatment-notes-templates/config/TreatmentNotesTemplatesSlice";

const reducers = combineReducers({
  SharedSlice,
  AuthSlice,
  HeaderSlice,
  CompanyProfileSlice,
  BusinessUnitProfileSlice,
  RolesSlice,
  UsersSlice,
  ServiceSlice,
  PackagesSlice,
  CustomerSlice,
  InsuranceSlice,
  PolicySlice,
  PatientSlice,
  AppointmentSlice,
  BillingSlice,
  BulkAppointmentSlice,
  ApprovalSlice,
  ReportsSlice,
  ClinicalSlice,
  TreatmentNotesTemplatesSlice,
});

const rootReducer = (state, action) => {
  if (action.type === "header/ResetState/fulfilled") {
    console.log("ASdf", action?.type);
    state = {
      CompanyProfileSlice: {},
      BusinessUnitProfileSlice: {},
      RolesSlice: {},
      UsersSlice: {},
      ServiceSlice: {},
      PackagesSlice: {},
      CustomerSlice: {},
      InsuranceSlice: {},
      PolicySlice: {},
      PatientSlice: {},
      AppointmentSlice: {},
      BillingSlice: {},
      BulkAppointmentSlice: {},
      ApprovalSlice: {},
      ReportsSlice: {},
    };
    // console.log(`${window.location.origin}/dashboard`);
    // window.location.replace = `${window.location.origin}/dashboard`;
    // window.location.reload();
  }
  return reducers(state, action);
};

const persistConfig = {
  key: "root",
  storage,
  whitelist: [
    // "SharedSlice",
    "AuthSlice",
    // "HeaderSlice",
    // "CompanyProfileSlice",
    // "BusinessUnitProfileSlice",
    // "RolesSlice",
    // "UsersSlice",
    // "ServiceSlice",
    // "PackagesSlice",
    // "CustomerSlice",
    // "InsuranceSlice",
    // "PolicySlice",
    // "PatientSlice",
    // "AppointmentSlice",
    // "BillingSlice",
    // "BulkAppointmentSlice",
    // "ApprovalSlice",
    // "ReportsSlice",
  ],
};
const reduxStateSyncConfig = {};

const persistedReducer = persistReducer(persistConfig, reducers);

const store = configureStore({
  reducer: persistedReducer,
  devTools: process.env.NODE_ENV !== "production",
  middleware: [thunk, createStateSyncMiddleware(reduxStateSyncConfig)],
});
initStateWithPrevTab(store);
// initMessageListener(store);

export default store;
*/
