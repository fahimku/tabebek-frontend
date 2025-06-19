import React from 'react';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';

// others
import PageNotFound from '../components/ui/PageNotFound';
import Profile from '../features/comapny-profile/components/Profile';

// outlets
import AuthOutlet from '../outlet/AuthOutlet';
import CompanyOutlet from '../outlet/CompanyOutlet';
import BusinessUnitOutlet from '../outlet/BusinessUnitOutlet';
import UsersOutlet from '../outlet/UsersOutlet';
import RolesOutlet from '../outlet/RolesOutlet';
import ServicesOutlet from '../outlet/ServicesOutlet';
import DashboardOutlet from '../outlet/DashboardOutlet';

// protected import
import RequireAuth from './RequireAuth';

// auth import
import Register from '../features/authentication/Register';
import ForgotPassword from '../features/authentication/components/forgot-password/ForgotPassword';
import TwoFactorAuthentication from '../features/authentication/components/2FA/index';
import Authentication from '../pages/Authentication';

// organization import
import Company from '../pages/Company';

// businessUnit import
import BusinessUnit from '../pages/BusinessUnit';
import UpdateBusinessUnit from '../features/business-unit/business-unit-profile/UpdateBusinessUnit';
// import Users from '../features/business-unit/Users/Users';
import Users from 'src/features/business-unit/Users/users-table';
import Roles from '../features/business-unit/Roles/Roles';
import AddUpdateNewUser from '../features/business-unit/Users/components/AddUpdateNewUser';
import AddNewRole from '../features/business-unit/Roles/components/AddNewRole';
import AddTax from '../features/comapny-profile/components/AddTax';
import PaymentTerms from '../features/comapny-profile/components/PaymentTerms';
import ReminderProfile from '../features/comapny-profile/components/ReminderProfile';

// inventory import
import InventoryDashboard from '../pages/InventoryDashboard';
import ServicesMain from '../features/Inventory/pages/services/ServicesMain';
import AddUpdateService from 'src/features/Inventory/pages/services/add-update-services/AddUpdateService';
import { useDispatch, useSelector } from 'react-redux';
import InventorySetting from 'src/features/Inventory/pages/services/inventory-settings';
import StockEntryMain from 'src/features/Inventory/pages/services/stock-entry';
import AddEditStock from 'src/features/Inventory/pages/services/stock-entry/AddEditStock';

// dashboard import
import Dashboard from '../pages/Dashboard';
import PackagesOutlet from '../outlet/PackagesOutlet';
import PackagesMain from '../features/Inventory/pages/packages/PackagesMain';
import AddUpdatePackage from 'src/features/Inventory/pages/packages/add-update-packages/package-detail/AddUpdatePackage';
import CustomersOutlet from '../outlet/CustomersOutlet';
import Customers from '../pages/Customers';
import AddUpdateCustomer from '../features/sales/pages/customers/components/AddUpdateCustomer';
import CustomerView from '../features/sales/pages/customers/components/CustomerView';
import InsuranceOutlet from '../outlet/InsuranceOutlet';
import NphiesOutlet from '../outlet/NphiesOutlet';
import Insurance from '../pages/Insurance';
import AddUpdateInsurance from '../features/insurance/pages/insurance/components/AddUpdateInsurance';
import PolicyOutlet from '../outlet/PolicyOutlet';
import Policy from '../pages/Policy';
import AddUpdatePolicy from '../features/insurance/pages/policies/components/AddUpdatePolicy';
import Patients from '../pages/Patients';
import PatientsOutlet from '../outlet/PatientsOutlet';
import AddUpdatePatient from '../features/patients/components/AddUpdatePatient';
import Appointments from '../pages/Appointments';
import AppointmentsOutlet from '../outlet/AppointmentsOutlet';
import BulkAppointments from '../pages/BulkAppointments';
import BulkAppointmentsOutlet from '../outlet/BulkAppointmentsOutlet';
import Billing from '../pages/Billing';
import ApprovalsOutlet from '../outlet/ApprovalsOutlet';
import BillingOutlet from '../outlet/BillingOutlet';
import Appprovals from '../pages/Approvals';
import ClinicalOutlet from '../outlet/ClinicalOutlet';
import Clinical from '../pages/Clinical';
import Reports from '../pages/Reports';
import ReportsOutlet from '../outlet/ReportsOutlet';
import ApprovalReport from '../features/reports/components/approval-reports/approval-report/ApprovalReport';
import SinglePatientView from '../features/patients/components/SinglePatientView';
import Vendors from '../pages/Vendors';
import VendorsOutlet from '../outlet/VendorsOutlet';
import AddupdateVendors from '../features/purchases/pages/vendors/components/AddupdateVendors';
import PurchaseBills from '../pages/PurchaseBills';
import PurchaseBillsOutlet from '../outlet/PurchaseBillsOutlet';
import AddUpdatePurchaseBills from '../features/purchases/pages/purchase-bills/components/AddUpdatePurchaseBills';
import VendorPayment from '../pages/VendorPayment';
import VendorPaymentOutlet from '../outlet/VendorPaymentOutlet';
import AddupdateVendorPayment from '../features/purchases/pages/vendor-payments/components/AddupdateVendorPayment';
import PurchaseOrder from '../pages/PurchaseOrder';
import PurchaseOrderOutlet from '../outlet/PurchaseOrderOutlet';
import AddupdatePurchaseOrder from '../features/purchases/pages/purchase-orders/components/purchase-orders/AddupdatePurchaseOrder';
// import AddupdateMaterialRequest from '../features/purchases/pages/purchase-orders/components/material-request/AddupdateMaterialRequest';

import AddupdateVendorQuotation from '../features/purchases/pages/purchase-orders/components/vendor-quotation/AddupdateVendorQuotation';
import Forms from '../pages/Forms';
import FormsOutlet from '../outlet/FormsOutlet';
import TreatmentNotesTemplatesMain from 'src/features/forms/pages/treatment-notes-templates';
import PatientFormsTemplatesMain from '../features/forms/pages/patient-form-templates/PatientFormsTemplatesMain';
import MyDocument from '../features/approvals/blocks/MyDocument';
import CompletedUcaf from '../features/approvals/blocks/CompletedUcaf';
import ClinicalDashboard from 'src/features/clinical/ClinicalDashboard';
import Products from 'src/pages/Products';
import ProductsOutlet from 'src/outlet/ProductsOutlet';
import ProductsMain from 'src/features/Inventory/pages/products/ProductsMain';
import AddUpdateProducts from 'src/features/Inventory/pages/products/components/AddUpdateProducts';
import ProductCategories from 'src/pages/ProductCategories';
import ProductCategoryOutlet from 'src/outlet/ProductCategoryOutlet';
import ProductUnitTypes from 'src/pages/ProductUnitTypes';
import ProductUnitTypesOutlet from 'src/outlet/ProductUnitTypesOutlet';
import EligilibilityPrint from 'src/features/schedules/pages/appointments/components/utils/blocks/EligilibilityPrint';
import WaseelIntegration from 'src/pages/WaseelIntegration';
import WaseelIntegrationOutlet from 'src/outlet/WaseelIntegrationOutlet';
import AddUpdateConsumableProduct from 'src/features/Inventory/pages/products/components/AddUpdateConsumableProduct';
import AddUpdateFinishProduct from 'src/features/Inventory/pages/products/components/AddUpdateFinishProduct';
import PractitionerSaleReport from 'src/features/reports/components/users-reports/practitioner-sale-report/PractitionerSaleReport';
import PatientClinicNoteReport from 'src/features/reports/components/patient-reports/patient-clinic-note-report/PatientClinicNoteReport';
import UcafMedicalForm from 'src/features/approvals/utils/UcafMedicalForm';
import PatientRegistrationSummary from 'src/features/reports/components/patient-reports/PatientRegistrationSummary';
import { useEffect } from 'react';
import ConsentFormsMain from 'src/features/forms/pages/consent-forms-templates/ConsentFormsMain';
// import AddTemplate from 'src/features/forms/pages/treatment-notes-templates/add-update-treatment-template/AddUpdateTreatmentForm';
import AddTemplate from 'src/features/forms/pages/treatment-notes-templates/add-update-treatment-template/AddUpdateTreatmentForm';
import UpdateCashInvoice from '../features/billing/utils/UpdateCashInvoice';
import UpdateCreditInvoice from 'src/features/billing/utils/UpdateCreditInvoice';
import UpdateInsuranceInvoice from 'src/features/billing/utils/UpdateInsuranceInvoice';
import { useRef } from 'react';
import { GetLogedinBusinessUnits } from 'src/features/header/config/HeaderApi';
import TawuniyaReport from 'src/features/reports/components/insuranceCompanyReports/tawuniya-report/TawuniyaReport';
import BupaReport from 'src/features/reports/components/insuranceCompanyReports/bupa-report/BupaReport';
import MedgulfReport from 'src/features/reports/components/insuranceCompanyReports/medgulf-report/MedgulfReport';
import MalathReport from 'src/features/reports/components/insuranceCompanyReports/malath-report/MalathReport';
import TcsReport from 'src/features/reports/components/insuranceCompanyReports/tcs-report/TcsReport';
import GigReport from 'src/features/reports/components/insuranceCompanyReports/gig-report/GigReport';
import NextCareHealthReport from 'src/features/reports/components/insuranceCompanyReports/nextcare-health-report/NextCareHealthReport';
import CashCollectionReport from 'src/features/reports/components/billing-reports/cash-collection-report/CashCollectionReport';
import CashSalesReport from 'src/features/reports/components/billing-reports/cash-sales-report/CashSalesReport';
import CreditInvoiceReport from 'src/features/reports/components/billing-reports/credit-invoice-report/CreditInvoiceReport';
import InsuranceSalesReport from 'src/features/reports/components/billing-reports/insurance-sales-report/InsuranceSalesReport';
import InvServiceSalesReport from 'src/features/reports/components/billing-reports/invoice-service-sales-report/InvServiceSalesReport';
import InvSalesReport from 'src/features/reports/components/billing-reports/invoice-sales-report/InvSalesReport';
import PackageAssignment from 'src/features/reports/components/package-report/package-assignment/PackageAssignment';
import DiscountReport from 'src/features/reports/components/billing-reports/discount-report/DiscountReport';
import SalesReport from 'src/features/reports/components/billing-reports/sales-report/SalesReport';
import PatientAnalysisSummary from 'src/features/reports/components/patient-reports/PatientAnalysisSummary';
import ApprovalSaleReport from 'src/features/reports/components/approval-reports/approval-sale-report/ApprovalSaleReport';
import ScheduledBookedReport from 'src/features/reports/components/approval-reports/schedules/scheduled-booked-report/ScheduledBookedReport';
import AppointmentReport from 'src/features/reports/components/appointment-reports/appt-report/AppointmentReport';
import AgingReport from 'src/features/reports/components/billing-reports/aging-report/AgingReport';
import MonthlySalesReport from 'src/features/reports/components/billing-reports/monthly-sale-report/MonthlySalesReport';
import IncentiveReport from 'src/features/reports/components/users-reports/incentive-report/IncentiveReport';
import Accounts from 'src/pages/Accounts';
import AccountOutlet from 'src/outlet/AccountOutlet';
import AddReceipt from 'src/features/billing/utils/add-update-receipt/AddReceipt';
import AddupdateCreditNote from 'src/features/billing/utils/add-update-credit-note';
import TabebekSettings from 'src/pages/TabebekSettings';
import TabebekSettingsOutlet from 'src/outlet/TabebekSettingsOutlet';
import AddSimpleInvoice from 'src/features/billing/utils/add-update-performa/AddSimpleInvoice';
import AccountLevels from 'src/features/accounts/pages/chart-of-account/accountsLevels/AccountLevels';
import AccountTags from 'src/features/accounts/pages/chart-of-account/accountsTags/AccountTags';
import AccountsCategory from 'src/features/accounts/pages/chart-of-account/account-category/AccountsCategory';
import AccountCostCenter from 'src/features/accounts/pages/cost-center/AccountCostCenter';
import AccountSettings from 'src/features/accounts/pages/chart-of-account/account-setting/AccountSettings';
import DimentionsIndex from 'src/features/accounts/pages/dimentions';
import AddConsentMain from 'src/features/forms/pages/consent-forms-templates/components/add-update-consent-forms';
import JournalEntryMain from 'src/features/accounts/pages/journal-entry/';
import AddEditJournal from 'src/features/accounts/pages/journal-entry/AddEditJournal';
import AccountDashboard from 'src/features/accounts/pages/AccountDashboard';
import AlrajhiReport from 'src/features/reports/components/insuranceCompanyReports/alrajhi-report/AlrajhiReport';
import AppointmentClassesOutlet from 'src/outlet/AppointmentClassesOutlet';
import AppointmentClasses from 'src/pages/AppointmentClasses';
import Categories from 'src/features/Inventory/pages/categories';
import UniteTypeMain from 'src/features/Inventory/pages/unite-type';
import AddEditProduct from 'src/features/Inventory/pages/product/AddEditProduct/index';
import InventoryProductMain from 'src/features/Inventory/pages/product';
import AddUpdateApptClass from 'src/features/schedules/pages/appointment-classes/add-update-appt-class';
import ChartOfAccount from 'src/features/accounts/pages/chart-of-account/ChartOfAccount';
import SpecialityOutlet from 'src/outlet/SpecialityOutlet';

