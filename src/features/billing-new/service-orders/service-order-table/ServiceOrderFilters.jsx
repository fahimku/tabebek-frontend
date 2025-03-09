import React, { useEffect, useRef, useState } from 'react';
import { Autocomplete, Grid, MenuItem, TextField } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiSelect from 'src/components/form/MuiSelect';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { GetDoctorsBUApi } from 'src/features/reports/config/ReportsApi';
import CreatedByAutoComplete from '../../components/CreatedByAutoComplete';
import { handleSOFilters } from '../config/ServiceOrderSlice';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import SearchPatientForFilter from 'src/components/ui/SearchPatientForFilter';
import SearchCreatedByForFilter from 'src/components/ui/SearchCreatedByForFilter';

const ServiceOrderFilters = ({ isClear, setIsClear, fetchList }) => {
  const dispatch = useDispatch();
  const { soFilterObj } = useSelector((state) => state.ServiceOrderSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const buID = logedinBusinessunitList.length > 0 && logedinBusinessunitList[0]?.id;

  const [doctors, setDoctors] = useState([]);
  const serviceOrderRef = useRef(null)
  useEffect(() => {
    if (!serviceOrderRef.current) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Enter') {
        event.preventDefault(); // Prevent default form submission behavior
        fetchList(0, 10);
      }
    };

    const inputElement = serviceOrderRef.current;
    inputElement.addEventListener('keydown', handleKeyDown);

    return () => {
      inputElement.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleBUChange = (newValue) => {
    dispatch(
      handleSOFilters({
        check: 'changeValue',
        name: 'business_unit_id',
        value: newValue,
      })
    );
  };

  const handlePatientChange = (newValue) => {
    setIsClear(false);
    dispatch(
      handleSOFilters({
        check: 'changeValue',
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
      handleSOFilters({
        check: 'changeValue',
        name: 'staff_id',
        value: newValue,
      })
    );
  };

  const handleAptId = (newValue) => {
    dispatch(
      handleSOFilters({
        check: 'changeValue',
        name: 'appointment_number',
        value: newValue,
      })
    );
  };

  const handleDraftId = (newValue) => {
    dispatch(
      handleSOFilters({
        check: 'changeValue',
        name: 'draft_number',
        value: newValue,
      })
    );
  };

  const handleOrderId = (newValue) => {
    dispatch(
      handleSOFilters({
        check: 'changeValue',
        name: 'order_number',
        value: newValue,
      })
    );
  };

  const handleBillType = (newValue) => {
    dispatch(
      handleSOFilters({
        check: 'changeValue',
        name: 'bill_type',
        value: newValue,
      })
    );
  };
  const handleStatus = (newValue) => {
    dispatch(
      handleSOFilters({
        check: 'changeValue',
        name: 'status',
        value: newValue,
      })
    );
  };

  const handleCreatedByName = (newValue) => {
    setIsClear(false);
    dispatch(
      handleSOFilters({
        check: 'changeValue',
        name: 'created_by_id',
        value: newValue,
      })
    );
  };

  const handleStartDate = (newValue) => {
    dispatch(
      handleSOFilters({
        check: 'changeValue',
        name: 'start_date',
        value: newValue,
      })
    );
  };

  const handleEndDate = (newValue) => {
    dispatch(
      handleSOFilters({
        check: 'changeValue',
        name: 'end_date',
        value: newValue,
      })
    );
  };

  const handleFilter = () => {
    fetchList(0, 10);
  };

  const handleKeyPress = (event) => {
    if (event?.key === 'Enter') {
      fetchList(0, 10);
    }
  };



  return (
    <>
      <Grid container spacing={2} noValidate ref={serviceOrderRef}>
        {/* <Grid item xs={12} sm={6} md={3} xl={2}>
          <Autocomplete
            name="business_unit_id"
            size="small"
            fullWidth
            options={logedinBusinessunitList}
            getOptionLabel={(option) => option?.name || ''}
            value={soFilterObj?.business_unit_id}
            onChange={(e, newValue) => handleBUChange(newValue)}
            renderInput={(params) => <TextField focused {...params} label={t('branch')} placeholder={t('choose')} />}
            onKeyDown={handleKeyPress}
          />
        </Grid> */}
        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <SearchPatientForFilter
            pObj={soFilterObj?.patient_id}
            onObjChange={handlePatientChange}
            isClear={isClear}
          // handleKeyDown={handleKeyPress}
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
            value={soFilterObj?.staff_id}
            onChange={(e, newValue) => handleDoctorChange(newValue)}
            onOpen={() => handleDocOpen()}
            renderInput={(params) => (
              <TextField focused {...params} label={t('practitioner')} placeholder={t('choose')} />
            )}
          // onKeyDown={handleKeyPress}
          />
        </Grid>
        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <MuiTextField
            name="draft_number"
            label={t('draft_number')}
            required={false}
            placeholder="123456"
            // handleKeyDown={handleKeyPress}
            inputValue={soFilterObj?.draft_number}
            changehandler={(newValue) => handleDraftId(newValue)}
          />
        </Grid>
        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <MuiTextField
            name="order_number"
            label={t('order_number')}
            required={false}
            placeholder="123456"
            inputValue={soFilterObj?.order_number}
            changehandler={(newValue) => handleOrderId(newValue)}
          // handleKeyDown={handleKeyPress}
          />
        </Grid>
        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <MuiTextField
            name="appointment_number"
            label={t('appointment_id')}
            required={false}
            placeholder="123456"
            inputValue={soFilterObj?.appointment_number}
            changehandler={(newValue) => handleAptId(newValue)}
          // handleKeyDown={handleKeyPress}
          />
        </Grid>
        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <MuiSelect
            name="status"
            label={t('status')}
            value={soFilterObj?.status}
            changeHandler={(newValue) => handleStatus(newValue)}
          // handleKeyDown={handleKeyPress}
          >
            <MenuItem value="">Choose</MenuItem>
            {statusList.map((item) => (
              <MenuItem value={item}>{item}</MenuItem>
            ))}
          </MuiSelect>
        </Grid>
        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <MuiSelect
            name="bill_type"
            label={t('bill_type')}
            value={soFilterObj?.bill_type}
            changeHandler={(newValue) => handleBillType(newValue)}
          // handleKeyDown={handleKeyPress}
          >
            <MenuItem value="">Choose</MenuItem>
            {billTypeList.map((item) => (
              <MenuItem value={item}>{item}</MenuItem>
            ))}
          </MuiSelect>
        </Grid>
        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <SearchCreatedByForFilter
            modName="service order"
            createByObj={soFilterObj?.created_by_id}
            onObjChange={handleCreatedByName}
            isClear={isClear}
          // handleKeyDown={handleKeyPress}
          />
        </Grid>
        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <CustomDatePicker
            label={t('start_date')}
            selected={soFilterObj?.start_date}
            onChange={(date) => handleStartDate(date)}
          // onKeyDown={handleKeyPress}
          />
        </Grid>
        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <CustomDatePicker
            label={t('end_date')}
            selected={soFilterObj?.end_date}
            onChange={(date) => handleEndDate(date)}
          // onKeyDown={handleKeyPress}
          />
        </Grid>
        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <MuiSubmitBtn marginLeft="0" variant="outlined" text={t('filter')} onClick={() => handleFilter()} />
        </Grid>
      </Grid>
    </>
  );
};

export default ServiceOrderFilters;

const billTypeList = ['Cash', 'Insurance', 'Credit'];
const statusList = [
  'Draft',
  'Cancelled',
  'To Deliver and Bill',
  'To Deliver',
  'To Bill',
  'Completed',
  'On Hold',
  'Closed',
  'Returned',
];
