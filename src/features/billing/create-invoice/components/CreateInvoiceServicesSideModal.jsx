import React, { useState } from 'react';
import { Box, Grid, Tab, Tabs } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiSideModal from 'src/components/ui/MuiSideModal';
import MuiTextField from 'src/components/form/MuiTextField';
import { TabPanel, a11yProps } from 'src/components/ui/TabPanel';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import AddIcon from '@mui/icons-material/Add';
import {
  BUServiceClassification,
  BUServiceSubClassification,
} from 'src/features/Inventory/pages/services/config/ServicesApi';
import { debounceFunc } from 'src/constants/helper';
import { useRef } from 'react';
import { GetInvoiceServicesList } from 'src/features/billing/config/BillingApi';
import { isInvoiceType } from 'src/features/billing/utils/UpdateCashInvoice';
import ServicesPart from './ServicesPart';
import PackagesPart from './PackagesPart';
import { useEffect } from 'react';

const CreateInvoiceServicesSideModal = ({ invType, invoiceDataObj }) => {
  const dispatch = useDispatch();
  const searchRef = useRef();
  const fetchRef = useRef(false);
  const { control, setValue, watch, reset } = useForm({
    defaultValues: {
      search: '',
      classification_id: '',
      sub_classification_id: '',
    },
  });
  // const { invoiceDataObj } = useSelector((state) => state.CreateInvoiceSlice);
  const { invoiceSersPkgsList } = useSelector((state) => state.BillingSlice);
  const { serviceClassificationList, serviceSubClassificationList } = useSelector((state) => state.ServiceSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { invoice_add_service, invoice_add_package } = roleHasPermissionList;

  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [tabvalue, setTabValue] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const body = {
    start_point: 0,
    limit: rowsPerPage,
    type: 'Service',
    search: watch('search'),
    classification_id: watch('classification_id'),
    sub_classification_id: watch('sub_classification_id'),
    patient_id: {
      id: invoiceDataObj?.patient_id,
      bill_type: isInvoiceType(invoiceDataObj?.patient_type),
    },
    service_type_id: {},
    sub_specialty_id: {},
    practitioner_id: invoiceDataObj?.staff_id,
  };

  const handleList = (type) => {
    setLoading(true);
    body.type = type;
    body.search = watch('search');
    body.classification_id = watch('classification_id');
    body.sub_classification_id = watch('sub_classification_id');
    dispatch(GetInvoiceServicesList(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) setLoading(false);
      });
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    if (invoiceDataObj?.patient_type) {
      handleList(tabvalue === 0 ? 'Service' : 'Package');
    }
  }, []);

  const handleSearch = debounceFunc((newValue) => {
    searchRef.current = newValue;
    body.search = searchRef.current;
    return handleList(tabvalue === 0 ? 'Service' : 'Package');
  }, 1000);

  const handleClassification = (data) => {
    body.classification_id = data;
    setValue('sub_classification_id', {});
    if (data?.id) dispatch(BUServiceSubClassification(data?.id));
    handleList(tabvalue === 0 ? 'Service' : 'Package');
  };

  const handleSubClassification = (data) => {
    body.sub_classification_id = data;
    handleList(tabvalue === 0 ? 'Service' : 'Package');
  };

  const handlePageChange = (page) => {
    body.start_point = page - 1;
    // handleList(tabvalue === 0 ? 'Service' : 'Package');
  };

  const handlePerRowsChange = (newPerPage, page) => {
    body.start_point = 0;
    body.limit = newPerPage;
    // handleList(tabvalue === 0 ? 'Service' : 'Package');
    setRowsPerPage(newPerPage);
  };

  const handleChange = (_, newValue) => {
    setTabValue(newValue);
    reset();
    body.search = '';
    body.classification_id = null;
    body.sub_classification_id = null;
    body.page = 0;
    body.rowsPerPage = 10;
    handleList(newValue === 0 ? 'Service' : 'Package');
  };

  const handleAddItem = () => {
    handleList(tabvalue === 0 ? 'Service' : 'Package');
    setOpen(true);
  };

  const filters = (
    <Grid container spacing={2} marginTop component="form" noValidate>
      <Grid item xs={12} md={4}>
        <MuiTextField
          name="search"
          placeholder={t('Search')}
          changehandler={(newValue) => handleSearch(newValue)}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={4}>
        <MuiAutoComplete
          name="classification_id"
          placeholder={t('Classification')}
          control={control}
          list={serviceClassificationList}
          getOptionLabel={(option) => option.name || ''}
          onOpen={() => {
            dispatch(BUServiceClassification());
          }}
          changehandler={(data) => handleClassification(data)}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={4}>
        <MuiAutoComplete
          name="sub_classification_id"
          placeholder={t('Sub Classification')}
          control={control}
          list={serviceSubClassificationList}
          changehandler={(data) => handleSubClassification(data)}
          getOptionLabel={(option) => option.name || ''}
          rules={{
            required: false,
          }}
        />
      </Grid>
    </Grid>
  );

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
        onClick={() => handleAddItem()}
      />
      <MuiSideModal open={open} close={() => setOpen(false)} title="services & packages">
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs value={tabvalue} onChange={handleChange} aria-label="basic tabs example">
            {invoice_add_service?.view && <Tab label="services" {...a11yProps(0)} />}
            {invoice_add_package?.view && <Tab label="packages" {...a11yProps(1)} />}
          </Tabs>
        </Box>

        {invoice_add_service?.view && (
          <TabPanel value={tabvalue} index={0}>
            <ServicesPart
              data={invoiceSersPkgsList?.data}
              filters={filters}
              handlePerRowsChange={handlePerRowsChange}
              handlePageChange={handlePageChange}
              totalRows={invoiceSersPkgsList?.total_rows}
              loading={loading}
              invType={invType}
            />
          </TabPanel>
        )}
        {invoice_add_package?.view && (
          <TabPanel value={tabvalue} index={1}>
            <PackagesPart
              data={invoiceSersPkgsList?.data}
              filters={filters}
              handlePerRowsChange={handlePerRowsChange}
              handlePageChange={handlePageChange}
              totalRows={invoiceSersPkgsList?.total_rows}
              loading={loading}
              invType={invType}
            />
          </TabPanel>
        )}
      </MuiSideModal>
    </>
  );
};

export default CreateInvoiceServicesSideModal;
