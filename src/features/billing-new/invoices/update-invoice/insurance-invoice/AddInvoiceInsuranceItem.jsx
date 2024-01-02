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
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import AddIcon from '@mui/icons-material/Add';
import {
  handleInvActivityLogs,
  handleInvoiceStatus,
  handleInvoiceTable,
} from 'src/features/billing/config/BillingSlice';
import { isInvoiceType } from 'src/features/billing/utils/UpdateCashInvoice';

const AddInvoiceInsuranceItem = () => {
  const dispatch = useDispatch();
  const { control, setValue, watch } = useForm({
    defaultValues: {
      search: '',
      classification_id: '',
      sub_classification_id: '',
    },
  });
  const { invoiceViewObj, logPurposeObj } = useSelector((state) => state.BillingSlice);
  const { serviceClassificationList, serviceSubClassificationList } = useSelector((state) => state.ServiceSlice);
  const { servicesPackagesList } = useSelector((state) => state.ClinicalSlice);
  // console.log(invoiceViewObj);

  const [open, setOpen] = React.useState(false);

  const [tabvalue, setTabValue] = useState(0);
  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);

  const body = {
    start_point: page1,
    limit: rowsPerPage1,
    type: 'Service',
    search: watch('search'),
    classification_id: watch('classification_id'),
    sub_classification_id: watch('sub_classification_id'),
    patient_id: {
      id: invoiceViewObj?.patient_id,
      bill_type: isInvoiceType(invoiceViewObj?.invoice_type),
    },
    service_type_id: {},
    sub_specialty_id: {},
  };

  const handleList = (type) => {
    body.type = type;
    dispatch(GetServicesPackages(body));
  };

  const handleAdd = (listType, item) => {
    const objFormat = {
      id: '',
      newId: item?.id,
      service_code: item?.service_code,
      other_code: item?.other_code,
      service_description_english: item?.service_description_english,
      service_description_arabic: item?.service_description_arabic,
      service_type: item?.service_type,
      classification: item?.classification,
      price: item?.price,
      quantity: item?.quantity,
      gross_amount: 0,
      approved_qty: 0,
      approved_unit_price: 0,
      approved_gross_price: 0,
      discount: item?.discount,
      max_discount: item?.max_discount,
      discount_amount: item?.discount_amount,
      before_vat_amt: 0,
      deductible_co_insurance_amount: 0,
      deductible_credit_insurance_amount: 0,
      tax: item?.tax,
      vat_amount: item?.vat_amount,
      net_amount: item?.net_amount,
      no_of_session: item?.no_of_session,
      service_duration: item?.service_duration,
      invoice_type: item?.invoice_type,
      dummyDiscAmt: item?.discount_amount,
      dummyDisc: item?.discount,
      checkbox_status: true,
    };
    const index = invoiceViewObj?.services?.findIndex((o) => o?.service_code === item?.service_code);
    if (index === -1) {
      dispatch(
        handleInvoiceTable({
          check: 'add',
          newItem: objFormat,
          listType,
        })
      );
      dispatch(
        handleInvActivityLogs({
          id: `add_item_${item?.service_code}`,
          newLog: `New service ${item?.service_code} added.`,
        })
      );
    } else {
      dispatch(
        handleInvoiceTable({
          check: 'qty',
          index,
          newValue: invoiceViewObj?.services[index]?.quantity + 1,
        })
      );
      dispatch(
        handleInvActivityLogs({
          id: `update_item_${item?.service_code}`,
          newLog: `service ${item?.service_code} Updated. qty changed from ${
            logPurposeObj?.services[index]?.quantity
          } to ${invoiceViewObj?.services[index]?.quantity + 1}`,
        })
      );
    }

    dispatch(
      handleInvoiceTable({
        check: 'insuranceEdit',
      })
    );
    dispatch(handleInvoiceStatus(true));
  };

  const renderServiceList = () => {
    return (
      <>
        {servicesPackagesList?.total_rows !== 0 ? (
          <Box marginTop={2}>
            <MuiTable headlist={serviceTitles}>
              {servicesPackagesList?.map((item) => (
                <TableRow key={item?.id}>
                  <TableCell>{item?.service_code}</TableCell>
                  <TableCell>{item?.service_description_english}</TableCell>
                  <TableCell>{item?.price}</TableCell>
                  <TableCell>{item?.net_amount}</TableCell>
                  <TableCell align="center">
                    <AddBoxIcon sx={SvgIconStyle} onClick={() => handleAdd('Service', item)} />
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
          <NoData value={t('services')} />
        )}
      </>
    );
  };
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
          <NoData value={t('services')} />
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
    dispatch(GetServicesPackages(body));
    setOpen(true);
  };

  return (
    <>
      <MuiSubmitBtn
        variant="text"
        textSize="1rem"
        marginLeft="0px"
        width="7rem"
        type="button"
        startIcon={<AddIcon />}
        text={t('Add Item')}
        onClick={() => handleAddService()}
      />
      <MuiSideModal open={open} close={() => setOpen(false)} title="services & packages">
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs value={tabvalue} onChange={handleChange} aria-label="basic tabs example">
            <Tab label="services" {...a11yProps(0)} />
            <Tab label="packages" {...a11yProps(1)} />
          </Tabs>
        </Box>
        <Grid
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
        </Grid>
        <TabPanel value={tabvalue} index={0}>
          {renderServiceList()}
        </TabPanel>
        <TabPanel value={tabvalue} index={1}>
          {renderPackageList()}
        </TabPanel>
      </MuiSideModal>
    </>
  );
};

export default AddInvoiceInsuranceItem;

const serviceTitles = ['code', 'description', 'price', 'net_amount', 'action'];
const packageTitles = ['code', 'description', 'price', 'price', 'action'];