// import SpecialityMain from 'src/features/specialities';
import SpecialityMain from 'src/features/Specialities';
import AddUpdateClassification from 'src/features/Classifications/add-update-Classification/AddUpdateClassification';
import ClassificationMain from 'src/features/Classifications';
import ClassificationOutlet from 'src/outlet/ClassificationOutlet';
import AddUpdateServiceOrder from 'src/features/billing-new/service-orders/add-update-service-orders';
import PaymentModes from 'src/features/accounts/pages/mode-of-payment';
import AddUpdatePaymentMode from 'src/features/accounts/pages/mode-of-payment/AddUpdatePaymentMode';
import AddUpdateServiceOrderPayment from 'src/features/billing-new/payments/service-order-payment';
import AddUpdateSimplePayment from 'src/features/billing-new/payments/simple-payment';
import AptReferrals from 'src/features/schedules/pages/appointments/components/utils/appt-referrals';
import BodyChart from 'src/features/body-chart';
import AddUpdateDeliveryNote from 'src/features/billing-new/delivery-notes/add-update-delivery-note';
import WarehouseMain from 'src/features/Inventory/pages/warehouse/WarehouseMain';
import Sales from 'src/pages/Sales';
import MaterialRequest from 'src/features/purchases/pages/purchase-orders/material-request';
import Buying from 'src/pages/Buying';
import AddUpdateMaterialRequest from 'src/features/purchases/pages/purchase-orders/material-request/components/AddUpdateMaterialRequest';

import RequestQuotation from 'src/features/purchases/pages/purchase-orders/request-quotation';
import AddUpdateRequestQuotation from 'src/features/purchases/pages/purchase-orders/request-quotation/components/AddUpdateRequestQuotation';
import VendorQuotation from 'src/features/purchases/pages/purchase-orders/vendor-quotation';
import AddUpdateVendorQuotation from 'src/features/purchases/pages/purchase-orders/vendor-quotation/components/AddUpdateVendorQuotation';
import PricingOrder from 'src/features/purchases/pages/purchase-orders/purchase-order';
import AddUpdatePurchaseOrder from 'src/features/purchases/pages/purchase-orders/purchase-order/components/AddUpdatePurchaseOrder';

import Settings from 'src/pages/Settings';
import { TestingPdf } from 'src/features/schedules/pages/appointments/components/utils/blocks/search-appt-table/TestingPdf';
import ServiceOrders from 'src/features/billing-new/service-orders';
import DeliveryNotes from 'src/features/billing-new/delivery-notes';
import Invoices from 'src/features/billing-new/invoices';
import Receipts from 'src/features/billing/components/Receipts';
import CreditNotes from 'src/features/billing/components/CreditNotes';
import PricingInvoice from 'src/features/purchases/pages/purchase-orders/purchase-invoice';
import InsuranceMain from 'src/features/insurance/pages/insurance/PayerMain';
import AddUpdatePurchaseInvoice from 'src/features/purchases/pages/purchase-orders/purchase-invoice/components/AddUpdatePurchaseInvoice';
import BuyingSettings from 'src/features/purchases/pages/Settings/BuyingSettings';
import PurchasesChargesAndTaxesTemplate from 'src/features/purchases/pages/Settings/PurchasesChargesAndTaxesTemplate';
import AddUpdatePurchaseCharges from 'src/features/purchases/pages/Settings/PurchasesChargesAndTaxesTemplate/AddUpdatePurchagesCharges';
import TermsAndConditionsMain from 'src/features/purchases/pages/Settings/TermsAndConditions/TermsAndConditionsMain';
import AddUpdateTermsAndConditions from 'src/features/purchases/pages/Settings/TermsAndConditions/components/AddUpdateTermsAndConditions';
import VendorsGroupMain from 'src/features/purchases/pages/vendor-groups/VendorsGroupMain';
import AddUpdateVendorsGroup from 'src/features/purchases/pages/vendor-groups/components/AddUpdateVendorsGroup';
import ContactMain from 'src/features/purchases/pages/contact/ContactMain';
import AddUpdateContact from 'src/features/purchases/pages/contact/components/AddUpdateContact';
import AddressMain from 'src/features/purchases/pages/address/AddressMain';
import AddUpdateAddress from 'src/features/purchases/pages/address/components/AddUpdateAddress';
import QuotationMain from 'src/features/sales/pages/quotations';
import AddUpdateQuotation from 'src/features/sales/pages/quotations/components/AddUpdateQuotation';
import SalesOrderMain from 'src/features/sales/pages/sales-order';
import AddUpdateSalesOrder from 'src/features/sales/pages/sales-order/components/AddUpdateSalesOrder';
import SalesInvoiceMain from 'src/features/sales/pages/sales-invoice';
import AddUpdateSalesInvoice from 'src/features/sales/pages/sales-invoice/add-update-sales-invoice/AddUpdateSalesInvoice';
import AddUpdateSalesCreditNote from 'src/features/sales/pages/sales-invoice/sales-credit-note/add-update-sales-credit-note/index';
import BlanketOrderMain from 'src/features/sales/pages/blanket-order/BlanketOrderMain';
import AddUpdateBlanketOrder from 'src/features/sales/pages/blanket-order/components/AddUpdateBlanketOrder';
import SalesPartnerMain from 'src/features/sales/pages/sales-partner/SalesPartnerMain';
import AddUpdateSalesPartner from 'src/features/sales/pages/sales-partner/components/AddUpdateSalesPartner';
import SalesPersonMain from 'src/features/sales/pages/sales-person/SalesPersonMain';
import AddUpdateSalesPerson from 'src/features/sales/pages/sales-person/components/AddUpdateSalesPerson';
import SellingSettingsMain from 'src/features/sales/pages/selling-settings/SellingSettingsMain';
import AddUpdateSalesCharges from 'src/features/sales/pages/sales-taxes-and-charges-template/AddUpdateSalesCharges';
import SalesChargesAndTaxesTemplate from 'src/features/sales/pages/sales-taxes-and-charges-template';
import TerritoryMain from 'src/features/sales/pages/territory/TerritoryMain';
import AddUpdateTerritory from 'src/features/sales/pages/territory/components/AddUpdateTerritory';
import CampaignMain from 'src/features/sales/pages/campaign/CampaignMain';
import AddUpdateCampaign from 'src/features/sales/pages/campaign/components/AddUpdateCampaign';
import LeadSourceMain from 'src/features/sales/pages/lead-source/LeadSourceMain';
import AddUpdateLeadSource from 'src/features/sales/pages/lead-source/components/AddUpdateLeadSource';
import SalesAnalyticsMain from 'src/features/sales/pages/sales-analytics/SalesAnalyticsMain';
import SalesOrderAnalyticsMain from 'src/features/sales/pages/sales-order-analytics/SalesOrderAnalyticsMain';
import SalesOrderTrendsMain from 'src/features/sales/pages/sales-order-trends/SalesOrderTrendsMain';
import QuotationAnalyticsMain from 'src/features/sales/pages/quotation-analytics/QuotationAnalyticsMain';
import InactiveCustomersMain from 'src/features/sales/pages/inactive-customers/InactiveCustomersMain';
import SalesPersonWiseTransactionSummaryMain from 'src/features/sales/pages/sales-person-wise-transaction-summary/SalesPersonWiseTransactionSummaryMain';
import ItemWiseSalesHistoryMain from 'src/features/sales/pages/item-wise-sales-history/ItemWiseSalesHistoryMain';
import CustomerLedgerSummaryMain from 'src/features/accounts/pages/customer-ledger-summary/CustomerLedgerSummaryMain';
import SupplierLedgerSummaryMain from 'src/features/accounts/pages/supplier-ledger-summary/SupplierLedgerSummaryMain';
import PaymentEntryMain from 'src/features/accounts/pages/payment-entry/PaymentEntryMain';
import AddUpdatePaymentEntry from 'src/features/accounts/pages/payment-entry/components/AddUpdatePaymentEntry';
import PaymentRequestMain from 'src/features/accounts/pages/payment-request/PaymentRequestMain';
import PaymentReconciliationMain from 'src/features/accounts/pages/payment-reconciliation/PaymentReconciliationMain';
import AccountsReceivableMain from 'src/features/accounts/pages/accounts-receivable/AccountsReceivableMain';
import AccountsReceivableSummaryMain from 'src/features/accounts/pages/accounts-receivable-summary/AccountsReceivableSummaryMain';
import SalesRegisterMain from 'src/features/accounts/pages/sales-register/SalesRegisterMain';
import ItemWiseSalesRegisterMain from 'src/features/accounts/pages/item-wise-sales-register/ItemWiseSalesRegisterMain';
import DeliveredItemsToBeBilledMain from 'src/features/accounts/pages/delivered-items-to-be-billed/DeliveredItemsToBeBilledMain';
import AccountsPayableMain from 'src/features/accounts/pages/accounts-payable/AccountsPayableMain';
import AccountsPayableSummaryMain from 'src/features/accounts/pages/accounts-payable-summary/AccountsPayableSummaryMain';
import PurchaseRegisterMain from 'src/features/accounts/pages/purchase-register/PurchaseRegisterMain';
import ItemWisePurchaseRegisterMain from 'src/features/accounts/pages/item-wise-purchase-register/ItemWisePurchaseRegisterMain';
import ReceivedItemsToBeBilledMain from 'src/features/accounts/pages/received-items-to-be-billed/ReceivedItemsToBeBilledMain';
import PurchaseOrderAnalysisMain from 'src/features/purchases/pages/purchase-order-analysis/PurchaseOrderAnalysisMain';
import TrialBalanceMain from 'src/features/accounts/pages/trial-balance/TrialBalanceMain';
import ProfitAndLossMain from 'src/features/accounts/pages/profit-and-loss/ProfitAndLossMain';
import BalanceSheetMain from 'src/features/accounts/pages/balance-sheet/BalanceSheetMain';
import CashFlowMain from 'src/features/accounts/pages/cash-flow/CashFlowMain';
import ConsolidatedFinancialStatementMain from 'src/features/accounts/pages/consolidated-financial-statement/ConsolidatedFinancialStatementMain';
import AssetsDashboard from 'src/features/accounts/assets/AssetsDashboard';
import AssetsMain from 'src/features/accounts/assets/assets/AssetsMain';
import AddUpdateAsset from 'src/features/accounts/assets/assets/components/AddUpdateAsset';
import LocationMain from 'src/features/accounts/assets/locations/LocationMain';
import AddUpdateLocation from 'src/features/accounts/assets/locations/components/AddUpdateLocation';
import AssetsCategoryMain from 'src/features/accounts/assets/asset-category/AssetsCategoryMain';
import AddUpdateAssetCategory from 'src/features/accounts/assets/asset-category/components/AddUpdateAssetCategory';
import AssetsMomentMain from 'src/features/accounts/assets/asset-movement/AssetsMomentMain';
import AddUpdateAssetMovement from 'src/features/accounts/assets/asset-movement/components/AddUpdateAssetMovement';
import AssetMaintenanceTeamMain from 'src/features/accounts/assets/asset-maintenance-team/AssetMaintenanceTeamMain';
import AddUpdateAssetMaintenanceTeam from 'src/features/accounts/assets/asset-maintenance-team/components/AddUpdateAssetMaintenanceTeam';
import AssetMaintenanceMain from 'src/features/accounts/assets/asset-maintenance/AssetMaintenanceMain';
import AddUpdateAssetMaintenance from 'src/features/accounts/assets/asset-maintenance/components/AddUpdateAssetMaintenance';
import AddUpdateAssetsMaintenanceLogs from 'src/features/accounts/assets/assets-maintenance-logs/components/AddUpdateAssetsMaintenanceLogs';
import AssetsMaintenanceLogsMain from 'src/features/accounts/assets/assets-maintenance-logs/AssetsMaintenanceLogsMain';
import ValueAdjustmentMain from 'src/features/accounts/assets/assets-value-adjustment/ValueAdjustmentMain';
import AddUpdateValueAdjustment from 'src/features/accounts/assets/assets-value-adjustment/components/AddUpdateValueAdjustment';
import AssetsRepairMain from 'src/features/accounts/assets/asset-repair/AssetsRepairMain';
import AddUpdateAssetRepair from 'src/features/accounts/assets/asset-repair/components/AddUpdateAssetRepair';
import AssetsCapitalizationMain from 'src/features/accounts/assets/asset-capitalize/AssetsCapitalizationMain';
import AddUpdateAssetCapitalization from 'src/features/accounts/assets/asset-capitalize/components/AddUpdateAssetCapitalization';
import AssetDepreciationLedgerMain from 'src/features/accounts/assets/asset-depreciation-ledger/AssetDepreciationLedgerMain';
import AssetsDepreciationsAndBalancesMain from 'src/features/accounts/assets/assets-depreciations-and-balances/AssetsDepreciationsAndBalancesMain';
import BudgetMain from 'src/features/accounts/pages/budget/BudgetMain';
import AddUpdateBudget from 'src/features/accounts/pages/budget/components/AddUpdateBudget';
import AddIntoBudget from 'src/features/accounts/pages/budget/components/AddIntoBudget';
import MonthlyDistributionMain from 'src/features/accounts/pages/monthly-distribution/MonthlyDistributionMain';
import AddUpdateMonthlyDistribution from 'src/features/accounts/pages/monthly-distribution/components/AddUpdateMonthlyDistribution';

