// routes
import { PATH_DASHBOARD } from '../../routes/paths';
// components
import Label from 'src/components/Label';
import SvgIconStyled from 'src/components/SvgIconStyled';
import { lableStyle } from 'src/layouts/dashboard/SidebarConfig';

// ----------------------------------------------------------------------

const getIcon = (name) => (
  <SvgIconStyled src={`/assets/icons/sidebar/${name}.svg`} sx={{ width: '100%', height: '100%' }} />
);

const ICONS = {
  blog: getIcon('ic_blog'),
  bill: getIcon('ic_billing'),
  appointment: getIcon('ic_apt'),
  cart: getIcon('ic_cart'),
  chat: getIcon('ic_chat'),
  mail: getIcon('ic_mail'),
  user: getIcon('ic_user'),
  kanban: getIcon('ic_kanban'),
  banking: getIcon('ic_banking'),
  calendar: getIcon('ic_calendar'),
  ecommerce: getIcon('ic_ecommerce'),
  lab: getIcon('ic_bloodTest'),
  radiology: getIcon('ic_radiology'),
  documents: getIcon('ic_documents'),
  teblates: getIcon('ic_teblates'),
  dependes: getIcon('ic_dependes'),
  approvels: getIcon('ic_approvels'),
  analytics: getIcon('ic_analytics'),
  dashboard: getIcon('ic_dashboard'),
  booking: getIcon('ic_booking'),
  report: getIcon('ic_report'),
  settings: getIcon('ic_settings'),
  patient: getIcon('ic_patient'),
  bill: getIcon('ic_billing'),
  services: getIcon('ic_services'),
  packges: getIcon('ic_packges'),
  account: getIcon('ic_account'),
  tax: getIcon('ic_tax'),
  gSetting: getIcon('ic_gen_setting'),
  customer: getIcon('ic_customer'),
  inventory: getIcon('ic_inventory'),
  sale: getIcon('ic_sale'),
  bUnit: getIcon('ic_business_unit'),
  form: getIcon('ic_form'),
};

const sidebarConfig = [
  // GENERAL
  // ----------------------------------------------------------------------
  {
    // subheader: 'general',
    subheader: '',
    items: [
      {
        title: 'Dashboard',
        path: PATH_DASHBOARD.root,
        icon: ICONS.dashboard,
        role: true,
      },
      { title: 'Appointments', path: PATH_DASHBOARD.appointments, icon: ICONS.appointment, role: true },
      { title: 'Invoices', path: PATH_DASHBOARD.invoices, icon: ICONS.tax, role: true },
      { title: 'Payments', path: PATH_DASHBOARD.payments, icon: ICONS.bill, role: true },
      { title: 'Service Order', path: PATH_DASHBOARD.serviceOrder, icon: ICONS.services, role: true },
      {
        title: 'Packages',
        path: '#',
        icon: ICONS.packges,
        info: 'coming soon',
        role: false,
      },

      {
        title: 'Approvals',
        path: '#',
        icon: ICONS.approvels,
        info: 'coming soon',
        role: false,
      },
      {
        title: 'Lab',
        path: '#',
        icon: ICONS.lab,
        info: 'coming soon',
        role: false,
      },
      {
        title: 'Radiology',
        path: '#',
        icon: ICONS.radiology,
        info: 'coming soon',
        role: false,
      },
      {
        title: 'Documents',
        path: '#',
        icon: ICONS.documents,
        info: 'coming soon',
        role: true,
      },
      {
        title: 'Products',
        path: '#',
        icon: ICONS.teblates,
        info: 'coming soon',
        role: false,
      },
      {
        title: 'Dependents',
        path: '#',
        icon: ICONS.dependes,
        info: 'coming soon',
        role: false,
      },
      {
        title: 'Reports',
        path: '#',
        icon: ICONS.report,
        info: 'coming soon',
        role: false,
      },
      {
        title: 'Chat',
        path: '#',
        icon: ICONS.chat,
        info: 'coming soon',
        role: false,
      },
      {
        title: 'Settings',
        path: '#',
        icon: ICONS.gSetting,
        info: 'coming soon',
        role: false,
      },
    ],
  },

  // MANAGEMENT
  // ----------------------------------------------------------------------
  // {
  //   subheader: 'management',
  //   items: [
  //     // MANAGEMENT : USER
  //     {
  //       title: 'user',
  //       path: PATH_DASHBOARD.user.root,
  //       icon: ICONS.user,
  //       children: [
  //         { title: 'profile', path: PATH_DASHBOARD.user.profile },
  //         { title: 'cards', path: PATH_DASHBOARD.user.cards },
  //         { title: 'list', path: PATH_DASHBOARD.user.list },
  //         { title: 'create', path: PATH_DASHBOARD.user.newUser },
  //         { title: 'edit', path: PATH_DASHBOARD.user.editById },
  //         { title: 'account', path: PATH_DASHBOARD.user.account }
  //       ],
  //     },

  //     // MANAGEMENT : E-COMMERCE
  //     {
  //       title: 'e-commerce',
  //       path: PATH_DASHBOARD.eCommerce.root,
  //       icon: ICONS.cart,
  //       children: [
  //         { title: 'shop', path: PATH_DASHBOARD.eCommerce.shop },
  //         { title: 'product', path: PATH_DASHBOARD.eCommerce.productById },
  //         { title: 'list', path: PATH_DASHBOARD.eCommerce.list },
  //         { title: 'create', path: PATH_DASHBOARD.eCommerce.newProduct },
  //         { title: 'edit', path: PATH_DASHBOARD.eCommerce.editById },
  //         { title: 'checkout', path: PATH_DASHBOARD.eCommerce.checkout },
  //         { title: 'invoice', path: PATH_DASHBOARD.eCommerce.invoice }
  //       ],
  //     },

  //     // MANAGEMENT : BLOG
  //     {
  //       title: 'blog',
  //       path: PATH_DASHBOARD.blog.root,
  //       icon: ICONS.blog,
  //       children: [
  //         { title: 'posts', path: PATH_DASHBOARD.blog.posts },
  //         { title: 'post', path: PATH_DASHBOARD.blog.postById },
  //         { title: 'new post', path: PATH_DASHBOARD.blog.newPost }
  //       ],
  //     },
  //   ],
  // },

  // // APP
  // // ----------------------------------------------------------------------
  // {
  //   subheader: 'app',
  //   items: [
  //     {
  //       title: 'mail',
  //       path: '/',
  //       icon: ICONS.mail,
  //       info:'coming soon'{
  //       title: 'kanban',
  //       path: '/',
  //       icon: ICONS.kanban,
  //     },
  //   ],
  // },
];

export default sidebarConfig;
