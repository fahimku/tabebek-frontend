import { Box, Container } from '@mui/material';
// import { useSelector } from 'react-redux';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
// import MuiBreadCrumbs from "../components/ui/MuiBreadCrumbs";
// import Header from "../features/header/Header";
import MiniDrawer from '../features/header/side-bar/SideDrawer';
import { useSelector } from 'react-redux';
import DashboardLayout from 'src/layouts/dashboard';
// import useAuth from '../hooks/useAuth';

const RequireAuth = ({ allowedPermissions }) => {
  // const { auth } = useAuth();
  const { userData } = useSelector((state) => state.AuthSlice);
  // const token = localStorage.getItem('bearerToken');
  const location = useLocation();
  // console.log(location);

  /*
  let displayBox;
  if (userData?.accessToken && allowedPermissions?.view) {
    displayBox = (
      <>
        <Container
          maxWidth="xxxl"
          sx={{
            // paddingLeft: '10px !important',
            width: `calc(100% - ${240}px)`,
            flexGrow: 1,
            pt: 10,
            backgroundColor: '#fcfcff !important',
          }}
        >
          <Outlet />
        </Container>
      </>
    );
  } else if (userData?.accessToken ) {
    displayBox = (
      <>
        <Navigate to="/unauthorized" state={{ from: location }} replace />
      </>
    );
  } else {
    displayBox = (
      <>
        <Navigate to="/" state={{ from: location }} replace />
      </>
    );
  }*/

  return (
    <>
      {/* <Box sx={{ display: 'flex' }}> */}
      <>
        {/* {userData?.accessToken ? <Header /> : null} */}
        {userData?.accessToken ? <DashboardLayout /> : null}
        {/* {displayBox} */}
        {userData?.accessToken && allowedPermissions?.view ? (
          <>
            {/* <Container
              maxWidth="xxxl"
              sx={{
                width: `calc(100% - ${240}px)`,
                flexGrow: 1,
                pt: 10,
                pb: 5,
                backgroundColor: '#fcfcff !important',
              }}
            >
              <Outlet />
            </Container> */}
          </>
        ) : userData?.accessToken && !allowedPermissions?.view ? (
          <Navigate to="/unauthorized" state={{ from: location }} replace />
        ) : (
          <Navigate to="/" state={{ from: location }} replace />
        )}
      </>
      {/* </Box> */}
    </>
  );
};
export default RequireAuth;