import SalesReturnMain from 'src/features/sales/pages/sales-return';
import AddUpdateSalesReturn from 'src/features/sales/pages/sales-return/components/AddUpdateSalesReturn';
import PricingReturn from 'src/features/purchases/pages/purchase-orders/purchase-return';
import AddUpdatePurchaseReturn from 'src/features/purchases/pages/purchase-orders/purchase-return/components/AddUpdatePurchaseReturn';
import ClinicalDoctorCalendar from 'src/features/clinical/clinical-doctor-calendar';
import AppointmentCancellation from 'src/features/reports/components/appointment-reports/appointment-cancellation/AppointmentCancellation';
import AppointmenDailyReport from 'src/features/reports/components/appointment-reports/appointment-daily-report/AppointmenDailyReport';
import AllAppointmenReport from 'src/features/reports/components/appointment-reports/all-appointment-report/AllAppointmenReport';
import AppointmentAnalytics from 'src/features/reports/components/appointment-reports/appointment-analytics/AppointmentAnalytics.jsx';
import NewApptDashboard from 'src/features/schedules/new-appointments';
import AppointmentDashboard from 'src/features/schedules/pages/appointments/AppointmentDashboard';
import WaitingAppointmentMain from 'src/features/schedules/waiting';
import PatientDemographics from 'src/features/reports/components/patient-reports/patient-demographics/PatientDemographics';
import CustomersGroupMain from 'src/features/sales/pages/customer-groups/CustomersGroupMain';
import AddUpdateCustomerGroup from 'src/features/sales/pages/customer-groups/components/AddUpdateCustomerGroup';

import PayerMain from 'src/features/insurance/pages/insurance/PayerMain';

import CreditMain from 'src/features/insurance/pages/credits/CreditMain';
import AddUpdateCredit from 'src/features/insurance/pages/credits/components/AddUpdateCredit';

import PackageRefundReport from 'src/features/reports/components/package-report/package-refund-summary/PackageRefundReport';
import AddUpdateInvoice from 'src/features/billing-new/invoices/add-update-invoice';
import AppointmentGenSettingsMain from 'src/features/tabebek-settings/appointment-gen-settings';
import ServiceOrderWhatsAppApprovePrint from 'src/features/billing-new/billing-prints/service-order-prints/ServiceOrderWhatsAppApprovePrint';
import ServiceOrderWhatsAppDraftPrint from 'src/features/billing-new/billing-prints/service-order-prints/ServiceOrderWhatsAppDraftPrint';
import InvoiceWhatsAppCashPrint from 'src/features/billing/blocks/invoicesPrintFormates/InvoiceWhatsAppCashPrint';
import ReceiptWhatsAppCashPrint from 'src/features/billing/blocks/invoicesPrintFormates/ReceiptWhatsAppCashPrint';
import LaboratoryDashboard from 'src/features/laboratory/LaboratoryDashboard';
import LabTestMain from 'src/features/laboratory/lab-test';
import PatientStatusReport from 'src/features/reports/components/patient-reports/patient-status-report/PatientStatusReport';
import SampleTypeMain from 'src/features/laboratory/sample-type';
import UnitTypeMain from 'src/features/laboratory/unit-type';
import LoincCodeMain from 'src/features/laboratory/loinc-code';
import SpecimenMain from 'src/features/laboratory/specimen';
import SpecimenStorageMain from 'src/features/laboratory/specimen-storage';
import AddUpdateReferral from 'src/features/schedules/pages/appointments/components/utils/appt-referrals/AddUpdateReferral';
import AddUpdateTreatmentFormMain from 'src/features/forms/pages/treatment-notes-templates/add-update-treatment-template';
import PackageRpt from 'src/features/reports/components/package-report/Package-summary/PackageRpt';
import InvestigationMain from 'src/features/laboratory/investigation';
import AddEditInvestigation from 'src/features/laboratory/investigation/AddEditInvestigation';
import AddUpdateAppt from 'src/features/schedules/add-update-appt';
import PatientAuthentication from 'src/pages/PatientAuthentication';
import PatientAuthOutlet from 'src/outlet/PatientAuthOutlet';
import PatientRegister from 'src/patient-portal/features/authentication/PatientRegister';
import PatientResetPassword from 'src/patient-portal/features/authentication/PatientResetPassword';

import PatientPortalOutlet from 'src/outlet/PatientPortalOutlet';
import PatientGeneralApp from 'src/patient-portal/features/general-app';

import PatientAppointmentsMain from 'src/patient-portal/features/appointments/PatientAppointmentsMain';
import InvoiceMain from 'src/patient-portal/features/invoices';
import ViewCashInvoice from 'src/patient-portal/features/invoices/pt-cash-invoice-view';
import PaymentMain from 'src/patient-portal/features/payments';
import PtViewSimplePayment from 'src/patient-portal/features/payments/pt-simple-payment';
import Chat from 'src/pages/chat';
import ChatOutlet from 'src/outlet/ChatOutlet';
import PatientServiceOrderMain from 'src/patient-portal/features/service-order';

import TabebekApplicationNotificationMain from 'src/features/tabebek-settings/tabebek-application-settings';

import ReScheduleAppt from 'src/features/schedules/re-schedule-appt';

