import { Box, Grid, IconButton, MenuItem } from '@mui/material';
import { t } from 'i18next';
import React, { useCallback, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import MuiDatePicker from '../../../components/form/MuiDatePicker';
import MuiTextField from '../../../components/form/MuiTextField';
import { debounceFunc, getDateFormate } from '../../../constants/helper';
import { HeadTitle, TitleWrapper, Wrapper } from '../../../services/shared/sharedStyle';
import { PatientCreditNotes } from '../config/BillingApi';
import AddIcon from '@mui/icons-material/Add';
import SearchInvoicePatient from '../blocks/invoice-blocks/invoice-table/SearchInvoicePatient';
import { useRef } from 'react';
import { invoiceWrapper } from './Invoices';
import { useEffect } from 'react';
import MuiSelect from 'src/components/form/MuiSelect';
import PermissionsGate from 'src/routes/permissions/PermissionsGate';
import CreditNoteListTable from '../blocks/credit-note-block/CreditNoteListTable';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import SearchCreatedBy from '../blocks/SearchCreatedBy';
import SearchApprovedBy from '../blocks/SearchApprovedBy';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
import ImportExportDropdownCreditNote from '../blocks/credit-note-block/ImportExportDropdownCreditNote';
import FilterGroupIcons from 'src/components/ui/FilterGroupIcons';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import GoBack from 'src/components/ui/GoBack';

const CreditNotes = () => {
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
      bill_type: '',
      draft_number: '',
      credit_number: '',
      credit_note_status: '',
      created_by_id: '',
      approved_by_id: '',
    },
  });
  const { patientCreditNotesList } = useSelector((state) => state.BillingSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { billing_credit_note } = roleHasPermissionList;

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
    bill_type: watch('bill_type'),
    draft_number: watch('draft_number'),
    credit_number: watch('credit_number'),
    credit_note_status: watch('credit_note_status'),
    created_by_id: watch('created_by_id'),
    approved_by_id: watch('approved_by_id'),
  };

  const fetchData = () => {
    setLoading(true);
    body.credit_number = watch('credit_number') || '';
    body.patient_id = watch('patient_id') || '';
    body.bill_type = watch('bill_type') || '';
    body.draft_number = watch('draft_number') || '';
    body.credit_number = watch('credit_number') || '';
    body.credit_note_status = watch('credit_note_status') || '';
    body.start_date = watch('start_date') ? getDateFormate(watch('start_date')) : null;
    body.end_date = watch('end_date') ? getDateFormate(watch('end_date')) : null;
    body.created_by_id = watch('created_by_id') || '';
    body.approved_by_id = watch('approved_by_id') || '';
    dispatch(PatientCreditNotes(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setTotalRows(data?.total_rows);
          setLoading(false);
        }
      });
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    fetchData();
  }, []);

  const handlePatientName = (newValue) => {
    setIsClear(false);
    setValue('patient_id', newValue || '');
    body.patient_id = newValue || '';
    fetchData();
  };

  const handleBillType = (newValue) => {
    body.status = newValue;
    fetchData();
  };
  const handleCreditNoteStatus = (newValue) => {
    body.credit_note_status = newValue;
    fetchData();
  };

  const handleDraftNo = useCallback(
    debounceFunc((newValue) => {
      draftRef.current = newValue;
      body.draft_number = draftRef.current;
      return fetchData();
    }, 1000),
    []
  );

  const handleReceiptNo = useCallback(
    debounceFunc((newValue) => {
      receiptRef.current = newValue;
      body.credit_number = receiptRef.current;
      return fetchData();
    }, 1000),
    []
  );

  const handleCreatedByName = (newValue) => {
    setIsClear(false);
    setValue('created_by_id', newValue || '');
    body.created_by_id = newValue || '';
    fetchData();
  };

  const handleApprovedByName = (newValue) => {
    setIsClear(false);
    setValue('approved_by_id', newValue || '');
    body.approved_by_id = newValue || '';
    fetchData();
  };

  const handleStartDate = (newValue) => {
    body.start_date = getDateFormate(newValue);
    fetchData();
  };

  const handleEndDate = (newValue) => {
    body.end_date = getDateFormate(newValue);
    fetchData();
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

  const filters = (
    <Grid container spacing={2} marginTop={0} component="form" noValidate>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <SearchInvoicePatient fetchData={handlePatientName} isClear={isClear} />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiTextField
          name="credit_number"
          label={t('Credit No.')}
          placeholder="123456"
          changehandler={(newValue) => handleReceiptNo(newValue)}
          required={false}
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
          required={false}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiSelect
          name="bill_type"
          label="Bill Type"
          changeHandler={(newValue) => handleBillType(newValue)}
          control={control}
          rules={{
            required: false,
          }}
        >
          <MenuItem value="">All</MenuItem>
          {['Cash', 'Insurance', 'Credit'].map((item) => (
            <MenuItem key={item} value={item}>
              {item}
            </MenuItem>
          ))}
        </MuiSelect>
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiSelect
          name="credit_note_status"
          label="Status"
          changeHandler={(newValue) => handleCreditNoteStatus(newValue)}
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
        <SearchCreatedBy fetchData={handleCreatedByName} modName="creadit note" isClear={isClear} />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <SearchApprovedBy fetchData={handleApprovedByName} modName="creadit note" isClear={isClear} />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiDatePicker
          name="start_date"
          label={t('Start Date')}
          maxDate={watch('end_date')}
          handleChange={(newValue) => handleStartDate(newValue)}
          inputFormat="dd-MM-yyyy"
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiDatePicker
          name="end_date"
          label={t('End Date')}
          minDate={watch('start_date')}
          isfuture={true}
          handleChange={(newValue) => handleEndDate(newValue)}
          inputFormat="dd-MM-yyyy"
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
    </Grid>
  );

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
          {t('Credit Notes')}
        </HeadTitle>
        <Wrapper>
          <FilterGroupIcons isShow={isShow} handleFilter={handleFilter} handleRefresh={clearFilters} />
          <PermissionsGate access={billing_credit_note?.add}>
            <MuiSubmitBtn
              text="new"
              type="button"
              width="5rem"
              height="2rem"
              textSize="16px"
              startIcon={<AddIcon />}
              onClick={() => navigate('/billing/credit-note/create-credit-note')}
            />
          </PermissionsGate>
          <ImportExportDropdownCreditNote watch={watch} />
        </Wrapper>
      </TitleWrapper>
      <Box sx={invoiceWrapper}>
        <CreditNoteListTable
          tableData={patientCreditNotesList?.data}
          filters={isShow ? filters : ''}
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

export default CreditNotes;
