import React, { useEffect, useRef, useState } from 'react';
import { Autocomplete, Grid, MenuItem, TextField } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiSelect from 'src/components/form/MuiSelect';
import { GetDoctorsBUApi } from 'src/features/reports/config/ReportsApi';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import SearchPatientForFilter from 'src/components/ui/SearchPatientForFilter';
import SearchCreatedByForFilter from 'src/components/ui/SearchCreatedByForFilter';
import { handleProformaFilters } from '../config/ProformaInvoiceSlice';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { creditCompanyInPerforma, insCompanyInPerforma } from '../config/ProformaInvoiceApi';

const ProformaTableFilters = ({ isClear, setIsClear, fetchList }) => {
  const dispatch = useDispatch();
  const { proformaFilterObj, performaCreditList, performaInsList } = useSelector((state) => state.ProformaInvoiceSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const buID = logedinBusinessunitList?.length > 0 && logedinBusinessunitList[0]?.id;

  const performaRef = useRef(null);

  const [doctors, setDoctors] = useState([]);

  const handlePatientChange = (newValue) => {
    setIsClear(false);
    dispatch(
      handleProformaFilters({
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
    console.log({ newValue });
    dispatch(
      handleProformaFilters({
        check: 'changeValue',
        name: 'staff_id',
        value: newValue,
      })
    );
  };

  const handleAptId = (newValue) => {
    dispatch(
      handleProformaFilters({
        check: 'changeValue',
        name: 'appointment_number',
        value: newValue,
      })
    );
  };

  const handleDraftId = (newValue) => {
    dispatch(
      handleProformaFilters({
        check: 'changeValue',
        name: 'draft_number',
        value: newValue,
      })
    );
  };

  const handleInvId = (newValue) => {
    dispatch(
      handleProformaFilters({
        check: 'changeValue',
        name: 'invoice_number',
        value: newValue,
      })
    );
  };

  const handleZatcaStatus = (newValue) => {
    dispatch(
      handleProformaFilters({
        check: 'changeValue',
        name: 'zatca_status',
        value: newValue,
      })
    );
  };

  const handleBillType = (newValue) => {
    if (newValue === 'Insurance') {
      dispatch(
        handleProformaFilters({
          check: 'changeValue',
          name: 'credit_id',
          value: null,
        })
      );
    } else if (newValue === 'Credit') {
      dispatch(
        handleProformaFilters({
          check: 'changeValue',
          name: 'insurance_id',
          value: null,
        })
      );
    } else {
      dispatch(
        handleProformaFilters({
          check: 'changeValue',
          name: 'credit_id',
          value: null,
        })
      );
      dispatch(
        handleProformaFilters({
          check: 'changeValue',
          name: 'insurance_id',
          value: null,
        })
      );
    }
    dispatch(
      handleProformaFilters({
        check: 'changeValue',
        name: 'bill_type',
        value: newValue,
      })
    );
  };

  const handleInsuranceId = (newValue) => {
    dispatch(
      handleProformaFilters({
        check: 'changeValue',
        name: 'insurance_id',
        value: newValue,
      })
    );
  };

  const handleCreditId = (newValue) => {
    dispatch(
      handleProformaFilters({
        check: 'changeValue',
        name: 'credit_id',
        value: newValue,
      })
    );
  };

  const handleStatus = (newValue) => {
    dispatch(
      handleProformaFilters({
        check: 'changeValue',
        name: 'status',
        value: newValue,
      })
    );
  };

  const handleCreatedByName = (newValue) => {
    setIsClear(false);
    dispatch(
      handleProformaFilters({
        check: 'changeValue',
        name: 'created_by_id',
        value: newValue,
      })
    );
  };

  const handleStartDate = (newValue) => {
    dispatch(
      handleProformaFilters({
        check: 'changeValue',
        name: 'start_date',
        value: newValue,
      })
    );
  };

  const handleEndDate = (newValue) => {
    dispatch(
      handleProformaFilters({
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

  useEffect(() => {
    if (!performaRef.current) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Enter') {
        event.preventDefault(); // Prevent default form submission behavior
        fetchList(0, 10);
      }
    };

    const inputElement = performaRef.current;
    inputElement.addEventListener('keydown', handleKeyDown);

    return () => {
      inputElement.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <>
      <Grid container spacing={2} noValidate ref={performaRef}>
        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <SearchPatientForFilter
            pObj={proformaFilterObj?.patient_id}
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
            value={proformaFilterObj?.staff_id}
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
            inputValue={proformaFilterObj?.draft_number}
            changehandler={(newValue) => handleDraftId(newValue)}
          />
        </Grid>
        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <MuiTextField
            name="invoice_number"
            label={t('Proforma Number')}
            required={false}
            placeholder="123456"
            inputValue={proformaFilterObj?.invoice_number}
            changehandler={(newValue) => handleInvId(newValue)}
            // handleKeyDown={handleKeyPress}
          />
        </Grid>
        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <MuiTextField
            name="appointment_number"
            label={t('appointment_id')}
            required={false}
            placeholder="123456"
            inputValue={proformaFilterObj?.appointment_number}
            changehandler={(newValue) => handleAptId(newValue)}
            // handleKeyDown={handleKeyPress}
          />
        </Grid>
        {/* <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <MuiSelect
            name="status"
            label={t('status')}
            value={proformaFilterObj?.status}
            changeHandler={(newValue) => handleStatus(newValue)}
            handleKeyDown={handleKeyPress}
          >
            <MenuItem value="">Choose</MenuItem>
            {statusList.map((item) => (
              <MenuItem value={item}>{item}</MenuItem>
            ))}
          </MuiSelect>
        </Grid> */}
        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <MuiSelect
            name="zatca_status"
            label={t('Zatca Status')}
            value={proformaFilterObj?.zatca_status}
            changeHandler={(newValue) => handleZatcaStatus(newValue)}
            // handleKeyDown={handleKeyPress}
          >
            <MenuItem value="">Choose</MenuItem>
            {['Not Reported', 'Reported'].map((item) => (
              <MenuItem value={item}>{item}</MenuItem>
            ))}
          </MuiSelect>
        </Grid>
        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <MuiSelect
            name="bill_type"
            label={t('bill_type')}
            value={proformaFilterObj?.bill_type}
            changeHandler={(newValue) => handleBillType(newValue)}
            // handleKeyDown={handleKeyPress}
          >
            <MenuItem value="">Choose</MenuItem>
            {billTypeList.map((item) => (
              <MenuItem value={item}>{item}</MenuItem>
            ))}
          </MuiSelect>
        </Grid>
        {proformaFilterObj?.bill_type === 'Insurance' && (
          <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
            <Autocomplete
              name="insurance_id"
              size="small"
              fullWidth
              // sx={insuranceStyle}
              options={performaInsList}
              getOptionLabel={(option) => option?.name || ''}
              value={proformaFilterObj?.insurance_id}
              onChange={(e, newValue) => handleInsuranceId(newValue)}
              onOpen={() => {
                if (performaInsList?.length === 0) {
                  dispatch(insCompanyInPerforma());
                }
              }}
              renderInput={(params) => (
                <TextField focused {...params} label={t('Insurance Company')} placeholder={t('choose')} />
              )}
              // onKeyDown={handleKeyPress}
            />
          </Grid>
        )}
        {proformaFilterObj?.bill_type === 'Credit' && (
          <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
            <Autocomplete
              name="credit_id"
              size="small"
              fullWidth
              // sx={insuranceStyle}
              options={performaCreditList}
              getOptionLabel={(option) => option?.name || ''}
              value={proformaFilterObj?.credit_id}
              onChange={(e, newValue) => handleCreditId(newValue)}
              onOpen={() => {
                if (performaCreditList?.length === 0) {
                  dispatch(creditCompanyInPerforma());
                }
              }}
              renderInput={(params) => (
                <TextField focused {...params} label={t('Credit Company')} placeholder={t('choose')} />
              )}
              // onKeyDown={handleKeyPress}
            />
          </Grid>
        )}
        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <SearchCreatedByForFilter
            modName="service order"
            createByObj={proformaFilterObj?.created_by_id}
            onObjChange={handleCreatedByName}
            isClear={isClear}
            handleKeyDown={handleKeyPress}
          />
        </Grid>
        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <CustomDatePicker
            label={t('start_date')}
            selected={proformaFilterObj?.start_date}
            onChange={(date) => handleStartDate(date)}
            // onKeyDown={handleKeyPress}
          />
        </Grid>
        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <CustomDatePicker
            label={t('end_date')}
            selected={proformaFilterObj?.end_date}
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

export default ProformaTableFilters;

const billTypeList = ['Credit', 'Insurance'];
const statusList = [
  'Draft',
  'Cancelled',
  'To Deliver and Bill',
  'To Deliver',
  'To Bill',
  'Completed',
  'On Hold',
  'Closed',
];
