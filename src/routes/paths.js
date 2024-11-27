// ----------------------------------------------------------------------

function path(root, sublink) {
  return `${root}${sublink}`;
}

const ROOTS_AUTH = '/auth';
const ROOTS_DASHBOARD = '/dashboard';
const ROOTS_MAIN = '/patient-portal';
const PATIENT_ROOTS_AUTH = '/patient-auth';

// ----------------------------------------------------------------------

export const PATH_AUTH = {
  root: ROOTS_AUTH,
  login: path(ROOTS_AUTH, '/sign-in'),
  register: path(ROOTS_AUTH, '/register'),
  forgotPassword: path(ROOTS_AUTH, '/forgot-password'),
  verify: path(ROOTS_AUTH, '/change-password-with-otp/:id'),
  resetPassword: path(ROOTS_AUTH, '/reset-password'),
};

export const PATIENT_PATH_AUTH = {
  root: PATIENT_ROOTS_AUTH,
  login: path(PATIENT_ROOTS_AUTH, '/sign-in'),
  register: path(PATIENT_ROOTS_AUTH, '/register'),
  forgotPassword: path(PATIENT_ROOTS_AUTH, '/forgot-password'),
  verify: path(PATIENT_ROOTS_AUTH, '/change-password-with-otp/:id'),
  resetPassword: path(PATIENT_ROOTS_AUTH, '/reset-password'),
};

export const PATH_PAGE = {
  comingSoon: '/coming-soon',
  maintenance: '/maintenance',
  pricing: '/pricing',
  payment: '/payment',
  about: '/about-us',
  contact: '/contact-us',
  faqs: '/faqs',
  page404: '/404',
  page500: '/500',
  components: '/components',
};

export const PATH_DASHBOARD = {
  root: path(ROOTS_MAIN, '/app'),
  appointments: path(ROOTS_MAIN, '/appointments'),
  invoices: path(ROOTS_MAIN, '/invoices'),
  payments: path(ROOTS_MAIN, '/payments'),
  serviceOrder: path(ROOTS_MAIN, '/service-order'),

  general: {
    app: path(ROOTS_DASHBOARD, '/app'),
    ecommerce: path(ROOTS_DASHBOARD, '/ecommerce'),
    analytics: path(ROOTS_DASHBOARD, '/analytics'),
    banking: path(ROOTS_DASHBOARD, '/banking'),
    booking: path(ROOTS_DASHBOARD, '/booking'),
  },
  eCommerce: {
    root: path(ROOTS_DASHBOARD, '/e-commerce'),
    shop: path(ROOTS_DASHBOARD, '/e-commerce/shop'),
    product: path(ROOTS_DASHBOARD, '/e-commerce/product/:name'),
    productById: path(ROOTS_DASHBOARD, '/e-commerce/product/nike-air-force-1-ndestrukt'),
    list: path(ROOTS_DASHBOARD, '/e-commerce/list'),
    newProduct: path(ROOTS_DASHBOARD, '/e-commerce/product/new'),
    editById: path(ROOTS_DASHBOARD, '/e-commerce/product/nike-blazer-low-77-vintage/edit'),
    checkout: path(ROOTS_DASHBOARD, '/e-commerce/checkout'),
    invoice: path(ROOTS_DASHBOARD, '/e-commerce/invoice'),
  },
  blog: {
    root: path(ROOTS_DASHBOARD, '/blog'),
    posts: path(ROOTS_DASHBOARD, '/blog/posts'),
    post: path(ROOTS_DASHBOARD, '/blog/post/:title'),
    postById: path(ROOTS_DASHBOARD, '/blog/post/apply-these-7-secret-techniques-to-improve-event'),
    newPost: path(ROOTS_DASHBOARD, '/blog/new-post'),
  },
  user: {
    root: path(ROOTS_DASHBOARD, '/user'),
    profile: path(ROOTS_DASHBOARD, '/user/profile'),
    cards: path(ROOTS_DASHBOARD, '/user/cards'),
    list: path(ROOTS_DASHBOARD, '/user/list'),
    newUser: path(ROOTS_DASHBOARD, '/user/new'),
    editById: path(ROOTS_DASHBOARD, `/user/reece-chung/edit`),
    account: path(ROOTS_DASHBOARD, '/user/account'),
  },
  chat: {
    root: path(ROOTS_DASHBOARD, '/chat'),
    conversation: path(ROOTS_DASHBOARD, '/chat/:conversationKey'),
  },
  appointment: path(ROOTS_DASHBOARD, '/appointment'),
  billing: path(ROOTS_DASHBOARD, '/billings'),
  approval: path(ROOTS_DASHBOARD, '/approvals'),
  patients: path(ROOTS_DASHBOARD, '/patients'),
  clinical: path(ROOTS_DASHBOARD, '/clinical'),
  insurance: path(ROOTS_DASHBOARD, '/insurance'),

  //    <Route element={<RequireAuth allowedPermissions={roleHasPermissionList?.services} />}>
  //    <Route path="services" element={<InventoryDashboard />} />
  //    <Route path="services" element={<ServicesOutlet />}>
  //      <Route path="list" element={<ServicesMain />} />
  //      <Route path="list/create" element={<AddUpdateService />} />
  //      <Route path="list/update/:id" element={<AddUpdateService />} />
  //      <Route path="list/shared-list" element={<SharedServices />} />
  //      <Route path="list/shared-list/create" element={<AddUpdateSharedService />} />
  //      <Route path="list/shared-list/update/:id" element={<AddUpdateSharedService />} />

  //      <Route path="packages" element={<PackagesOutlet />}>
  //        <Route path="list" element={<PackagesMain />} />
  //        <Route path="list/create" element={<AddUpdatePackages />} />
  //        <Route path="update/:id" element={<AddUpdatePackages />} />
  //        <Route path="shared-list" element={<SharedPackages />} />
  //        <Route path="shared-list/create" element={<AddUpdateSharedPackages />} />
  //        <Route path="shared-list/update/:id" element={<AddUpdateSharedPackages />} />
  //      </Route>
  //    </Route>
  //  </Route>
  inventory: {
    root: path(ROOTS_DASHBOARD, '/inventory'),
    // products
    product: path(ROOTS_DASHBOARD, '/inventory/product'),
    newProduct: path(ROOTS_DASHBOARD, '/inventory/product/new'),
    editById: path(ROOTS_DASHBOARD, '/inventory/product/id/edit'),
    // services
    service: path(ROOTS_DASHBOARD, '/inventory/service'),
    newService: path(ROOTS_DASHBOARD, '/inventory/service/new'),
    editById: path(ROOTS_DASHBOARD, '/inventory/service/id/edit'),
    // packages
    package: path(ROOTS_DASHBOARD, '/inventory/package'),
    newPackage: path(ROOTS_DASHBOARD, '/inventory/package/new'),
    editById: path(ROOTS_DASHBOARD, '/inventory/package/id/edit'),
  },
  calendar: path(ROOTS_DASHBOARD, '/calendar'),
  kanban: path(ROOTS_DASHBOARD, '/kanban'),
};

export const PATH_DOCS = 'https://docs-minimals.vercel.app/introduction';
