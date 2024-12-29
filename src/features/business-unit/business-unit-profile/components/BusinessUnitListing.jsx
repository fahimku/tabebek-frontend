import * as React from 'react';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardMedia from '@mui/material/CardMedia';
import Avatar from '@mui/material/Avatar';
import IconButton from '@mui/material/IconButton';
import { red } from '@mui/material/colors';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { GetBusinessUnitListing } from '../config/BusinessUnitApi';
import { emptySingleBusinessUnitData } from '../config/BusinessUnitSlice';
import { HeadTitle, TitleWrapper, Wrapper, boxWrapper } from '../../../../services/shared/sharedStyle';
import MuiSubmitBtn from '../../../../components/form/MuiSubmitBtn';
import { t } from 'i18next';
import NoData from '../../../../components/ui/NoData';
import { Box, Grid, MenuItem } from '@mui/material';
import DropDown from '../../../../components/ui/DropDown';
import { useRef } from 'react';
import AddIcon from '@mui/icons-material/Add';

const BusinessUnitListing = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const dataFetchedRef = useRef();
  const { allBusinessUnitList } = useSelector((state) => state.BusinessUnitProfileSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { business_unit_porfile } = roleHasPermissionList;

  const [menu1, setMenu1] = React.useState(null);
  const [option, setOption] = React.useState(null);

  React.useEffect(() => {
    if (dataFetchedRef.current) return;
    dataFetchedRef.current = true;
    dispatch(GetBusinessUnitListing());
  }, []);

  const handleCreateBusinessUnit = () => {
    dispatch(emptySingleBusinessUnitData([]));
    navigate('/business-unit/create');
  };

  const handleOptions = (event, id) => {
    setOption(id);
    setMenu1(event.currentTarget);
  };

  return (
    <>
      <Box sx={boxWrapper}>
        <TitleWrapper>
          <HeadTitle>{t('business_units')}</HeadTitle>
          <Wrapper>
            {business_unit_porfile?.add && (
              <MuiSubmitBtn
                text={t('new')}
                type="button"
                variant="contained"
                width="5rem"
                height="2rem"
                textSize="16px"
                startIcon={<AddIcon />}
                onClick={() => handleCreateBusinessUnit()}
              />
            )}
          </Wrapper>
        </TitleWrapper>
        {allBusinessUnitList?.length !== 0 ? (
          <Grid container spacing={2} marginTop>
            {allBusinessUnitList?.map((item) => (
              <Grid item key={item.id} xs={12} md={6} lg={4} xl={3}>
                <Card
                  sx={{
                    height: '20rem',
                  }}
                >
                  <CardHeader
                    onClick={() => navigate(`/business-unit/update/${item?.id}`)}
                    avatar={
                      <Avatar sx={{ bgcolor: red[500] }} aria-label="recipe">
                        {item?.name.charAt(0)}
                      </Avatar>
                    }
                    action={
                      business_unit_porfile?.edit && (
                        <IconButton aria-label="options" onClick={(event) => {
                          event.preventDefault();
                          event.stopPropagation();
                          handleOptions(event, item?.id)
                        }}>
                          <MoreVertIcon />
                        </IconButton>
                      )
                    }
                    title={
                      <Box className="styledLink" onClick={() => navigate(`/business-unit/update/${item?.id}`)}>
                        {item?.name}
                      </Box>
                    }
                    subheader={`${item?.country_name} | ${item?.registration_number}`}
                  />
                  <CardMedia
                    component="img"
                    height="194"
                    image={item?.image || ''}
                    alt="business unit image"
                    sx={{
                      objectFit: 'contain',
                      cursor: 'pointer',
                    }}
                    onClick={() => navigate(`/business-unit/update/${item?.id}`)}
                  />
                </Card>
              </Grid>
            ))}
          </Grid>
        ) : (
          <NoData value={t('Business Unit')} />
        )}
      </Box>
      <DropDown ddlist={[]} ddWidth="7rem" control={menu1} setcontrol={setMenu1}>
        <MenuItem onClick={() => navigate(`/business-unit/update/${option}`)}>{t('edit')}</MenuItem>
      </DropDown>
    </>
  );
};

export default BusinessUnitListing;

// import React, { useEffect } from "react";
// import { Avatar, Box, Grid, Typography } from "@mui/material";
// import { title, titleWrapper } from "../../../comapny-profile/profile.style";
// import BorderColorOutlinedIcon from "@mui/icons-material/BorderColorOutlined";
// import { buCard } from "../businessUnit.style";
// import { Link, useNavigate } from "react-router-dom";
// import { useDispatch, useSelector } from "react-redux";
// import { GetBusinessUnitListing } from "../config/BusinessUnitApi";
// import { emptySingleBusinessUnitData } from "../config/BusinessUnitSlice";
// import NoData from "../../../../components/ui/NoData";
// import { t } from "i18next";
// import MuiSubmitBtn from "../../../../components/form/MuiSubmitBtn";

// const BusinessUnitListing = () => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const { allBusinessUnitList } = useSelector(
//     (state) => state.BusinessUnitProfileSlice
//   );
//   const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
//   const { business_unit_porfile } = roleHasPermissionList;

//   useEffect(() => {
//     dispatch(GetBusinessUnitListing());
//   }, []);

//   const handleCreateBusinessUnit = () => {
//     dispatch(emptySingleBusinessUnitData([]));
//     navigate("/business-unit/create");
//   };

//   return (
//     <>
//       <Box sx={titleWrapper}>
//         <Typography variant="h5" sx={title}>
//           {t("business_units")}
//         </Typography>
//         {business_unit_porfile?.add && (
//           <MuiSubmitBtn
//             variant="contained"
//             onClick={() => handleCreateBusinessUnit()}
//             text={t("create_new")}
//           />
//         )}
//       </Box>
//       {allBusinessUnitList?.length !== 0 ? (
//         <Grid container spacing={2} marginTop>
//           {allBusinessUnitList?.map((item) => (
//             <Grid item key={item.id} xs={12} sm={6} md={4} lg={4} xl={2}>
//               <Box sx={buCard}>
//                 <Avatar
//                   variant="square"
//                   className="buLogoImg"
//                   src={item?.image}
//                   alt="businessUnitLogo"
//                 />
//                 <Box className="buCardDesc">
//                   {business_unit_porfile?.edit && (
//                     <Link to={`/business-unit/update/${item?.id}`}>
//                       <BorderColorOutlinedIcon className="editIcon" />
//                     </Link>
//                   )}
//                   <Typography>{item?.name}</Typography>
//                   <Typography>
//                     {t("country")} <span>{item?.country_name}</span>
//                   </Typography>
//                   <Typography>
//                     {t("reg")} <span>{item?.registration_number}</span>
//                   </Typography>
//                 </Box>
//               </Box>
//             </Grid>
//           ))}
//         </Grid>
//       ) : (
//         <NoData value={t("business_unit_create_yet")} />
//       )}
//     </>
//   );
// };

// export default BusinessUnitListing;