import GeneralSettingsMain from 'src/features/tabebek-settings/gernal-settings';
import EmailSettingsMain from 'src/features/tabebek-settings/communications/emails';
import SMSSettingsMain from 'src/features/tabebek-settings/communications/sms';
// import Meetings from 'src/Meetings';

import PatientBalanceRpt from 'src/features/reports/components/patient-reports/patient-balance/PatientBalanceRpt';
import PatientBalanceTwoRpt from 'src/features/reports/components/patient-reports/patient-balance-2/PatientBalanceTwoRpt';

import CompanyProfileMain from 'src/features/comapny-profile/components';
import PortalNotificationSettings from 'src/features/tabebek-settings/notification-settings';
import LandingPage from 'src/pages/LandingPage';
import {
  AttendanceCertificateForm,
  ConsentSignatureForm,
  ConsentSignatureFormPrint,
} from 'src/components/_external-pages';
import ThankYouPage from 'src/components/_external-pages/ThankYouPage';
import NotificationOutlet from 'src/outlet/NotificationOutlet';
import Notifications from 'src/pages/Notifications';
import AutoLogout from 'src/features/authentication/AutoLogout';
import OffersOutlet from 'src/outlet/OffersOutlet';
import OffersMain from 'src/features/Inventory/pages/offers/OffersMain';
import AddUpdateOffer from 'src/features/Inventory/pages/offers/add-update-offers/offer-detail/AddUpdatePackage';
import PatientPassword from 'src/patient-portal/features/authentication/PatientPassword';
import AdminPassword from 'src/features/authentication/AdminPassword';
import PaymentTermsNew from 'src/features/comapny-profile/components/payment-terms-new/PaymentTermsNew';
import ReminderProfileNew from 'src/features/comapny-profile/components/reminder-profile-new/ReminderProfileNew';
import AddTaxNew from 'src/features/comapny-profile/components/add-tax-new/AddTaxNew';
import GeneralLedgerMain from 'src/features/accounts/pages/journal-ledger';
import PublicProfile from 'src/pages/Profile';
import TabebekPortalApplicationNotificationMain from 'src/features/tabebek-settings/tabebek-application-portal-settings';
import TabebekPatientSettingsMain from 'src/features/tabebek-settings/tabebek-patient-settings/TabebekPatientSettingsMain';
import TabebekUserSettingsMain from 'src/features/tabebek-settings/tabebek-user-settings/TabebekUserSettingsMain';
import TabebekIntegerationsSettingsMain from 'src/features/tabebek-settings/tabebek-integerations-settings';
import AttForm from 'src/components/_external-pages/attendance-certificate/AttForm';
import Proformas from 'src/features/billing-new/proforma-invoices';
import BulkAttForm from 'src/features/schedules/pages/bulk-appointments/completed-bulk-apts/bulk-attendance-forms/BulkAttForm';
import UserDashboard from 'src/pages/UserDashboard';
import AddPendingBulk from 'src/features/schedules/pages/bulk-appointments/pending-bulk-apts/add-bulk/AddPendingBulk';
import UpdateCompletedBulk from 'src/features/schedules/pages/bulk-appointments/completed-bulk-apts/update-bulk/UpdateCompletedBulk';
import TemplateSignatureForm from 'src/components/_external-pages/template-form/templateSignatureForm';
import AlEtihadReport from 'src/features/reports/components/insuranceCompanyReports/al-etihad-report/AlEtihadReport';
import PatientFiles from 'src/features/reports/components/patient-reports/patient-files/PatientFiles';
import PurchaseBill from 'src/features/purchases/pages/purchase-orders/purchase-bill';
import PurchaseReceipt from 'src/features/purchases/pages/purchase-orders/purchase-receipt';
import AddUpdatePurchaseBill from 'src/features/purchases/pages/purchase-orders/purchase-bill/components/AddUpdatePurchaseBill';
import AddUpdatePurchaseReceipt from 'src/features/purchases/pages/purchase-orders/purchase-receipt/components/AddUpdatePurchaseReceipt';
import AppointmentReferrals from 'src/features/tabebek-settings/appointment-referrals';
import InsuranceReport from 'src/features/reports/components/insurance-report/InsuranceReport';
import PatientReferralsRpt from 'src/features/reports/components/practitioner-reports/patient-referrals/PatientReferralsRpt';
import ExternalReferralsReport from 'src/features/reports/components/practitioner-reports/external-referrals/ExternalReferralsReport';
import FormAppointmentTemplate from 'src/components/_external-pages/template-form/FormAppointmentTemplate';
import ReceiptPaymentList from 'src/features/reports/components/billing-reports/receipt-payment-summary/ReceiptPaymentList';
import InvoiceSummaryReport from 'src/features/reports/components/billing-reports/invoice-summary-report/InvoiceSummaryReportList';
import InvoiceSummaryReportList from 'src/features/reports/components/billing-reports/invoice-summary-report/InvoiceSummaryReportList';
import TreatmentNotesMyTemplatesMain from 'src/features/forms/pages/treatment-notes-my-templates';
import CreditNote from 'src/features/billing-new/credit-notes';
import TemplatePDFPreview from 'src/features/schedules/add-update-appt/appt-forms/appt-template-forms/PreviewTemplate/TemplatePDFPreview';
import DoctorDasboardMain from 'src/features/clinical/doctor-dashboard/DoctorDasboardMain';
import DoctorApptClinicReport from 'src/features/reports/components/patient-reports/doctor-appt-clinic-report/DoctorApptClinicReport';
import PractitionerCccupancyReport from 'src/features/reports/components/practitioner-reports/practitioner-occupancy-report/PractitionerCccupancyReport';
import Eligibility from 'src/pages/Eligibility';
import Preauthorization from 'src/pages/Preauthorization';
import EligibilityCheckForm from 'src/features/insurance/pages/nphies/eligibility/components/EligibilityCheckForm';
const Meetings = React.lazy(() => import('src/Meetings'));
// import AddUpdateVendorsGroup from 'src/features/purchases/pages/vendor-groups/components/AddupdateVendorsGroup';
import { GetPatientSettings } from 'src/features/business-unit/business-unit-profile/config/BusinessUnitApi';
import CashInvPrintIcon from 'src/features/billing-new/invoices/invoice-print-actions/CashInvPrintIcon';

