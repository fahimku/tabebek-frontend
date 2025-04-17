import { Autocomplete, Grid, MenuItem, TextField } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiSelect from 'src/components/form/MuiSelect';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import SearchPatientForFilter from 'src/components/ui/SearchPatientForFilter';
import { handleInvFilters } from '../config/SalesInvoiceSlice';
import { GetDoctorsBUApi } from 'src/features/reports/config/ReportsApi';
import SearchCreatedByForFilter from 'src/components/ui/SearchCreatedByForFilter';
import SearchApprovedByForFilter from 'src/components/ui/SearchApprovedByForFilter';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';

const InvTableFilters = ({ isClear, setIsClear, fetchList }) => {
  const dispatch = useDispatch();
  const { invFilterObj, businessUnitList } = useSelector((state) => state.SalesInvoiceSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const buID = logedinBusinessunitList.length > 0 && logedinBusinessunitList[0]?.id;

  const [doctors, setDoctors] = useState([]);
  const salesInvoiceRef = useRef(null);

  const handlePatientChange = (newValue) => {
    setIsClear(false);
    dispatch(
      handleInvFilters({
        check: 'CHANGE_VALUE',
        name: 'patient_id',
        value: newValue,
      })
    );
  };

  const handleDocOpen = () => {
    if (doctors?.length === 0 && buID) {
      dispatch(GetDoctorsBUApi(buID))
        .unwrap()
        .then(({ data }) => {
          setDoctors(data?.data || []);
        });
    }
  };

  const handleDoctorChange = (newValue) => {
    dispatch(
      handleInvFilters({
        check: 'CHANGE_VALUE',
        name: 'staff_id',
        value: newValue,
      })
    );
  };

  const handleInvChange = (newValue) => {
    dispatch(
      handleInvFilters({
        check: 'CHANGE_VALUE',
        name: 'invoice_number',
        value: newValue,
      })
    );
  };

  const handleDraftChange = (newValue) => {
    dispatch(
      handleInvFilters({
        check: 'CHANGE_VALUE',
        name: 'draft_number',
        value: newValue,
      })
    );
  };

  const handleApptIDChange = (newValue) => {
    dispatch(
      handleInvFilters({
        check: 'CHANGE_VALUE',
        name: 'appointment_number',
        value: newValue,
      })
    );
  };

  const handleInvStatus = (newValue) => {
    dispatch(
      handleInvFilters({
        check: 'CHANGE_VALUE',
        name: 'invoice_status',
        value: newValue,
      })
    );
  };
  const handleInvBusinessUnitChange = (newValue) => {
    dispatch(
      handleInvFilters({
        check: 'CHANGE_VALUE',
        name: 'business_unit_id',
        value: newValue,
      })
    );
  };

  const handleBillType = (newValue) => {
    var typeValue = '';
    if (newValue === 'Cash') typeValue = newValue;
    else if (newValue === 'Insurance') {
      typeValue = 'Insurance,Cash Insurance,Credit Insurance';
    } else {
      typeValue = 'Credit,Credit Insurance,Cash Credit';
    }
    dispatch(
      handleInvFilters({
        check: 'CHANGE_VALUE',
        name: 'bill_type',
        value: newValue,
      })
    );
  };

  const handleInvSection = (newValue) => {
    dispatch(
      handleInvFilters({
        check: 'CHANGE_VALUE',
        name: 'section',
        value: newValue,
      })
    );
  };

  const handleCreatedByName = (newValue) => {
    setIsClear(false);
    dispatch(
      handleInvFilters({
        check: 'CHANGE_VALUE',
        name: 'created_by_id',
        value: newValue,
      })
    );
  };

  const handleApprovedByName = (newValue) => {
    setIsClear(false);
    dispatch(
      handleInvFilters({
        check: 'CHANGE_VALUE',
        name: 'approved_by_id',
        value: newValue,
      })
    );
  };

  const handleStartDate = (newValue) => {
    dispatch(
      handleInvFilters({
        check: 'CHANGE_VALUE',
        name: 'start_date',
        value: newValue,
      })
    );
  };

  const handleEndDate = (newValue) => {
    dispatch(
      handleInvFilters({
        check: 'CHANGE_VALUE',
        name: 'end_date',
        value: newValue,
      })
    );
  };

  const handleFilter = () => {
    fetchList(0, 10);
  };

  const handleKeyPress = (event) => {
    // if (event?.key === 'Enter') {
    //   fetchList(0, 10);
    // }
  };

  useEffect(() => {
    if (!salesInvoiceRef.current) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Enter') {
        event.preventDefault(); // Prevent default form submission behavior
        fetchList(0, 10);
      }
    };

    const inputElement = salesInvoiceRef.current;
    inputElement.addEventListener('keydown', handleKeyDown);

    return () => {
      inputElement.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <>
      <Grid container spacing={2} marginTop marginBottom ref={salesInvoiceRef} noValidate>
        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <MuiAutoComplete
            name="business_unit_id"
            label={t('business_unit')}
            disableClearable={true}
            list={logedinBusinessunitList || []}
            value={invFilterObj?.business_unit_id || ''}
            isOptionEqualToValue={(option, value) => option.id === value.id}
            getOptionLabel={(option) => option?.name || ''}
            changehandler={(newValue) => handleInvBusinessUnitChange(newValue)}
          />
        </Grid>
        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <SearchPatientForFilter
            pObj={invFilterObj?.patient_id}
            onObjChange={handlePatientChange}
            isClear={isClear}
            handleKeyDown={handleKeyPress}
          />
        </Grid>
        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <Autocomplete
            name="staff_id"
            size="small"
            fullWidth
            // sx={insuranceStyle}
            options={doctors}
            getOptionLabel={(option) => option?.name || ''}
            value={invFilterObj?.staff_id}
            onChange={(e, newValue) => handleDoctorChange(newValue)}
            onOpen={() => handleDocOpen()}
            renderInput={(params) => (
              <TextField focused {...params} label={t('practitioner')} placeholder={t('choose')} />
            )}
            onKeyDown={handleKeyPress}
          />
        </Grid>
        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <MuiTextField
            name="invoice_number"
            label={t('invoice_number')}
            placeholder="123456"
            required={false}
            inputValue={invFilterObj?.invoice_number}
            changehandler={(newValue) => handleInvChange(newValue)}
            handleKeyDown={handleKeyPress}
          />
        </Grid>
        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <MuiTextField
            name="draft_number"
            label={t('draft_number')}
            placeholder="123456"
            required={false}
            inputValue={invFilterObj?.draft_number}
            changehandler={(newValue) => handleDraftChange(newValue)}
            handleKeyDown={handleKeyPress}
          />
        </Grid>
        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <MuiTextField
            name="appointment_number"
            label={t('appointment_id')}
            placeholder="123456"
            required={false}
            inputValue={invFilterObj?.appointment_number}
            changehandler={(newValue) => handleApptIDChange(newValue)}
            handleKeyDown={handleKeyPress}
          />
        </Grid>
        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <MuiSelect
            name="invoice_status"
            label={t('status')}
            value={invFilterObj?.invoice_status}
            changeHandler={(newValue) => handleInvStatus(newValue)}
            handleKeyDown={handleKeyPress}
          >
            <MenuItem value="">{t('all')}</MenuItem>
            {invoiceTypeList.map((item) => (
              <MenuItem key={item} value={item}>
                {item}
              </MenuItem>
            ))}
          </MuiSelect>
        </Grid>
        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <MuiSelect
            name="bill_type"
            label={t('bill_type')}
            value={invFilterObj?.bill_type}
            changeHandler={(newValue) => handleBillType(newValue)}
            handleKeyDown={handleKeyPress}
          >
            <MenuItem value="">{t('all')}</MenuItem>
            {billTypeList.map((item) => (
              <MenuItem key={item} value={item}>
                {item}
              </MenuItem>
            ))}
          </MuiSelect>
        </Grid>
        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <SearchCreatedByForFilter
            modName="invoice"
            createByObj={invFilterObj?.created_by_id}
            onObjChange={handleCreatedByName}
            isClear={isClear}
            handleKeyDown={handleKeyPress}
          />
        </Grid>
        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <SearchApprovedByForFilter
            modName="invoice"
            approveByObj={invFilterObj?.approved_by_id}
            onObjChange={handleApprovedByName}
            isClear={isClear}
            handleKeyDown={handleKeyPress}
          />
        </Grid>
        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <MuiSelect
            name="section"
            label={t('Section')}
            value={invFilterObj?.section}
            changeHandler={(newValue) => handleInvSection(newValue)}
            // handleKeyDown={handleKeyPress}
          >
            <MenuItem value="">{t('all')}</MenuItem>
            {invSecList.map((item) => (
              <MenuItem key={item} value={item}>
                {item}
              </MenuItem>
            ))}
          </MuiSelect>
        </Grid>
        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <CustomDatePicker
            label={t('start_date')}
            selected={invFilterObj?.start_date}
            onChange={(date) => handleStartDate(date)}
            onKeyDown={handleKeyPress}
          />
        </Grid>
        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <CustomDatePicker
            label={t('end_date')}
            selected={invFilterObj?.end_date}
            onChange={(date) => handleEndDate(date)}
            onKeyDown={handleKeyPress}
          />
        </Grid>
        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <MuiSubmitBtn marginLeft="0" variant="outlined" text={t('filter')} onClick={() => handleFilter()} />
        </Grid>
      </Grid>
    </>
  );
};

export default InvTableFilters;

const billTypeList = ['Cash', 'Insurance', 'Credit'];
const invSecList = ['Tax Invoice', 'Credit Note'];
const invoiceTypeList = ['Draft', 'Paid', 'Unpaid', 'Partially Paid', 'Cancelled', 'Deleted'];
