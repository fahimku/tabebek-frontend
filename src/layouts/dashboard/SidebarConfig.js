// routes
import { PATH_DASHBOARD } from '../../routes/paths';
// components
import SvgIconStyle from '../../components/SvgIconStyle';
import { t } from 'i18next';
import Label from 'src/components/Label';

// ----------------------------------------------------------------------

const getIcon = (name) => (
  <SvgIconStyle src={`/assets/icons/sidebar/${name}.svg`} sx={{ width: '100%', height: '100%' }} />
);

const ICONS = {
  dashboard: getIcon('ic_dashboard'),
  patient: getIcon('ic_patient'),
  appt: getIcon('ic_apt'),
  bill: getIcon('ic_billing'),
  account: getIcon('ic_account'),
  clinic: getIcon('ic_clinic'),
  tax: getIcon('ic_tax'),
  gSetting: getIcon('ic_gen_setting'),
  customer: getIcon('ic_customer'),
  inventory: getIcon('ic_inventory'),
  sale: getIcon('ic_sale'),
  bUnit: getIcon('ic_business_unit'),
  report: getIcon('ic_report'),
  form: getIcon('ic_form'),
  chat: getIcon('ic_chat'),
};

export const getSidebarConfig = (roleHasPermissionList) => {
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
    appointment,
    reports,
    sales,
    forms_module,
    clinical_module,
  } = roleHasPermissionList;
  console.log({ roleHasPermissionList });

  const list = [
    // GENERAL
    // ----------------------------------------------------------------------
    {
      subheader: '',
      items: [
        {
          title: t('dashboard'),
          path: '/dashboard',
          icon: ICONS.dashboard,
          role: true,
        },
        { title: t('patients'), path: 'patient', icon: ICONS.patient, role: patient?.view },
        { title: t('appointments'), path: 'appointment', icon: ICONS.appt, role: appointment?.view },
        { title: t('billings'), path: 'billing', icon: ICONS.bill, role: billings?.view },
        { title: t('approval'), path: 'approvals', icon: ICONS.account, role: approvals?.view },
        { title: t('clinical'), path: 'clinical', icon: ICONS.clinic, role: clinical_module?.view },
        { title: t('payers'), path: 'insurance-dashboard', icon: ICONS.tax, role: insurance?.view },
        // { title: t('gen_settings'), path: 'tabebek-settings', icon: ICONS.gSetting, role: organization?.view },
        {
          title: t('lab'),
          path: 'laboratory',
          icon: ICONS.gSetting,
          role: insurance?.view,
          info: (
            <Label variant="outlined" color="error" sx={lableStyle}>
              coming soon
            </Label>
          ),
        },
        {
          title: t('accounts'),
          path: 'accounts',
          icon: ICONS.account,
          role: inventory?.view,
          info: (
            <Label variant="outlined" color="error" sx={lableStyle}>
              coming soon
            </Label>
          ),
        },
        {
          title: t('Assets'),
          path: 'assets',
          icon: ICONS.customer,
          role: inventory?.view,
          info: (
            <Label variant="outlined" color="error" sx={lableStyle}>
              coming soon
            </Label>
          ),
        },
        { title: t('inventory'), path: 'services', icon: ICONS.inventory, role: inventory?.view },
        {
          title: t('sales'),
          path: 'sales',
          icon: ICONS.sale,
          role: inventory?.view,
          info: (
            <Label variant="outlined" color="error" sx={lableStyle}>
              coming soon
            </Label>
          ),
        },
        {
          title: t('Buying'),
          path: 'buying',
          icon: ICONS.customer,
          role: inventory?.view,
          info: (
            <Label variant="outlined" color="error" sx={lableStyle}>
              coming soon
            </Label>
          ),
        },
        { title: t('settings'), path: 'settings', icon: ICONS.bUnit, role: organization?.view },
        { title: t('reports'), path: 'reports', icon: ICONS.report, role: reports?.view },
        { title: t('forms'), path: 'forms', icon: ICONS.form, role: forms_module?.view },
        {
          title: t('Chat'),
          path: 'chat',
          icon: ICONS.chat,
          role: forms_module?.view,
          info: (
            <Label variant="outlined" color="error" sx={lableStyle}>
              coming soon
            </Label>
          ),
        },
      ],
    },
  ];
  return list;
};

export const lableStyle = {
  fontSize: '.55rem',
  height: '20px',
  padding: '0px 5px',
};