const MainRoutes = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const dataFetchedRef = useRef(false);
  const pathRef = useRef();
  // const token = localStorage.getItem('bearerToken');
  const token = localStorage.getItem('bearerToken');
  const { apptModal } = useSelector((state) => state.AddUpdateApptSlice);
  const { isReschModal } = useSelector((state) => state.RescheduleApptSlice);
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { patientRequiredFieldsSett } = useSelector((state) => state.BusinessUnitProfileSlice);
  const { pathname } = useLocation();
  // console.log({ pathname, token, userData });

  // console.log(roleHasPermissionList);

  useEffect(() => {
    if (dataFetchedRef.current) return;
    dataFetchedRef.current = true;
    if (userData?.id && logedinBusinessunitList?.length === 0) {
      dispatch(GetLogedinBusinessUnits(userData?.id));
    }
    if (userData?.id && patientRequiredFieldsSett?.length === 0) {
      dispatch(
        GetPatientSettings({
          keyword: 'required_field',
        })
      );
    }
  }, []);

  // useEffect(() => {
  //   if (!token) {
  //     navigate('/auth/sign-in');
  //   } else if ((pathname === '/' || pathname === '/auth/sign-in') && token) {
  //     navigate('/dashboard');
  //   }
  // }, []);

  return (
    <>
      {/* Prevent AutoLogout on login route */}
      {/* {(pathname !== '/' || pathname !== '/password') && <AutoLogout />} */}
      <Routes>
        {/* home */}
        {/* <Route path="/" element={<LandingPage />} /> */}
        {/* <Route path="/" element={<LandingPageOutlet />}>
        </Route> */}

        <Route path="/" element={<Authentication />} />
        <Route path="/password" element={<AdminPassword />} />
        <Route path="/two-factor-auth" element={<TwoFactorAuthentication />} />
        <Route path="patient-auth" element={<PatientAuthOutlet />}>
          <Route path="sign-in" element={<PatientAuthentication />} />
          <Route path="password/:id" element={<PatientPassword />} />
          <Route path="register" element={<PatientRegister />} />
          <Route path="reset-password" element={<PatientResetPassword />} />
          <Route path="meeting/:id" element={<Meetings />} />
        </Route>

        <Route path="patient-portal" element={<PatientPortalOutlet />}>
          <Route path="app" element={<PatientGeneralApp />} />
          <Route path="appointments" element={<PatientAppointmentsMain />} />
          <Route path="invoices" element={<InvoiceMain />} />
          <Route path="invoices/view-invoice/:id" element={<ViewCashInvoice />} />
          <Route path="payments" element={<PaymentMain />} />
          <Route path="payments/view/:id" element={<PtViewSimplePayment />} />
          <Route path="service-order" element={<PatientServiceOrderMain />} />
        </Route>

        {/* pdf */}
        <Route path="view-preauth/:id" element={<MyDocument />} />
        <Route path="view-ucaf/:id" element={<CompletedUcaf />} />
        <Route path="eligilibility-view/:id" element={<EligilibilityPrint />} />
        <Route path="cf" element={<ConsentSignatureForm />} />
        <Route path="attendance-certificate" element={<AttForm />} />
        <Route path="bulk-attendance-certificate" element={<BulkAttForm />} />
        <Route path="thank-you" element={<ThankYouPage />} />
        <Route path="test" element={<TestingPdf />} />
        <Route path="template-certificate" element={<TemplateSignatureForm />} />
        <Route path="form-appointment-template" element={<FormAppointmentTemplate />} />
        <Route path="preview-template-form/:id" element={<TemplatePDFPreview />} />

        {/* whats app routes are starting over here */}
        <Route path="so-draft/:id" element={<ServiceOrderWhatsAppDraftPrint />} />
        <Route path="service-order/:id" element={<ServiceOrderWhatsAppApprovePrint />} />
        <Route path="payment/:id" element={<ReceiptWhatsAppCashPrint />} />
        <Route path="service-order-payment/:id" element={<ReceiptWhatsAppCashPrint />} />
        <Route path="invoice/:id" element={<InvoiceWhatsAppCashPrint />} />
        {/* whats app routes are ending over here */}
        {/* invoice print routes */}
        <Route path="invoice/draft/:id" element={<CashInvPrintIcon />} />
        <Route path="invoice/approved/:id" element={<CashInvPrintIcon />} />
        {/* end invoice print routes */}

        {/* auth routes */}
        <Route path="auth" element={<AuthOutlet />}>
          <Route path="sign-in" element={<Authentication />} />
          <Route path="register" element={<Register />} />
          <Route path="forgot-password" element={<ForgotPassword />} />

          <Route path="meeting/:id" element={<Meetings />} />
        </Route>

        {/* forms route */}
        <Route element={<RequireAuth allowedPermissions={roleHasPermissionList?.forms_module} />}>
          <Route path="forms" element={<Forms />} />
          <Route path="forms" element={<FormsOutlet />}>
            <Route path="treatment-note-templates" element={<TreatmentNotesTemplatesMain />} />
            <Route path="patient-form-templates" element={<PatientFormsTemplatesMain />} />
            <Route path="Add-treatement-note" element={<AddUpdateTreatmentFormMain />} />
            <Route path="update-treatement-note/:id" element={<AddUpdateTreatmentFormMain />} />
            <Route path="consent-forms" element={<ConsentFormsMain />} />
            <Route path="add-update-consent-forms" element={<AddConsentMain />} />
            <Route path="add-update-consent-forms/:id" element={<AddConsentMain />} />
            <Route path="treatment-note-my-templates" element={<TreatmentNotesMyTemplatesMain />} />
          </Route>
        </Route>

        {/* dashboard route */}
        <Route element={<RequireAuth allowedPermissions={{ view: true }} />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="dashboard" element={<DashboardOutlet />}></Route>
          <Route path="/doctor-dashboard" element={<DoctorDasboardMain />} />
        </Route>

        <Route element={<RequireAuth allowedPermissions={{ view: true }} />}>
          <Route path="profile" element={<PublicProfile />} />
          <Route path="user-dashboard" element={<UserDashboard />} />
        </Route>

        {/* Company route */}
        <Route element={<RequireAuth allowedPermissions={roleHasPermissionList?.organization} />}>
          <Route path="settings" element={<Settings />} />
        </Route>

        <Route element={<RequireAuth allowedPermissions={roleHasPermissionList?.organization} />}>
          <Route path="company" element={<Company />} />
          <Route path="company" element={<CompanyOutlet />}>
            {/* <Route path="company/view" element={<ProfileView />} /> */}
            {roleHasPermissionList?.organization?.edit && <Route path="update/:id" element={<CompanyProfileMain />} />}
          </Route>
        </Route>

        {/* business unit route */}
        <Route element={<RequireAuth allowedPermissions={roleHasPermissionList?.business_unit} />}>
          <Route path="business-unit" element={<BusinessUnit />} />
          <Route path="business-unit" element={<BusinessUnitOutlet />}>
            <Route path="create" element={<UpdateBusinessUnit />} />
            <Route path="update/:id" element={<UpdateBusinessUnit />} />
          </Route>
        </Route>

        {/* @Users */}
        <Route element={<RequireAuth allowedPermissions={roleHasPermissionList?.users} />}>
          {/* <Route path="users" element={<UsersOutlet />} /> */}
          <Route path="users" element={<Users />} />
          <Route path="users" element={<UsersOutlet />}>
            <Route path="create" element={<AddUpdateNewUser />} />
            <Route path="update/:id" element={<AddUpdateNewUser />} />

            {/* @Roles */}
            {/* <Route path="roles" element={<RolesOutlet />} /> */}
            <Route path="roles" element={<Roles />} />
            <Route path="roles" element={<RolesOutlet />}>
              <Route path="create" element={<AddNewRole />} />
              <Route path="update/:id" element={<AddNewRole />} />
            </Route>
          </Route>
        </Route>

        {/* @Tax */}
        <Route element={<RequireAuth allowedPermissions={roleHasPermissionList?.taxes} />}>
          {/* <Route path="tax" element={<AddTax />} /> */}
          <Route path="tax" element={<AddTaxNew />} />
        </Route>

        {/* @Payment terms */}
        <Route element={<RequireAuth allowedPermissions={roleHasPermissionList?.payment_terms} />}>
          {/* <Route path="payment-terms" element={<PaymentTerms />} /> */}
          <Route path="payment-terms" element={<PaymentTermsNew />} />
        </Route>

        {/* @Reminder profileF */}
        <Route element={<RequireAuth allowedPermissions={roleHasPermissionList?.reminder_profile} />}>
          {/* <Route path="reminder-profile" element={<ReminderProfile />} /> */}
          <Route path="reminder-profile" element={<ReminderProfileNew />} />
        </Route>

        {/* @services classifications */}
        <Route element={<RequireAuth allowedPermissions={roleHasPermissionList?.services} />}>
          <Route path="classifications" element={<ClassificationMain />} />
          <Route path="classifications" element={<ClassificationOutlet />}>
            <Route path="list" element={<ClassificationMain />} />
            <Route path="create" element={<AddUpdateClassification />} />
            <Route path="update/:id" element={<AddUpdateClassification />} />
          </Route>
        </Route>

        {/* @services speciality */}
        <Route element={<RequireAuth allowedPermissions={roleHasPermissionList?.services} />}>
          <Route path="speciality" element={<SpecialityMain />} />
          <Route path="speciality" element={<SpecialityOutlet />}>
            <Route path="list" element={<SpecialityMain />} />
          </Route>
        </Route>

        {/* @services */}
        <Route element={<RequireAuth allowedPermissions={roleHasPermissionList?.services} />}>
          <Route path="services" element={<InventoryDashboard />} />
          <Route path="services" element={<ServicesOutlet />}>
            <Route path="list" element={<ServicesMain />} />
            <Route path="create" element={<AddUpdateService />} />
            <Route path="update/:id" element={<AddUpdateService />} />
            <Route path="inventory-setting" element={<InventorySetting />} />
            {/* <Route path="stock-transaction" element={<StockTransactions />} />
            <Route path="stock-transaction/add" element={<StockTransactions />} /> */}
            <Route path="stock-transaction" element={<>StockTransactions</>} />
            <Route path="stock-transaction/add" element={<>StockTransactions</>} />
            <Route path="stock-entry" element={<StockEntryMain />} />
            <Route path="stock-entry/add" element={<AddEditStock isAdd={true} />} />
            <Route path="stock-entry/:id" element={<AddEditStock isAdd={false} />} />

            {/* @packages */}
            <Route path="packages" element={<PackagesOutlet />}>
              <Route path="list" element={<PackagesMain />} />
              <Route path="list/create" element={<AddUpdatePackage />} />
              <Route path="update/:id" element={<AddUpdatePackage />} />
            </Route>
            <Route path="offers" element={<OffersOutlet />}>
              <Route path="list" element={<OffersMain />} />
              <Route path="create" element={<AddUpdateOffer />} />
              <Route path="update/:id" element={<AddUpdateOffer />} />
            </Route>
            <Route path="categories" element={<Categories />} />
            <Route path="warehouse" element={<WarehouseMain />} />
            <Route path="unite-types" element={<UniteTypeMain />} />
            <Route path="product-add" element={<AddEditProduct />} />
            <Route path="product-edit/:id" element={<AddEditProduct />} />
            <Route path="products" element={<InventoryProductMain />} />
            <Route path="dashboard" element={<AccountDashboard />} />
          </Route>
        </Route>

        {/* @Products */}
        <Route element={<RequireAuth allowedPermissions={roleHasPermissionList?.business_unit} />}>
          <Route path="products" element={<Products />} />
          <Route path="products" element={<ProductsOutlet />}>
            <Route path="list" element={<ProductsMain />} />
            <Route path="products/create" element={<AddUpdateProducts />} />
            <Route path="products/update/:id" element={<AddUpdateProducts />} />
            <Route path="consumable-products/create" element={<AddUpdateConsumableProduct />} />
            <Route path="consumable-products/update/:id" element={<AddUpdateConsumableProduct />} />
            <Route path="finished-products/create" element={<AddUpdateFinishProduct />} />
            <Route path="finished-products/update/:id" element={<AddUpdateFinishProduct />} />
          </Route>
        </Route>

        {/* @Products Categories */}
        <Route element={<RequireAuth allowedPermissions={roleHasPermissionList?.business_unit} />}>
          <Route path="product-categories" element={<ProductCategories />} />
          <Route path="product-categories" element={<ProductCategoryOutlet />}></Route>
        </Route>

        {/* @Products unit types */}
        <Route element={<RequireAuth allowedPermissions={roleHasPermissionList?.business_unit} />}>
          <Route path="products-unit-type" element={<ProductUnitTypes />} />
          <Route path="products-unit-type" element={<ProductUnitTypesOutlet />}></Route>
        </Route>

        {/* @sales */}
        <Route element={<RequireAuth allowedPermissions={roleHasPermissionList?.customers} />}>
          <Route path="sales" element={<Sales />} />

          <Route path="customers" element={<Customers />} />
          <Route path="customer-groups" element={<CustomersGroupMain />} />
          <Route path="customer-groups-add" element={<AddUpdateCustomerGroup />} />
          <Route path="customer-groups-edit/:id" element={<AddUpdateCustomerGroup />} />
          <Route path="customers" element={<CustomersOutlet />}>
            <Route path="create" element={<AddUpdateCustomer />} />
            <Route path="update/:id" element={<AddUpdateCustomer />} />
            <Route path="view/:id" element={<CustomerView />} />
          </Route>

          <Route path="sales/quotations" element={<QuotationMain />} />
          <Route path="sales/quotations/add" element={<AddUpdateQuotation />} />
          <Route path="sales/quotations/:id" element={<AddUpdateQuotation />} />

          <Route path="sales/sales-order" element={<SalesOrderMain />} />
          <Route path="sales/sales-order/add" element={<AddUpdateSalesOrder />} />
          <Route path="sales/sales-order/:id" element={<AddUpdateSalesOrder />} />

          <Route path="sales/sales-invoices" element={<SalesInvoiceMain />} />
          <Route path="sales/sales-invoices/add" element={<AddUpdateSalesInvoice />} />
          <Route path="sales/sales-invoices/:id" element={<AddUpdateSalesInvoice />} />

          <Route path="sales/sales-credit-note/add" element={<AddUpdateSalesCreditNote />} />
          <Route path="sales/sales-credit-note/update/:id" element={<AddUpdateSalesCreditNote />} />
          <Route path="sales/sales-credit-note/view/:id" element={<AddUpdateSalesCreditNote />} />

          <Route path="sales/sales-return" element={<SalesReturnMain />} />
          <Route path="sales/sales-return/add" element={<AddUpdateSalesReturn />} />
          <Route path="sales/sales-return/:id" element={<AddUpdateSalesReturn />} />

          <Route path="sales/blanket-order" element={<BlanketOrderMain />} />
          <Route path="sales/blanket-order/add" element={<AddUpdateBlanketOrder />} />
          <Route path="sales/blanket-order/:id" element={<AddUpdateBlanketOrder />} />

          <Route path="sales/sales-partner" element={<SalesPartnerMain />} />
          <Route path="sales/sales-partner/add" element={<AddUpdateSalesPartner />} />
          <Route path="sales/sales-partner/:id" element={<AddUpdateSalesPartner />} />

          <Route path="sales/sales-person" element={<SalesPersonMain />} />
          <Route path="sales/sales-person/add" element={<AddUpdateSalesPerson />} />
          <Route path="sales/sales-person/:id" element={<AddUpdateSalesPerson />} />

          <Route path="sales/sales-taxes-and-charges-template" element={<SalesChargesAndTaxesTemplate />} />
          <Route path="sales/sales-taxes-and-charges-template/add" element={<AddUpdateSalesCharges />} />
          <Route path="sales/sales-taxes-and-charges-template/:id" element={<AddUpdateSalesPerson />} />

          <Route path="sales/Territory" element={<TerritoryMain />} />
          <Route path="sales/Territory/add" element={<AddUpdateTerritory />} />
          <Route path="sales/Territory/:id" element={<AddUpdateTerritory />} />

          <Route path="sales/campaign" element={<CampaignMain />} />
          <Route path="sales/campaign/add" element={<AddUpdateCampaign />} />
          <Route path="sales/campaign/:id" element={<AddUpdateCampaign />} />

          <Route path="sales/lead-source" element={<LeadSourceMain />} />
          <Route path="sales/lead-source/add" element={<AddUpdateLeadSource />} />
          <Route path="sales/lead-source/:id" element={<AddUpdateLeadSource />} />

          <Route path="sales/selling-settings" element={<SellingSettingsMain />} />

          <Route path="sales/sales-analytics" element={<SalesAnalyticsMain />} />
          <Route path="sales/sales-order-analytics" element={<SalesOrderAnalyticsMain />} />
          <Route path="sales/sales-order-trends" element={<SalesOrderTrendsMain />} />
          <Route path="sales/quotation-trends" element={<QuotationAnalyticsMain />} />
          <Route path="sales/inactive-customers" element={<InactiveCustomersMain />} />
          <Route
            path="sales/sales-person-wise-transaction-summary"
            element={<SalesPersonWiseTransactionSummaryMain />}
          />
          <Route path="sales/item-wise-sales-history" element={<ItemWiseSalesHistoryMain />} />
        </Route>

        {/* @insurance */}
        <Route element={<RequireAuth allowedPermissions={roleHasPermissionList?.insurance} />}>
          <Route path="insurance-dashboard" element={<Insurance />} />
          <Route path="credits" element={<CreditMain />} />
          <Route path="credit-add" element={<AddUpdateCredit />} />
          <Route path="credit-edit/:id" element={<AddUpdateCredit />} />
          <Route path="payers" element={<PayerMain />} />
          <Route path="payers-add" element={<AddUpdateInsurance />} />
          <Route path="payers-edit/:id" element={<AddUpdateInsurance />} />
          <Route path="nphies" element={<NphiesOutlet />}>
            <Route path="eligibility-list" element={<Eligibility />} />
            <Route path="eligibility-check" element={<EligibilityCheckForm />} />
            <Route path="preauthorization-list" element={<Preauthorization />} />
          </Route>
          <Route path="insurance" element={<InsuranceOutlet />}>
            <Route path="create" element={<AddUpdateInsurance />} />
            <Route path="update/:id" element={<AddUpdateInsurance />} />
            <Route path="view/:id" element={<CustomerView />} />

            <Route path="policy" element={<Policy />} />
            <Route path="policy" element={<PolicyOutlet />}>
              <Route path="create" element={<AddUpdatePolicy />} />
              <Route path="update/:id" element={<AddUpdatePolicy />} />
            </Route>
          </Route>
        </Route>

        {/* @patients */}
        <Route element={<RequireAuth allowedPermissions={roleHasPermissionList?.patient} />}>
          <Route path="patient" element={<Patients />} />
          <Route path="patient" element={<PatientsOutlet />}>
            <Route path="create" element={<AddUpdatePatient />} />
            <Route path="update-view/:id" element={<SinglePatientView />} />
            <Route path="update/:id" element={<AddUpdatePatient />} />
            <Route path="view/:id" element={<CustomerView />} />
          </Route>
        </Route>

        {/* @schedules */}

        {/* @Appointments */}
        <Route element={<RequireAuth allowedPermissions={roleHasPermissionList?.appointment} />}>
          {/* <Route path="new-appointment" element={<AppointmentDashboard />} /> */}
          <Route path="appointment" element={<NewApptDashboard />} />

          <Route path="appointment" element={<Appointments />} />
          <Route path="waiting-appointments" element={<WaitingAppointmentMain />} />
          {/* <Route path="new-appointment" element={<NewApptDashboard />} /> */}

          {/* <Route path="appointment-referrals" element={<AptReferrals />} />
          <Route path="appointment-referrals-add" element={<AddUpdateReferral />} />
          <Route path="appointment-referrals-update/:id" element={<AddUpdateReferral />} /> */}
          {/* <Route path="appointment-referrals-" element={<AddUpdateReferral />} /> */}

          <Route path="appointment-referrals" element={<AppointmentsOutlet />}>
            <Route path="" element={<AptReferrals />} />
            <Route path="add" element={<AddUpdateReferral />} />
            <Route path="update/:id" element={<AddUpdateReferral />} />
            <Route path="view/:id" element={<AddUpdateReferral />} />
          </Route>

          <Route path="appointment" element={<AppointmentsOutlet />}>
            <Route path="create" element={<AddUpdatePatient />} />
            <Route path="update/:id" element={<AddUpdatePatient />} />
            <Route path="view/:id" element={<CustomerView />} />
          </Route>
        </Route>

        {/* @Bulk Appointments */}
        <Route element={<RequireAuth allowedPermissions={roleHasPermissionList?.appointment} />}>
          <Route path="bulk-appointment" element={<BulkAppointments />} />
          <Route path="bulk-appointment-create" element={<AddPendingBulk />} />
          <Route path="bulk-appointment-update" element={<UpdateCompletedBulk />} />
          <Route path="bulk-appointment" element={<BulkAppointmentsOutlet />}>
            <Route path="create" element={<AddUpdatePatient />} />
            <Route path="update/:id" element={<AddUpdatePatient />} />
            <Route path="view/:id" element={<CustomerView />} />
          </Route>
        </Route>

        {/* @Appointments Classes */}
        <Route element={<RequireAuth allowedPermissions={roleHasPermissionList?.appointment} />}>
          <Route path="appointment-classes" element={<AppointmentClasses />} />
          <Route path="appointment-classes" element={<AppointmentClassesOutlet />}>
            <Route path="create" element={<AddUpdateApptClass />} />
            <Route path="update/:id" element={<AddUpdateApptClass />} />
            <Route path="update/:id" element={<AddUpdateApptClass />} />
            <Route path="view/:id" element={<AddUpdateApptClass />} />
            {/* <Route path="view/:id" element={<CustomerView />} /> */}
          </Route>
        </Route>

        {/* @Billing & collections */}
        <Route element={<RequireAuth allowedPermissions={roleHasPermissionList?.billings} />}>
          <Route path="billing" element={<Billing />} />
          <Route path="billing" element={<BillingOutlet />}>
            <Route path="service-orders" element={<ServiceOrders />} />
            <Route path="add-service-order" element={<AddUpdateServiceOrder />} />
            <Route path="update-service-order/:id" element={<AddUpdateServiceOrder />} />
            <Route path="view-service-order/:id" element={<AddUpdateServiceOrder />} />

            <Route path="delivery-notes" element={<DeliveryNotes />} />
            <Route path="add-delivery-note" element={<AddUpdateDeliveryNote />} />
            <Route path="update-delivery-note/:id" element={<AddUpdateDeliveryNote />} />
            <Route path="view-delivery-note" element={<AddUpdateDeliveryNote />} />

            <Route path="invoices" element={<Invoices />} />
            {/* invoice new routes */}
            <Route path="invoices/add-invoice" element={<AddUpdateInvoice />} />
            <Route path="invoices/update-invoice/:id" element={<AddUpdateInvoice />} />
            <Route path="invoices/update-invoice" element={<AddUpdateInvoice />} />
            <Route path="invoices/view-invoice/:id" element={<AddUpdateInvoice />} />

            {/* <Route path="invoice/create-credit-invoice" element={<CreateCreditInvoice />} /> */}
            <Route path="invoice/update-credit-invoice/:id" element={<UpdateCreditInvoice />} />
            {/* <Route path="invoice/create-insurance-invoice" element={<CreateInsuranceInvoice />} /> */}
            <Route path="invoice/update-insurance-invoice/:id" element={<UpdateInsuranceInvoice />} />

            <Route path="proformas" element={<Proformas />} />
            <Route path="performa/create-simple-invoice" element={<AddSimpleInvoice />} />
            <Route path="performa/update-simple-invoice/:id" element={<AddSimpleInvoice />} />

            <Route path="receipts" element={<Receipts />} />
            <Route path="receipts/create-receipts" element={<AddReceipt />} />
            <Route path="receipts/draft-receipt/:id" element={<AddReceipt />} />
            {/* receipt from service order */}
            <Route path="receipts/service-order-payment" element={<AddUpdateServiceOrderPayment />} />
            <Route path="receipts/service-order-payment/:id" element={<AddUpdateServiceOrderPayment />} />

            {/* receipt from simple */}
            <Route path="receipts/simple-payment" element={<AddUpdateSimplePayment />} />
            <Route path="receipts/simple-payment/:id" element={<AddUpdateSimplePayment />} />

            <Route path="credit-notes" element={<CreditNotes />} />
            <Route path="credit-note/create-credit-note" element={<CreditNote />} />
            <Route path="credit-note/update-credit-note/:id" element={<CreditNote />} />
            <Route path="credit-note/view-credit-note/:id" element={<CreditNote />} />
            <Route path="credit-note/update-aewsr" element={<AddupdateCreditNote />} />
          </Route>
        </Route>

        {/* @Approvals */}
        <Route element={<RequireAuth allowedPermissions={roleHasPermissionList?.approvals} />}>
          <Route path="approvals" element={<Appprovals />} />
          <Route path="approvals" element={<ApprovalsOutlet />}>
            <Route path="update/:id" element={<AddUpdatePatient />} />
            <Route path="view/:id" element={<CustomerView />} />
          </Route>
          <Route path="ucaf" element={<UcafMedicalForm />} />
        </Route>

        {/* @Clinical */}
        <Route element={<RequireAuth allowedPermissions={roleHasPermissionList?.clinical_module} />}>
          <Route path="clinical" element={<Clinical />} />
          <Route path="clinical" element={<ClinicalOutlet />}>
            <Route path="patient-view/:id/:id" element={<ClinicalDashboard />} />
            <Route path="demo-body-chart" element={<BodyChart />} />
            <Route path="doctor-calendar" element={<ClinicalDoctorCalendar />} />
          </Route>

          {/* <Route path="invoice/create-invoice" element={<UpdateCashInvoice />} /> */}
        </Route>

        {/* @Reports */}
        <Route element={<RequireAuth allowedPermissions={roleHasPermissionList?.reports} />}>
          <Route path="reports" element={<Reports />} />
          <Route path="reports" element={<ReportsOutlet />}>
            <Route path="approval-summary" element={<ApprovalReport />} />
            <Route path="daily-cash-collection-summary" element={<CashCollectionReport />} />
            <Route path="package-summary" element={<PackageRpt />} />
            <Route path="package-assignment" element={<PackageAssignment />} />
            <Route path="package-refund-summary" element={<PackageRefundReport />} />
            <Route path="credit-company-invoice-summary" element={<CreditInvoiceReport />} />
            <Route path="scheduled-booked-summary" element={<ScheduledBookedReport />} />
            <Route path="appointment-summary" element={<AppointmentReport />} />
            <Route path="appointment-cancellation" element={<AppointmentCancellation />} />
            <Route path="appointment-daily-summary" element={<AppointmenDailyReport />} />
            <Route path="all-appointment-summary" element={<AllAppointmenReport />} />
            <Route path="appointments-analytics" element={<AppointmentAnalytics />} />
            <Route path="receipt-payment-summary" element={<ReceiptPaymentList />} />
            <Route path="invoice-summary" element={<InvoiceSummaryReportList />} />
            <Route path="patient-analysis-summary" element={<PatientAnalysisSummary />} />
            <Route path="insurance-summary" element={<InsuranceReport />} />
            <Route path="tawniya-insurance-summary" element={<TawuniyaReport />} />
            <Route path="bupa-insurance-summary" element={<BupaReport />} />
            <Route path="al-etihad-insurance-sumamry" element={<AlEtihadReport />} />
            <Route path="practitioner-referrals" element={<ExternalReferralsReport />} />
            <Route path="medgulf-insurance-summary" element={<MedgulfReport />} />
            <Route path="malath-insurance-summary" element={<MalathReport />} />
            <Route path="tcs-insurance-summary" element={<TcsReport />} />
            <Route path="next-care-health-summary" element={<NextCareHealthReport />} />
            <Route path="gig-insurance-summary" element={<GigReport />} />
            <Route path="daily-cash-summary" element={<CashSalesReport />} />
            <Route path="daily-insurance-summary" element={<InsuranceSalesReport />} />
            <Route path="aging-summary" element={<AgingReport />} />
            <Route path="invoice-service-sale-summary" element={<InvServiceSalesReport />} />
            <Route path="invoice-sale-summary" element={<InvSalesReport />} />
            <Route path="discount-summary" element={<DiscountReport />} />
            <Route path="sale-summary" element={<SalesReport />} />
            <Route path="monthly-sales-summary" element={<MonthlySalesReport />} />
            <Route path="incentive-summary" element={<IncentiveReport />} />
            <Route path="practitioner-sale-summary" element={<PractitionerSaleReport />} />
            <Route path="patient-clinic-summary" element={<PatientClinicNoteReport />} />
            <Route path="patient-referrals" element={<PatientReferralsRpt />} />
            <Route path="patient-demographics" element={<PatientDemographics />} />
            <Route path="patient-files" element={<PatientFiles />} />
            <Route path="patient-files/update/:id" element={<AddUpdatePatient />} />
            <Route path="patient-status-report" element={<PatientStatusReport />} />
            <Route path="patient-balance" element={<PatientBalanceRpt />} />
            <Route path="patient-balance-2" element={<PatientBalanceTwoRpt />} />
            <Route path="Patient-registration-summary" element={<PatientRegistrationSummary />} />
            <Route path="approval-sale-summary" element={<ApprovalSaleReport />} />
            <Route path="alrajhi-summary" element={<AlrajhiReport />} />
            <Route path="practitioner-appointment-clinic-summary" element={<DoctorApptClinicReport />} />
            <Route path="practitioner-occupancy-summary" element={<PractitionerCccupancyReport />} />
          </Route>
        </Route>

        {/* @ Integrations */}

        <Route element={<RequireAuth allowedPermissions={roleHasPermissionList?.business_unit} />}>
          <Route path="waseel-integration" element={<WaseelIntegration />} />
          <Route path="waseel-integration" element={<WaseelIntegrationOutlet />}>
            <Route path="check-eligibility" element={<ApprovalReport />} />
          </Route>
        </Route>

        {/* @Purchases */}
        <Route element={<RequireAuth allowedPermissions={roleHasPermissionList?.business_unit} />}>
          {/* Purchases vendors */}
          <Route path="buying" element={<Buying />} />
          <Route path="buying/material-request" element={<MaterialRequest />} />
          <Route path="buying/material-request/add" element={<AddUpdateMaterialRequest isViewOnly={false} />} />
          <Route path="buying/material-request/:id" element={<AddUpdateMaterialRequest isViewOnly={false} />} />
          <Route path="buying/material-request-view/:id" element={<AddUpdateMaterialRequest isViewOnly={true} />} />

          <Route path="buying/request-for-quotation" element={<RequestQuotation />} />
          <Route path="buying/request-for-quotation/add" element={<AddUpdateRequestQuotation isViewOnly={false} />} />
          <Route path="buying/request-for-quotation/:id" element={<AddUpdateRequestQuotation isViewOnly={false} />} />
          <Route
            path="buying/request-for-quotation-view/:id"
            element={<AddUpdateRequestQuotation isViewOnly={true} />}
          />

          <Route path="buying/vendor-quotations" element={<VendorQuotation />} />
          <Route path="buying/vendor-quotations" element={<VendorQuotation />} />
          <Route path="buying/vendor-quotations/:id" element={<AddUpdateVendorQuotation isViewOnly={false} />} />
          <Route path="buying/vendor-quotations/add" element={<AddUpdateVendorQuotation isViewOnly={false} />} />
          <Route path="buying/vendor-quotations-view/:id" element={<AddUpdateVendorQuotation isViewOnly={true} />} />

          <Route path="buying/purchase-orders" element={<PricingOrder />} />
          <Route path="buying/purchase-orders/add" element={<AddUpdatePurchaseOrder isViewOnly={false} />} />
          <Route path="buying/purchase-orders/:id" element={<AddUpdatePurchaseOrder isViewOnly={false} />} />
          <Route path="buying/purchase-orders-view/:id" element={<AddUpdatePurchaseOrder isViewOnly={true} />} />

          <Route path="buying/purchase-bill" element={<PurchaseBill />} />
          <Route path="buying/purchase-bill/add" element={<AddUpdatePurchaseBill isViewOnly={false} />} />
          <Route path="buying/purchase-bill/:id" element={<AddUpdatePurchaseBill isViewOnly={false} />} />
          <Route path="buying/purchase-view-bill/:id" element={<AddUpdatePurchaseBill isViewOnly={true} />} />

          <Route path="buying/purchase-receipt" element={<PurchaseReceipt />} />
          <Route path="buying/purchase-receipt/add" element={<AddUpdatePurchaseReceipt isViewOnly={false} />} />
          <Route path="buying/purchase-receipt/:id" element={<AddUpdatePurchaseReceipt isViewOnly={false} />} />
          <Route path="buying/purchase-view-receipt/:id" element={<AddUpdatePurchaseReceipt isViewOnly={true} />} />

          <Route path="buying/purchase-return" element={<PricingReturn />} />
          <Route path="buying/purchase-return/add" element={<AddUpdatePurchaseReturn />} />
          <Route path="buying/purchase-return/:id" element={<AddUpdatePurchaseReturn />} />

          <Route path="buying/purchase-invoices" element={<PricingInvoice />} />
          <Route path="buying/purchase-invoices/add" element={<AddUpdatePurchaseInvoice />} />
          <Route path="buying/purchase-invoices/:id" element={<AddUpdatePurchaseInvoice />} />

          <Route path="buying/settings" element={<BuyingSettings />} />
          <Route path="buying/purchase-taxes-and-charges-template" element={<PurchasesChargesAndTaxesTemplate />} />
          <Route path="buying/purchase-taxes-and-charges-template/add" element={<AddUpdatePurchaseCharges />} />
          <Route path="buying/purchase-taxes-and-charges-template/:id" element={<AddUpdatePurchaseCharges />} />

          <Route path="buying/purchase-order-analysis" element={<PurchaseOrderAnalysisMain />} />

          <Route path="buying/terms-and-conditions" element={<TermsAndConditionsMain />} />
          <Route path="buying/terms-and-conditions/add" element={<AddUpdateTermsAndConditions />} />
          <Route path="buying/terms-and-conditions/:id" element={<AddUpdateTermsAndConditions />} />

          <Route path="vendors" element={<Vendors />} />
          <Route path="vendors" element={<VendorsOutlet />}>
            <Route path="add-vendor" element={<AddupdateVendors />} />
            <Route path="update-vendor/:id" element={<AddupdateVendors />} />
          </Route>

          <Route path="vendors-groups" element={<VendorsGroupMain />} />
          <Route path="vendors-groups/add" element={<AddUpdateVendorsGroup />} />
          <Route path="vendors-groups/:id" element={<AddUpdateVendorsGroup />} />

          <Route path="contacts" element={<ContactMain />} />
          <Route path="contacts/add" element={<AddUpdateContact />} />
          <Route path="contacts/:id" element={<AddUpdateContact />} />

          <Route path="address" element={<AddressMain />} />
          <Route path="address/add" element={<AddUpdateAddress />} />
          <Route path="address/:id" element={<AddUpdateAddress />} />

          {/* purchased orders*/}
          <Route path="purchase-orders/:id" element={<PurchaseOrder />} />
          <Route path="purchase-orders" element={<PurchaseOrderOutlet />}>
            {/* <Route path="add-vendor-quatation" element={<AddupdateVendorQuotation />} />
            <Route path="update-vendor-quatation" element={<AddupdateVendorQuotation />} /> */}

            {/* <Route path="add-request-quatation" element={<AddupdateRequestQuatation />} /> */}
            {/* <Route path="update-request-quatation" element={<AddupdateRequestQuatation />} /> */}

            {/* <Route path="add-material-request" element={<AddupdateMaterialRequest />} />
            <Route path="update-material-request" element={<AddupdateMaterialRequest />} /> */}

            <Route path="add-purchase-orders" element={<AddupdatePurchaseOrder />} />
            <Route path="update-purchase-orders/:id" element={<AddupdatePurchaseOrder />} />
          </Route>

          {/* purchase bills */}
          <Route path="purchase-bills" element={<PurchaseBills />} />
          <Route path="purchase-bills" element={<PurchaseBillsOutlet />}>
            <Route path="add-purchase-bill" element={<AddUpdatePurchaseBills />} />
            <Route path="update-purchase-bill/:id" element={<AddupdateVendors />} />
          </Route>

          {/* vendor payments */}
          <Route path="vendor-payment" element={<VendorPayment />} />
          <Route path="vendor-payment" element={<VendorPaymentOutlet />}>
            <Route path="add-vendor-payment" element={<AddupdateVendorPayment />} />
            <Route path="update-vendor-payment/:id" element={<AddupdateVendorPayment />} />
          </Route>

          {/* accounts module */}
          <Route path="accounts" element={<Accounts />} />
          <Route path="accounts" element={<AccountOutlet />}>
            <Route path="chart-of-account" element={<ChartOfAccount />} />
            <Route path="accounts-levels" element={<AccountLevels />} />
            <Route path="accounts-tags" element={<AccountTags />} />
            <Route path="accounts-category" element={<AccountsCategory />} />
            <Route path="cost-center" element={<AccountCostCenter />} />
            <Route path="accounts-settings" element={<AccountSettings />} />
            <Route path="dimentions" element={<DimentionsIndex />} />
            <Route path="journal-entry" element={<JournalEntryMain />} />
            <Route path="journal-entry/add" element={<AddEditJournal isAdd={true} />} />
            <Route path="journal-entry/:id" element={<AddEditJournal isAdd={false} />} />
            <Route path="modes-of-payment/" element={<PaymentModes />} />
            <Route path="modes-of-payment/add" element={<AddUpdatePaymentMode />} />
            <Route path="modes-of-payment/:id" element={<AddUpdatePaymentMode />} />

            <Route path="customer-ledger-summary" element={<CustomerLedgerSummaryMain />} />
            <Route path="supplier-ledger-summary" element={<SupplierLedgerSummaryMain />} />
            <Route path="journal-ledger" element={<GeneralLedgerMain />} />

            <Route path="payment-entry" element={<PaymentEntryMain />} />
            <Route path="payment-entry/add" element={<AddUpdatePaymentEntry />} />
            <Route path="payment-entry/:id" element={<AddUpdatePaymentEntry />} />

            <Route path="payment-request" element={<PaymentRequestMain />} />
            <Route path="payment-reconciliation" element={<PaymentReconciliationMain />} />
            <Route path="accounts-receivable" element={<AccountsReceivableMain />} />
            <Route path="accounts-receivable-summary" element={<AccountsReceivableSummaryMain />} />
            <Route path="sales-register" element={<SalesRegisterMain />} />
            <Route path="item-wise-sales-register" element={<ItemWiseSalesRegisterMain />} />
            <Route path="delivered-item-to-be-billed" element={<DeliveredItemsToBeBilledMain />} />

            <Route path="accounts-payable" element={<AccountsPayableMain />} />
            <Route path="accounts-payable-summary" element={<AccountsPayableSummaryMain />} />
            <Route path="purchase-register" element={<PurchaseRegisterMain />} />
            <Route path="item-wise-purchase-register" element={<ItemWisePurchaseRegisterMain />} />
            <Route path="received-items-to-be-billed" element={<ReceivedItemsToBeBilledMain />} />

            <Route path="trial-balance" element={<TrialBalanceMain />} />
            <Route path="profit-and-loss-statement" element={<ProfitAndLossMain />} />
            <Route path="balance-sheet" element={<BalanceSheetMain />} />
            <Route path="cash-flow" element={<CashFlowMain />} />
            <Route path="consolidated-financial-statement" element={<ConsolidatedFinancialStatementMain />} />

            <Route path="budget" element={<BudgetMain />} />
            <Route path="budget/add" element={<AddUpdateBudget />} />
            <Route path="budget/:id" element={<AddUpdateBudget />} />
            <Route path="budget/add-into/:id" element={<AddIntoBudget />} />

            <Route path="monthly-distribution" element={<MonthlyDistributionMain />} />
            <Route path="monthly-distribution/add" element={<AddUpdateMonthlyDistribution />} />
            <Route path="monthly-distribution/:id" element={<AddUpdateMonthlyDistribution />} />

            {/* <Route path="dashboard" element={<AccountDashboard />} /> */}
          </Route>

          <Route path="assets" element={<AssetsDashboard />} />
          <Route path="assets/assets" element={<AssetsMain />} />
          <Route path="assets/assets/add" element={<AddUpdateAsset />} />
          <Route path="assets/assets/:id" element={<AddUpdateAsset />} />

          <Route path="assets/locations" element={<LocationMain />} />
          <Route path="assets/locations/add" element={<AddUpdateLocation />} />
          <Route path="assets/locations/:id" element={<AddUpdateLocation />} />

          <Route path="assets/assets-category" element={<AssetsCategoryMain />} />
          <Route path="assets/assets-category/add" element={<AddUpdateAssetCategory />} />
          <Route path="assets/assets-category/:id" element={<AddUpdateAssetCategory />} />

          <Route path="assets/assets-movement" element={<AssetsMomentMain />} />
          <Route path="assets/assets-movement/add" element={<AddUpdateAssetMovement />} />
          <Route path="assets/assets-movement/:id" element={<AddUpdateAssetMovement />} />

          <Route path="assets/assets-maintenance-team" element={<AssetMaintenanceTeamMain />} />
          <Route path="assets/assets-maintenance-team/add" element={<AddUpdateAssetMaintenanceTeam />} />
          <Route path="assets/assets-maintenance-team/:id" element={<AddUpdateAssetMaintenanceTeam />} />

          <Route path="assets/assets-maintenance" element={<AssetMaintenanceMain />} />
          <Route path="assets/assets-maintenance/add" element={<AddUpdateAssetMaintenance />} />
          <Route path="assets/assets-maintenance/:id" element={<AddUpdateAssetMaintenance />} />

          <Route path="assets/assets-maintenance-log" element={<AssetsMaintenanceLogsMain />} />
          <Route path="assets/assets-maintenance-log/add" element={<AddUpdateAssetsMaintenanceLogs />} />
          <Route path="assets/assets-maintenance-log/:id" element={<AddUpdateAssetsMaintenanceLogs />} />

          <Route path="assets/assets-value-adjustment" element={<ValueAdjustmentMain />} />
          <Route path="assets/assets-value-adjustment/add" element={<AddUpdateValueAdjustment />} />
          <Route path="assets/assets-value-adjustment/:id" element={<AddUpdateValueAdjustment />} />

          <Route path="assets/assets-repair" element={<AssetsRepairMain />} />
          <Route path="assets/assets-repair/add" element={<AddUpdateAssetRepair />} />
          <Route path="assets/assets-repair/:id" element={<AddUpdateAssetRepair />} />

          <Route path="assets/assets-capitalization" element={<AssetsCapitalizationMain />} />
          <Route path="assets/assets-capitalization/add" element={<AddUpdateAssetCapitalization />} />
          <Route path="assets/assets-capitalization/:id" element={<AddUpdateAssetCapitalization />} />

          <Route path="assets/assets-depreciation-ledger" element={<AssetDepreciationLedgerMain />} />
          <Route path="assets/assets-depreciations-and-balances" element={<AssetsDepreciationsAndBalancesMain />} />
        </Route>
        {/* tabebek setting */}
        <Route element={<RequireAuth allowedPermissions={roleHasPermissionList?.appointment} />}>
          <Route path="tabebek-settings" element={<TabebekSettings />} />
          <Route path="tabebek-settings" element={<TabebekSettingsOutlet />}>
            <Route path="tabebek-application-settings" element={<TabebekApplicationNotificationMain />} />
            <Route path="tabebek-portal-settings" element={<TabebekPortalApplicationNotificationMain />} />
            <Route path="patient-portal-settings" element={<TabebekPatientSettingsMain />} />
            <Route path="tabebek-integerations-settings" element={<TabebekIntegerationsSettingsMain />} />
            <Route path="/tabebek-settings/notifications/portal" element={<PortalNotificationSettings />} />
            <Route path="email-settings" element={<EmailSettingsMain />} />
            <Route path="sms-settings" element={<SMSSettingsMain />} />
            <Route path="general-settings" element={<GeneralSettingsMain />} />
            <Route path="appointments-settings" element={<AppointmentGenSettingsMain />} />
            <Route path="appointments-referrals" element={<AppointmentReferrals />} />
            <Route path="user-portal-settings" element={<TabebekUserSettingsMain />} />
          </Route>

          {/* laboratory module routes starts over here */}
          <Route path="/laboratory" element={<LaboratoryDashboard />} />
          <Route path="/laboratory/lab-test" element={<LabTestMain />} />
          <Route path="/laboratory/sample-type" element={<SampleTypeMain />} />
          <Route path="/laboratory/unit-type" element={<UnitTypeMain />} />
          <Route path="/laboratory/loinc-code" element={<LoincCodeMain />} />
          <Route path="/laboratory/specimen" element={<SpecimenMain />} />
          <Route path="/laboratory/specimen-storage" element={<SpecimenStorageMain />} />
          <Route path="/laboratory/investigation" element={<InvestigationMain />} />
          <Route path="/laboratory/investigation/add" element={<AddEditInvestigation />} />
          <Route path="/laboratory/edit-investigation/:id" element={<AddEditInvestigation />} />

          {/* laboratory module routes ends over here */}
        </Route>

        {/* chat */}
        <Route element={<RequireAuth allowedPermissions={roleHasPermissionList?.appointment} />}>
          <Route path="chat" element={<Chat />} />
          <Route path="chat" element={<ChatOutlet />}>
            <Route path="/chat" element={<Chat />} />
          </Route>
          <Route path="/chat/:id" element={<Chat />} />

          {/* laboratory module routes ends over here */}
        </Route>

        {/* Audio Video Meeting */}
        <Route element={<RequireAuth allowedPermissions={roleHasPermissionList?.appointment} />}>
          {/* <Route path="meeting/:id" element={<Meetings />} /> */}

          {/* Audio Video Meeting module routes ends over here */}
        </Route>

        {/* Notificaitons */}
        <Route element={<RequireAuth allowedPermissions={roleHasPermissionList?.appointment} />}>
          <Route path="notifications" element={<Notifications />} />
        </Route>

        {/* others */}
        {/* <Route path="*" element={<Navigate to="/dashboard" />} /> */}
        {/* <Route path="*" element={<PageNotFound />} /> */}
        <Route path="/unauthorized" element={<PageNotFound />} />
      </Routes>
      {apptModal && <AddUpdateAppt />}
      {isReschModal && <ReScheduleAppt />}
    </>
  );
};

export default MainRoutes;
