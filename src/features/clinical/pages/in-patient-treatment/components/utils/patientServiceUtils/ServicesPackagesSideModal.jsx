import React, { useState } from 'react';
import AddBoxIcon from '@mui/icons-material/AddBox';
import { Box, Grid, Tab, TableCell, TableRow, Tabs } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import NoData from 'src/components/ui/NoData';
import MuiTable from 'src/components/ui/MuiTable';
import { SvgIconStyle } from 'src/services/shared/sharedStyle';
import MuiSideModal from 'src/components/ui/MuiSideModal';
import MuiTextField from 'src/components/form/MuiTextField';
import { TabPanel, a11yProps } from 'src/components/ui/TabPanel';
import { GetServicesPackages } from 'src/features/clinical/config/ClinicalApi';
import { handleServicePackageList } from 'src/features/clinical/config/ClinicalSlice';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import InvestigationAllService from './InvestigationItemsTables/InvestigationAllService';
import InvestigationAllPackages from './InvestigationItemsTables/InvestigationAllPackages';
import InvestigationAssignedServices from './InvestigationItemsTables/InvestigationAssignedServices';
import InvestigationAssignedPackages from './InvestigationItemsTables/InvestigationAssignedPackages';
import AddIcon from '@mui/icons-material/Add';

const ServicesPackagesSideModal = ({ setIsDraft }) => {
  const dispatch = useDispatch();
  const { control, setValue, watch } = useForm({
    defaultValues: {
      search: '',
      classification_id: '',
      sub_classification_id: '',
    },
  });
  const { serviceClassificationList, serviceSubClassificationList } = useSelector((state) => state.ServiceSlice);
  const { SingleAptClinicObj, servicesPackagesList } = useSelector((state) => state.ClinicalSlice);
  // console.log(billServicePackagesList);

  const [open, setOpen] = React.useState(false);

  const [tabvalue, setTabValue] = useState(0);
  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);
  const [modelData, setModelData] = useState(null);

  const body = {
    start_point: page1,
    limit: rowsPerPage1,
    type: 'Service',
    search: watch('search'),
    classification_id: watch('classification_id'),
    sub_classification_id: watch('sub_classification_id'),
    patient_id: {
      id: SingleAptClinicObj?.id,
      bill_type: SingleAptClinicObj?.patient_type,
    },
    practitioner_id: '',
    service_type_id: {},
    sub_specialty_id: {},
  };

  const handleList = (type) => {
    body.type = type;
    dispatch(GetServicesPackages(body));
  };

  const handleAdd = (listType, item) => {
    setIsDraft(true);
    dispatch(
      handleServicePackageList({
        type: 'add',
        selectedItem: item,
        listType,
      })
    );
  };

  // const renderServiceList = () => {
  //   return (
  //     <>
  //       {servicesPackagesList?.total_rows !== 0 ? (
  //         <Box marginTop={2}>
  //           <MuiTable headlist={serviceTitles}>
  //             {servicesPackagesList?.map((item) => (
  //               <TableRow key={item?.id}>
  //                 <TableCell>{item?.service_code}</TableCell>
  //                 <TableCell>{item?.service_description_english}</TableCell>
  //                 <TableCell>{item?.price}</TableCell>
  //                 <TableCell>{item?.net_amount}</TableCell>
  //                 <TableCell align="center">
  //                   <AddBoxIcon sx={SvgIconStyle} onClick={() => handleAdd('Service', item)} />
  //                 </TableCell>
  //               </TableRow>
  //             ))}
  //           </MuiTable>
  //           {/* <MuiPagination
  //             page={page1}
  //             rowsPerPage={rowsPerPage1}
  //             setPage={(newValue) => handlePage1(newValue)}
  //             setRowsPerPage={(newValue) => handlerowsPerPage1(newValue)}
  //             label={t("items_per_page")}
  //             count={billServicePackagesList?.total_rows}
  //           /> */}
  //         </Box>
  //       ) : (
  //         <NoData value={t('services')} />
  //       )}
  //     </>
  //   );
  // };
  const renderPackageList = () => {
    return (
      <>
        {servicesPackagesList?.total_rows !== 0 ? (
          <Box marginTop={2}>
            <MuiTable headlist={packageTitles}>
              {servicesPackagesList?.map((item) => (
                <TableRow key={item?.id}>
                  <TableCell>{item?.package_code}</TableCell>
                  <TableCell>{item?.package_description_english}</TableCell>
                  <TableCell>{item?.price}</TableCell>
                  <TableCell>{item?.price}</TableCell>
                  <TableCell align="center">
                    <AddBoxIcon sx={SvgIconStyle} onClick={() => handleAdd('Package', item)} />
                  </TableCell>
                </TableRow>
              ))}
            </MuiTable>
            {/* <MuiPagination
              page={page1}
              rowsPerPage={rowsPerPage1}
              setPage={(newValue) => handlePage1(newValue)}
              setRowsPerPage={(newValue) => handlerowsPerPage1(newValue)}
              label={t("items_per_page")}
              count={billServicePackagesList?.total_rows}
            /> */}
          </Box>
        ) : (
          <NoData value={t('packages')} />
        )}
      </>
    );
  };

  const handleChange = (_, newValue) => {
    setTabValue(newValue);
    if (newValue === 0) {
      handleList('Service');
    } else {
      handleList('Package');
    }
  };

  const handleAddService = () => {
    // const body = {
    //   start_point: 0,
    //   limit: 10,
    //   type: 'Service',
    //   search: '',
    //   classification_id: '',
    //   sub_classification_id: '',
    //   patient_id: {
    //     id: SingleAptClinicObj?.id,
    //     bill_type: SingleAptClinicObj?.patient_type,
    //   },
    //   service_type_id: {},
    //   sub_specialty_id: {},
    // };
    dispatch(GetServicesPackages(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setModelData(data);
        }
      });
    setOpen(true);
  };
  // console.log('123', modelData);

  return (
    <>
      {/* <MuiSubmitBtn
        width={'7rem'}
        variant="contained"
        type="submit"
        startIcon={<AddIcon />}
        text={t('Add Item')}
        onClick={() => handleAddService()}
      /> */}
      <MuiSideModal open={open} close={() => setOpen(false)} title="services & packages">
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs value={tabvalue} onChange={handleChange} aria-label="basic tabs example">
            <Tab label="Assigned services" {...a11yProps(0)} />
            <Tab label="Assigned packages" {...a11yProps(1)} />
            {modelData?.allow_service && <Tab label="services" {...a11yProps(2)} />}
            {modelData?.allow_package && <Tab label="packages" {...a11yProps(3)} />}
          </Tabs>
        </Box>
        {/* <Grid
          container
          spacing={2}
          marginTop
          component="form"
          noValidate
          // onSubmit={handleSubmit(handleFilter)}
        >
          <Grid item xs={12} md={3}>
            <MuiTextField
              name="search"
              label={t('search')}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <MuiAutoComplete
              name="classification_id"
              label={t('classification')}
              control={control}
              list={serviceClassificationList}
              getOptionLabel={(option) => option.name || ''}
              changehandler={(data) => {
                setValue('sub_classification_id', {});
                // dispatch(BUServiceSubClassification(data?.id));
              }}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <MuiAutoComplete
              name="sub_classification_id"
              label={t('sub_classification')}
              control={control}
              list={serviceSubClassificationList}
              getOptionLabel={(option) => option.name || ''}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <MuiSubmitBtn text={t('filters')} />
          </Grid>
        </Grid> */}
        <TabPanel value={tabvalue} index={0}>
          <InvestigationAssignedServices {...{ setIsDraft }} setModelData={setModelData} />
        </TabPanel>
        <TabPanel value={tabvalue} index={1}>
          <InvestigationAssignedPackages {...{ setIsDraft }} />
        </TabPanel>
        <TabPanel value={tabvalue} index={2}>
          <InvestigationAllService {...{ setIsDraft }} />
        </TabPanel>
        <TabPanel value={tabvalue} index={3}>
          {/* {renderPackageList()} */}
          <InvestigationAllPackages {...{ setIsDraft }} />
        </TabPanel>
      </MuiSideModal>
    </>
  );
};

export default ServicesPackagesSideModal;

const serviceTitles = ['code', 'description', 'price', 'net_amount', 'action'];
const packageTitles = ['code', 'description', 'price', 'price', 'action'];
