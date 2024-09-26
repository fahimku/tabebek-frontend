// routes
import { PATH_DASHBOARD } from '../../routes/paths';
// components
import SvgIconStyle from '../../components/SvgIconStyle';

// ----------------------------------------------------------------------

const getIcon = (name) => <SvgIconStyle src={`/statics/navbar/${name}.svg`} sx={{ width: '100%', height: '100%' }} />;

const ICONS = {
  blog: getIcon('ic_blog'),
  cart: getIcon('ic_cart'),
  chat: getIcon('ic_chat'),
  mail: getIcon('ic_mail'),
  user: getIcon('ic_user'),
  kanban: getIcon('ic_kanban'),
  banking: getIcon('ic_banking'),
  calendar: getIcon('ic_calendar'),
  ecommerce: getIcon('ic_ecommerce'),
  analytics: getIcon('ic_analytics'),
  dashboard: getIcon('ic_dashboard'),
  booking: getIcon('ic_booking'),
};

const sidebarConfig = [
  // GENERAL
  // ----------------------------------------------------------------------
  {
    subheader: '',
    items: [
      {
        title: 'Dashboard',
        path: PATH_DASHBOARD?.general?.app,
        icon: ICONS.dashboard,
      },
      { title: 'Patients', path: PATH_DASHBOARD?.general?.ecommerce, icon: ICONS.ecommerce },
      { title: 'Appointments', path: PATH_DASHBOARD?.general?.analytics, icon: ICONS.analytics },
      { title: 'Billings', path: PATH_DASHBOARD?.general?.banking, icon: ICONS.banking },
      { title: 'Approval', path: PATH_DASHBOARD?.general?.booking, icon: ICONS.booking },
      { title: 'Clinical', path: PATH_DASHBOARD?.general?.booking, icon: ICONS.booking },
      { title: 'Payers', path: PATH_DASHBOARD?.general?.booking, icon: ICONS.booking },
      { title: 'Gen. Settings', path: PATH_DASHBOARD?.general?.booking, icon: ICONS.booking },
      { title: 'Laboratory', path: PATH_DASHBOARD?.general?.booking, icon: ICONS.booking },
      { title: 'Accounts', path: PATH_DASHBOARD?.general?.booking, icon: ICONS.booking },
      { title: 'Assets', path: PATH_DASHBOARD?.general?.booking, icon: ICONS.booking },
      { title: 'Inventory', path: PATH_DASHBOARD?.general?.booking, icon: ICONS.booking },
      { title: 'Sales', path: PATH_DASHBOARD?.general?.booking, icon: ICONS.booking },
      { title: 'Settings', path: PATH_DASHBOARD?.general?.booking, icon: ICONS.booking },
      { title: 'Reports', path: PATH_DASHBOARD?.general?.booking, icon: ICONS.booking },
      { title: 'Forms', path: PATH_DASHBOARD?.general?.booking, icon: ICONS.booking },
    ],
  },
];

export default sidebarConfig;
