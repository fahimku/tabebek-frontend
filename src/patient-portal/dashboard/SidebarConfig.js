// routes
import { PATH_DASHBOARD } from '../../routes/paths';
// components
import Label from 'src/components/Label';
import SvgIconStyled from 'src/components/SvgIconStyled';
import { lableStyle } from 'src/layouts/dashboard/SidebarConfig';

// ----------------------------------------------------------------------

const getIcon = (name) => <SvgIconStyled src={`/statics/navbar/${name}.svg`} sx={{ width: '100%', height: '100%' }} />;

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
  // settings: getIcon('ic_settings'),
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
      { title: 'Appointments', path: PATH_DASHBOARD.appointments, icon: ICONS.booking, role: true },
      { title: 'Invoices', path: PATH_DASHBOARD.invoices, icon: ICONS.booking, role: true },
      { title: 'Payments', path: PATH_DASHBOARD.payments, icon: ICONS.booking, role: true },
      { title: 'Service Order', path: PATH_DASHBOARD.serviceOrder, icon: ICONS.ecommerce, role: true },
      {
        title: 'Packages',
        path: '#',
        icon: ICONS.ecommerce,
        info: (
          <Label variant="outlined" color="error" sx={lableStyle}>
            coming soon
          </Label>
        ),
        role: true,
      },

      {
        title: 'Approvals',
        path: '#',
        icon: ICONS.ecommerce,
        info: (
          <Label variant="outlined" color="error" sx={lableStyle}>
            coming soon
          </Label>
        ),
        role: true,
      },
      {
        title: 'Lab',
        path: '#',
        icon: ICONS.ecommerce,
        info: (
          <Label variant="outlined" color="error" sx={lableStyle}>
            coming soon
          </Label>
        ),
        role: true,
      },
      {
        title: 'Radiology',
        path: '#',
        icon: ICONS.ecommerce,
        info: (
          <Label variant="outlined" color="error" sx={lableStyle}>
            coming soon
          </Label>
        ),
        role: true,
      },
      {
        title: 'Documents',
        path: '#',
        icon: ICONS.analytics,
        info: (
          <Label variant="outlined" color="error" sx={lableStyle}>
            coming soon
          </Label>
        ),
        role: true,
      },
      {
        title: 'Products',
        path: '#',
        icon: ICONS.analytics,
        info: (
          <Label variant="outlined" color="error" sx={lableStyle}>
            coming soon
          </Label>
        ),
        role: true,
      },
      {
        title: 'Dependents',
        path: '#',
        icon: ICONS.ecommerce,
        info: (
          <Label variant="outlined" color="error" sx={lableStyle}>
            coming soon
          </Label>
        ),
        role: true,
      },
      {
        title: 'Reports',
        path: '#',
        icon: ICONS.ecommerce,
        info: (
          <Label variant="outlined" color="error" sx={lableStyle}>
            coming soon
          </Label>
        ),
        role: true,
      },
      {
        title: 'Chat',
        path: '#',
        icon: ICONS.chat,
        info: (
          <Label variant="outlined" color="error" sx={lableStyle}>
            coming soon
          </Label>
        ),
        role: true,
      },
      {
        title: 'Settings',
        path: '#',
        icon: ICONS.dashboard,
        info: (
          <Label variant="outlined" color="error" sx={lableStyle}>
            coming soon
          </Label>
        ),
        role: true,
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
  //       info: <Label color="error">2</Label>,
  //     },
  //     { title: 'chat', path: '/', icon: ICONS.chat },
  //     { title: 'calendar', path: '/', icon: ICONS.calendar },
  //     {
  //       title: 'kanban',
  //       path: '/',
  //       icon: ICONS.kanban,
  //     },
  //   ],
  // },
];

export default sidebarConfig;
