import { Box, Grid, MenuItem } from '@mui/material';
import { t } from 'i18next';
import React, { useCallback, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import MuiDatePicker from '../../../components/form/MuiDatePicker';
import MuiTextField from '../../../components/form/MuiTextField';
import { getDateFormate } from '../../../constants/helper';
import { boxWrapper, HeadTitle, TitleWrapper, Wrapper } from '../../../services/shared/sharedStyle';
import { GetReceipts, ReceiptCustomers } from '../config/BillingApi';
import AddIcon from '@mui/icons-material/Add';
import SearchInvoicePatient from '../blocks/invoice-blocks/invoice-table/SearchInvoicePatient';
import { useRef } from 'react';
import ReceiptTable from '../blocks/receipts-block/ReceiptTable';
import { useEffect } from 'react';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiSelect from 'src/components/form/MuiSelect';
import PermissionsGate from 'src/routes/permissions/PermissionsGate';
import { handleReceiptStatus } from '../config/BillingSlice';
import SearchCreatedBy from '../blocks/SearchCreatedBy';
import SearchApprovedBy from '../blocks/SearchApprovedBy';
import { handlePaymentReset } from 'src/features/billing-new/payments/config/BillsPaymentSlice';
import ImportExportDropdownReceipt from '../blocks/receipts-block/ImportExportDropdownReceipt';
import GoBack from 'src/components/ui/GoBack';
import FilterGroupIcons from 'src/components/ui/FilterGroupIcons';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import CustomDatePicker from 'src/components/form/ReactDatePicker';

const Receipts = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const navigate = useNavigate();
  const receiptRef = useRef();
  const draftRef = useRef();
  const { control, watch, setValue, reset } = useForm({
    defaultValues: {
      start_date: null,
      end_date: null,
      patient_id: '',
      draft_number: '',
      receipt_number: '',
      insurance_credit_id: '',
      status: '',
      receipt_type: '',
      created_by_id: '',
      approved_by_id: '',
      business_unit_id: '',
      customer_id: '',
    },
  });
  const { receiptsList, receiptCustomersList } = useSelector((state) => state.BillingSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { billing_draft_payment } = roleHasPermissionList;
  const paymentRef = useRef(null);

  const [loading, setLoading] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);
  const [isShow, setIsShow] = useState(true);
  const [isClear, setIsClear] = useState(false);

  const body = {
    start_point: 0,
    limit: rowsPerPage,
    start_date: null,
    end_date: null,
    patient_id: watch('patient_id'),
    draft_number: '',
    receipt_number: watch('receipt_number'),
    insurance_credit_id: '',
    status: '',
    receipt_type: '',
    created_by_id: watch('created_by_id'),
    approved_by_id: watch('approved_by_id'),
    business_unit_id: '',
    customer_id: '',
    receipt_type: '',
  };

  const fetchData = () => {
    var rectpType = '';
    if (watch('receipt_type') === 'Receipt') {
      rectpType = 'Receive';
    }
    if (watch('receipt_type') === 'Payment') {
      rectpType = 'Pay';
    }
    setLoading(true);
    body.receipt_number = watch('receipt_number') || '';
    body.patient_id = watch('patient_id') || '';
    body.draft_number = watch('draft_number') || '';
    body.receipt_number = watch('receipt_number') || '';
    body.insurance_credit_id = watch('insurance_credit_id')?.id || '';
    body.start_date = watch('start_date') ? getDateFormate(watch('start_date')) : null;
    body.end_date = watch('end_date') ? getDateFormate(watch('end_date')) : null;
    body.status = watch('status');
    body.created_by_id = watch('created_by_id') || '';
    body.approved_by_id = watch('approved_by_id') || '';
    body.business_unit_id = watch('business_unit_id') || '';
    body.customer_id = watch('customer_id') || '';
    body.receipt_type = rectpType || '';

    dispatch(GetReceipts(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setTotalRows(data?.total_rows);
          setLoading(false);
        }
      });
  };

  useEffect(() => {
    dispatch(handleReceiptStatus(false));
    if (fetchRef.current) return;
    fetchRef.current = true;
    fetchData();
  }, []);

  const handlePatientName = (newValue) => {
    setIsClear(false);
    setValue('patient_id', newValue || '');
    body.patient_id = newValue || '';
  };

  const handleRcptStatus = (newValue) => {
    body.status = newValue;
  };

  const handleRcptType = (newValue) => {
    body.receipt_type = newValue;
  };

  const handleDraftNo = (newValue) => {
    draftRef.current = newValue;
    body.draft_number = newValue;
  };

  const handleReceiptNo = (newValue) => {
    receiptRef.current = newValue;
    body.receipt_number = newValue;
  };

  const handleCustomer = (newValue) => {
    body.insurance_credit_id = newValue?.id || '';
  };

  const handleCreatedByName = (newValue) => {
    setIsClear(false);
    setValue('created_by_id', newValue || '');
    body.created_by_id = newValue || '';
  };

  const handleApprovedByName = (newValue) => {
    setIsClear(false);
    setValue('approved_by_id', newValue || '');
    body.approved_by_id = newValue || '';
  };

  const handleStartDate = (newValue) => {
    setValue('start_date', newValue);
    body.start_date = getDateFormate(newValue);
  };

  const handleEndDate = (newValue) => {
    setValue('end_date', newValue);
    body.end_date = getDateFormate(newValue);
  };

  const handlePageChange = useCallback((page) => {
    body.start_point = page - 1;
    fetchData();
  }, []);

  const handlePerRowsChange = useCallback((newPerPage, page) => {
    body.start_point = 0;
    body.limit = newPerPage;
    fetchData();
    setRowsPerPage(newPerPage);
  }, []);

  const handlePaymentFilter = () => {
    fetchData();
  };

  const handleKeyPress = (event) => {
    if (event?.key === 'Enter') {
      handlePaymentFilter();
    }
  };

  useEffect(() => {
    if (!paymentRef.current) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Enter') {
        event.preventDefault(); // Prevent default form submission behavior
        handlePaymentFilter();
      }
    };

    const inputElement = paymentRef.current;
    inputElement.addEventListener('keydown', handleKeyDown);

    return () => {
      inputElement.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const filters = (
    <Grid container spacing={2} marginTop={0} ref={paymentRef}>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <SearchInvoicePatient fetchData={handlePatientName} isClear={isClear} />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiAutoComplete
          name="insurance_credit_id"
          label={t('Customer')}
          placeholder="Choose"
          list={receiptCustomersList}
          getOptionLabel={(option) => option?.name || ''}
          changehandler={(newValue) => handleCustomer(newValue)}
          onOpen={() => {
            if (receiptCustomersList?.length === 0) {
              dispatch(ReceiptCustomers());
            }
          }}
          // handleKeyDown={handleKeyPress}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiTextField
          name="draft_number"
          label={t('Draft No.')}
          placeholder="123456"
          changehandler={(newValue) => handleDraftNo(newValue)}
          // handleKeyDown={handleKeyPress}
          required={false}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiTextField
          name="receipt_number"
          label={t('Receipt No.')}
          placeholder="123456"
          changehandler={(newValue) => handleReceiptNo(newValue)}
          required={false}
          // handleKeyDown={handleKeyPress}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiSelect
          name="receipt_type"
          label="Receipt Type"
          changeHandler={(newValue) => handleRcptType(newValue)}
          // handleKeyDown={handleKeyPress}
          control={control}
          rules={{
            required: false,
          }}
        >
          <MenuItem value="">All</MenuItem>
          {['Receipt', 'Payment'].map((item) => (
            <MenuItem key={item} value={item}>
              {item}
            </MenuItem>
          ))}
        </MuiSelect>
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiSelect
          name="status"
          label="Status"
          changeHandler={(newValue) => handleRcptStatus(newValue)}
          // handleKeyDown={handleKeyPress}
          control={control}
          rules={{
            required: false,
          }}
        >
          <MenuItem value="">All</MenuItem>
          {['Draft', 'Approved'].map((item) => (
            <MenuItem key={item} value={item}>
              {item}
            </MenuItem>
          ))}
        </MuiSelect>
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <SearchCreatedBy fetchData={handleCreatedByName} modName="receipt" isClear={isClear} />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <SearchApprovedBy fetchData={handleApprovedByName} modName="receipt" isClear={isClear} />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <CustomDatePicker
          label={t('Start Date')}
          selected={watch('start_date')}
          onChange={(newValue) => handleStartDate(newValue)}
        />
      </Grid>

      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <CustomDatePicker
          label={t('End Date')}
          selected={watch('end_date')}
          onChange={(newValue) => handleEndDate(newValue)}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiSubmitBtn
          marginLeft="0"
          type="button"
          variant="outlined"
          text="Filter"
          onClick={() => handlePaymentFilter()}
        />
      </Grid>
    </Grid>
  );

  const handlePayment = () => {
    dispatch(handlePaymentReset());
    navigate('/billing/receipts/simple-payment');
  };

  const clearFilters = () => {
    reset();
    setIsShow(true);
    setIsClear(true);
    fetchData();
  };

  const handleFilter = () => {
    setIsShow(!isShow);
  };

  return (
    <>
      <TitleWrapper>
        <HeadTitle>
          <GoBack to="/billing" />
          {t('Payments')}
        </HeadTitle>
        <Wrapper>
          <FilterGroupIcons isShow={isShow} handleFilter={handleFilter} handleRefresh={clearFilters} />
          <PermissionsGate access={billing_draft_payment?.add}>
            <MuiSubmitBtn
              text="new"
              type="button"
              width="5rem"
              height="2rem"
              textSize="16px"
              startIcon={<AddIcon />}
              onClick={() => handlePayment()}
            />
          </PermissionsGate>
          <ImportExportDropdownReceipt watch={watch} />
        </Wrapper>
      </TitleWrapper>
      <Box sx={boxWrapper}>
        <Box mb={2}>{isShow ? filters : ''}</Box>
        <ReceiptTable
          tableData={receiptsList?.data}
          loading={loading}
          totalRows={totalRows}
          fetchList={fetchData}
          handlePerRowsChange={handlePerRowsChange}
          handlePageChange={handlePageChange}
        />
      </Box>
    </>
  );
};

export default Receipts;
