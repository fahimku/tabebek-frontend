import React from 'react';
import { Grid, Typography, Box } from '@mui/material';
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import DescriptionIcon from '@mui/icons-material/Description';
import { Link } from 'react-router-dom';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import { HeadTitle, TitleWrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import PermissionsGate from 'src/routes/permissions/PermissionsGate';
import { useSelector } from 'react-redux';

const ServicesDashboard = () => {
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { services, packages } = roleHasPermissionList;

  const data = {
    shortCuts: {
      title: 'Quick Access',
      data: [
        {
          label: 'Services',
          redirect: '/services/list',
          hasPermission: services?.view,
        },
        {
          label: 'Packages',
          redirect: '/services/packages/list',
          hasPermission: packages?.view,
        },
        {
          label: 'Products',
          redirect: '/services/products',
          hasPermission: services?.view,
        },
      ],
    },
    reportsAndMasters: {
      title: 'Reports & Masters',
      data: [
        {
          label: 'Sellings',
          hasPermission: services?.view,
          child: [
            {
              title: 'Services',
              redirect: '/services/list',
              hasPermission: services?.view,
            },
            {
              title: 'Packages',
              redirect: '/services/packages/list',
              hasPermission: packages?.view,
            },
            {
              title: 'Products',
              redirect: '/services/products',
              hasPermission: services?.view,
            },
          ],
        },
        {
          label: 'Settings',
          hasPermission: services?.view,
          child: [
            {
              title: 'Categories',
              redirect: '/services/categories',
              hasPermission: services?.view,
            },
            {
              title: 'Unit Types',
              redirect: '/services/unite-types',
              hasPermission: services?.view,
            },
          ],
        },
        // {
        //   label: 'Settings',
        //   hasPermission: services?.view,
        //   child: [
        //     {
        //       title: 'Categories',
        //       redirect: '/services/categories',
        //       hasPermission: services?.view,
        //     },
        //     {
        //       title: 'Unit Types',
        //       redirect: '/services/unite-types',
        //       hasPermission: services?.view,
        //     },
        //   ],
        // },
      ],
    },
  };
  return (
    <Box sx={boxWrapper}>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{data.shortCuts.title}</HeadTitle>
          </TitleWrapper>
        </Grid>
        {data?.shortCuts?.data?.map((item, index) => (
          <PermissionsGate access={item.hasPermission}>
            <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
              <Link to={item.redirect} style={{ textDecoration: 'none' }}>
                <Box
                  sx={{
                    color: '#7f7f7f',
                    '&:hover': { color: '#0e8fa9' },
                  }}
                >
                  <Typography variant="p">{item.label}</Typography>
                  <ArrowOutwardIcon fontSize="1rem" color="primary" />
                </Box>
              </Link>
            </Grid>
          </PermissionsGate>
        ))}
      </Grid>

      <Grid container marginTop spacing={2}>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{data.reportsAndMasters.title}</HeadTitle>
          </TitleWrapper>
        </Grid>
        {data.reportsAndMasters?.data.map((item, index) => (
          <PermissionsGate access={item.hasPermission}>
            <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'flex-start',
                  alignItems: 'center',
                  color: '#7f7f7f',
                  marginBottom: '1rem',
                  fontSize: '1.1rem !important',
                  '.MuiSvgIcon-root': {
                    marginRight: '10px',
                    fontSize: '1.3rem',
                  },
                }}
              >
                <DescriptionIcon color="primary" />
                <Typography variant="p">{item.label}</Typography>
              </Box>
              <Box component={'ul'}>
                {item.child.map((val) =>
                  val.hasPermission ? (
                    <Link to={val?.redirect} style={{ textDecoration: 'none' }}>
                      <Box
                        sx={{
                          display: 'flex',
                          justifyContent: 'flex-start',
                          alignItems: 'center',
                          padding: '.5rem 0',
                          color: '#7f7f7f',
                          fontSize: '14px !important',
                          '&:hover': { color: '#0e8fa9' },
                          '.MuiSvgIcon-root': {
                            marginRight: '10px',
                            backgroundColor: '#f6f6f6',
                            padding: '5px',
                            borderRadius: '5px',
                          },
                        }}
                      >
                        <StarBorderIcon color={'primary'} />
                        <Typography variant="p">{val.title}</Typography>
                      </Box>
                    </Link>
                  ) : (
                    <></>
                  )
                )}
              </Box>
            </Grid>
          </PermissionsGate>
        ))}
      </Grid>
    </Box>
  );
};

export default ServicesDashboard;

// import { Grid } from '@mui/material';
// import { t } from 'i18next';
// import React from 'react';
// import { useSelector } from 'react-redux';
// import { Link } from 'react-router-dom';
// import { offersImg, packagesImg, servicesImg } from '../constants/images';
// import ServicesCard from '../features/Inventory/components/ServicesCard';
// import PermissionsGate from '../routes/permissions/PermissionsGate';
// import { HeadTitle, TitleWrapper } from '../services/shared/sharedStyle';

// const ServicesDashboard = () => {
//   const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
//   const { services, packages } = roleHasPermissionList;

//   const list = [
//     {
//       id: 1,
//       image: servicesImg,
//       text: t('services'),
//       to: '/services/list',
//       permissionType: services?.view,
//     },
//     {
//       id: 2,
//       image: packagesImg,
//       text: t('packages'),
//       to: '/services/packages/list',
//       permissionType: packages?.view,
//     },
//   ];

//   return (
//     <>
//       <Grid container spacing={3}>
//         <Grid item xs={12}>
//           <TitleWrapper>
//             <HeadTitle>{t('services')}</HeadTitle>
//           </TitleWrapper>
//         </Grid>
//         {list.map((item) => (
//           <PermissionsGate access={item?.permissionType}>
//             <Grid item xs={12} sm={6} md={4} lg={4} xl={2} key={item.id}>
//               <Link to={item.to}>
//                 <ServicesCard srimg={item.image} text={item.text} />
//               </Link>
//             </Grid>
//           </PermissionsGate>
//         ))}
//       </Grid>
//     </>
//   );
// };

// export default ServicesDashboard;
