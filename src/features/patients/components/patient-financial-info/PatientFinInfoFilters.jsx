import { Grid, MenuItem } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import { getDateFormate } from 'src/constants/helper';
import { GetBUInPatient } from '../../config/PatientApi';
import { useDispatch } from 'react-redux';
import MuiSelect from 'src/components/form/MuiSelect';
import moment from 'moment';

const PatientFinInfoFilters = ({ body, fetchList, control, setValue, watch }) => {
  const dispatch = useDispatch();
  const { patientFinantialInfoList, buInPatientList } = useSelector((state) => state.PatientSlice);
  const { userData } = useSelector((state) => state.AuthSlice);

  useEffect(() => {
    setValue("paid_status", "All")
    setValue("transaction_type", "All")
  }, [])

  const handleBU = (newValue) => {
    setValue("business_unit_id", newValue)
    console.log(newValue)
  };

  const handleStartDate = (newValue) => {
    setValue('start_date', newValue);

  };

  const handleEndDate = (newValue) => {
    setValue('end_date', newValue);

  };

  const handlePaidStatus = newValue => {
    setValue("paid_status", newValue)
  }
  const handleTransactionType = newValue => {
    setValue("transaction_type", newValue)
  }


  const handleFilter = () => {
    body.business_unit_id = [watch("business_unit_id")?.id] || ""
    body.start_date = watch("start_date") ? moment(watch("start_date")).format("DD-MM-YYYY") : ""
    body.end_date = watch("end_date") ? moment(watch("end_date")).format("DD-MM-YYYY") : ""
    body.paid_status = watch("paid_status") === "All" ? "" : watch("paid_status") || ''
    body.transaction_type = watch("transaction_type") === "All" ? "" : watch("transaction_type") || ''
    fetchList(body);
  }

  return (
    <>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiAutoComplete
          name="business_unit_id"
          label={t('Business Unit')}
          list={buInPatientList}
          isOptionEqualToValue={(option, value) => option.id === value.id}
          getOptionLabel={(option) => option?.name || ''}
          changehandler={(newValue) => handleBU(newValue)}
          onOpen={() => {
            if (buInPatientList?.length === 0) dispatch(GetBUInPatient(userData?.id));
          }}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiSelect
          name="paid_status"
          label={t('Paid Status')}
          value={watch("paid_status")}
          changeHandler={(newValue) => handlePaidStatus(newValue)}
        // handleKeyDown={handleKeyPress}
        >
          {invoiceTypeList.map((item) => (
            <MenuItem key={item} value={item}>
              {item}
            </MenuItem>
          ))}
        </MuiSelect>
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiSelect
          name="transaction_type"
          label={t('Transaction Type')}
          value={watch("transaction_type")}
          changeHandler={(newValue) => handleTransactionType(newValue)}
        // handleKeyDown={handleKeyPress}
        >
          {transactionTypeList.map((item) => (
            <MenuItem key={item} value={item}>
              {item}
            </MenuItem>
          ))}
        </MuiSelect>
      </Grid>

      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <CustomDatePicker
          name="start_date"
          label={t('start_date')}
          selected={watch('start_date')}
          inputFormat="dd-MM-yyyy"
          onChange={(newValue) => handleStartDate(newValue)}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <CustomDatePicker
          name="end_date"
          label={t('End Date')}
          selected={watch('end_date')}
          inputFormat="dd-MM-yyyy"
          onChange={(newValue) => handleEndDate(newValue)}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={6} md={2}>
        <MuiSubmitBtn type="button" text="Filter" onClick={() => handleFilter()} />
      </Grid>
    </>
  );
};

export default PatientFinInfoFilters;
const invoiceTypeList = ['All', 'Paid', 'Unpaid', 'Partially Paid'];
const transactionTypeList = ['All', 'Receipt', 'Invoice', "Payment", "Credit Note", "Opening Balance", "Transfer Balance"];
