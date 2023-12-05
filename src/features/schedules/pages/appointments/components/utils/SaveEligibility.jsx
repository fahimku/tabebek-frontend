import { Box, Grid, TableCell, TableRow, Typography } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import { CheckEligibility, DepartmentList, WaseelInsurance } from '../../config/AppointmentApi';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { useForm } from 'react-hook-form';
import MuiSelect from 'src/components/form/MuiSelect';
import { toast } from 'react-toastify';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiTable from 'src/components/ui/MuiTable';
import { useNavigate } from 'react-router-dom';

const searchTypeList = [
  {
    id: 1,
    title: 'Iqama id',
  },
  {
    id: 2,
    title: 'Member id',
  },
];

const SaveEligibility = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  let tzoffset = new Date().getTimezoneOffset() * 60000;
  let localISOTime = new Date(Date.now() - tzoffset).toISOString().slice(0, -1);
  const { control, handleSubmit, watch, setValue } = useForm({
    defaultValues: {
      insurances_id: '',
      idnumber: '',
      policynumber: '',
      memberid: '',
      departmentid: '',
      search_type: 1,
    },
  });
  const { appointmentData, insuranceForCashPatientList, departmentList, eligibilityData } = useSelector(
    (state) => state.AppointmentSlice
  );
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  // console.log(eligibilityData);

  const dataObj = eligibilityData?.TransactionWrapper?.EligibilitySubmissionResponse;
  const statusCode = dataObj?.Status?.statusCode;

  const [insuranceValue, setInsuranceValue] = useState('');
  const [departmentValue, setDepartmentValue] = useState('');
  const [isIqamaReq, setIsIqamaReq] = useState(true);
  const [isMemberIdReq, setIsMemberIdReq] = useState(false);

  useEffect(() => {
    if (appointmentData?.patient_type === 'Cash' && insuranceForCashPatientList?.length === 0) {
      dispatch(WaseelInsurance());
    }
    setValue('idnumber', appointmentData?.patient_id?.iqama_id_no);
  }, []);

  const handleInsurance = (newValue) => {
    dispatch(
      DepartmentList({
        insurances_id: newValue?.insurances_id,
        // department_id:
      })
    );
  };

  const handleIqama = (newValue) => {
    if (newValue?.length <= 10) {
      setValue('idnumber', newValue);
    } else {
      toast.warn('please enter less than 10 digit.');
    }
  };

  const handleMemberID = (newValue) => {
    if (newValue?.length <= 15) {
      setValue('memberid', newValue);
    } else {
      toast.warn('please enter less than 15 digit.');
    }
  };

  const handlePolicyNumber = (newValue) => {
    if (newValue?.length <= 9) {
      setValue('policynumber', newValue);
    } else {
      toast.warn('please enter less than 9.');
    }
  };

  const handleSave = (data) => {
    const body = {
      insurances_id: data?.insurances_id?.insurances_id,
      idnumber: data?.idnumber,
      policynumber: data?.policynumber,
      memberid: data?.memberid,
      departmentid: data?.departmentid?.departmentid,
      date_time: localISOTime,
      businessid: logedinBusinessunitList[0]?.id,
    };
    if (data?.search_type === 1) {
      if (watch('idnumber') !== '') {
        dispatch(CheckEligibility(body));
      } else {
        setIsIqamaReq(true);
      }
    } else {
      if (watch('memberid') !== '' && watch('policynumber') !== '') {
        dispatch(CheckEligibility(body));
      } else {
        setIsMemberIdReq(true);
      }
    }
  };
  const TableHead = ['Eligibility Reference Number', 'Status', 'Department'];

  const invalid = (
    <>
      <Typography>
        You can check the patient’s insurance company using CCHI website
        <a href="https://eservices.chi.gov.sa/pages/clientsystem/checkinsurance.aspx?lang=en">Here</a>
      </Typography>
      <MuiTable headlist={TableHead}>
        <TableRow>
          <TableCell></TableCell>
          <TableCell
            sx={{
              color: 'red',
              fontWeight: 'bold',
            }}
          >
            {statusCode}
          </TableCell>
          <TableCell>{departmentValue}</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>
            Denial Code: <br />
            <span
              style={{
                color: 'red',
              }}
            >
              {dataObj?.Status?.denialCode}
            </span>
          </TableCell>
          <TableCell>Message:</TableCell>
          <TableCell
            colSpan={2}
            sx={{
              color: 'red',
            }}
          >
            {dataObj?.Status?.statusDescription}
          </TableCell>
        </TableRow>
      </MuiTable>
    </>
  );

  const isEligible = (
    <>
      <Typography
        sx={{
          padding: '5px',
          a: {
            textDecoration: 'underline',
            marginLeft: '3px',
          },
        }}
      >
        You can check the patient’s insurance company using CCHI website
        <a target="_blank" href="https://eservices.chi.gov.sa/pages/clientsystem/checkinsurance.aspx?lang=en">
          Here
        </a>
      </Typography>
      <MuiTable headlist={TableHead}>
        <TableRow>
          <TableCell>{dataObj?.Status?.referenceNumber}</TableCell>
          <TableCell
            sx={{
              color: statusCode === 'ELIGIBLE' ? '#00cf3c' : 'red',
              fontWeight: 'bold',
            }}
          >
            {statusCode}
          </TableCell>
          <TableCell>{departmentValue}</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>Message:</TableCell>
          <TableCell
            colSpan={3}
            sx={{
              color: 'red',
            }}
          >
            {dataObj?.Status?.statusDescription}
          </TableCell>
        </TableRow>
      </MuiTable>
    </>
  );

  return (
    <>
      <Grid
        container
        component="form"
        spacing={2}
        marginTop
        noValidate
        onSubmit={handleSubmit((data) => handleSave(data))}
      >
        <Grid item xs={12} md={4}>
          <MuiAutoComplete
            name="insurances_id"
            label={t('insurance company')}
            list={insuranceForCashPatientList}
            getOptionLabel={(option) => option?.insurances_name || ''}
            inputValue={insuranceValue}
            onInputChange={(newValue) => setInsuranceValue(newValue)}
            changehandler={(newValue) => handleInsurance(newValue)}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiSelect
            name="search_type"
            label={t('search type')}
            list={searchTypeList}
            changeHandler={(newValue) => {
              if (newValue === 1) {
                setValue('memberid', '');
                setValue('policynumber', '');
              } else {
                setValue('idnumber', '');
              }
            }}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        {watch('search_type') === 1 && (
          <Grid item xs={12} md={4}>
            <MuiTextField
              name="idnumber"
              type="number"
              isRequired={isIqamaReq}
              placeholder="1234567890"
              label={t('national id/iqama no.')}
              changehandler={(newValue) => handleIqama(newValue)}
              control={control}
              rules={{
                required: isIqamaReq,
                validate: (val) => {
                  if (watch('idnumber')?.length < 10) {
                    return t('please enter 10 digit number');
                  }
                },
              }}
            />
          </Grid>
        )}
        {watch('search_type') === 2 && (
          <>
            <Grid item xs={12} md={4}>
              <MuiTextField
                name="memberid"
                label={t('member id')}
                isRequired={isMemberIdReq}
                type="number"
                placeholder="123456789012345"
                changehandler={(newValue) => handleMemberID(newValue)}
                control={control}
                rules={{
                  required: isMemberIdReq,
                  validate: (val) => {
                    if (val?.length < 15) {
                      return t('please enter 15 digit number');
                    }
                  },
                }}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <MuiTextField
                name="policynumber"
                label={t('policy number')}
                isRequired={isMemberIdReq}
                type="number"
                placeholder="123456789"
                changehandler={(newValue) => handlePolicyNumber(newValue)}
                control={control}
                rules={{
                  required: isMemberIdReq,
                  validate: (val) => {
                    if (val?.length < 9) {
                      return t('please enter 9 digit number');
                    }
                  },
                }}
              />
            </Grid>
          </>
        )}
        <Grid item xs={12} md={4}>
          <MuiAutoComplete
            name="departmentid"
            label={t('department')}
            list={departmentList}
            getOptionLabel={(option) => option?.department_name || ''}
            inputValue={departmentValue}
            onInputChange={(newValue) => setDepartmentValue(newValue)}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiTextField label={t('visit date')} disabled={true} inputValue={localISOTime.slice(0, 10)} />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiTextField label={t('visit time')} disabled={true} inputValue={localISOTime.slice(11, 19)} />
        </Grid>
        <Grid item xs={12} textAlign="right">
          <MuiSubmitBtn variant="contained" text="Check" />
        </Grid>
        <Grid item xs={12}>
          {statusCode === 'INVALID'
            ? invalid
            : statusCode === 'ELIGIBLE' || statusCode === 'INELIGIBLE'
            ? isEligible
            : ''}
        </Grid>
        <Grid item xs={12} textAlign="right">
          <MuiSubmitBtn
            text="print"
            width='3rem'
            height='1.7rem'
            onClick={() => {
              navigate(`/eligilibility-view/${appointmentData?.patient_id?.id}`);
              // window.open(`/eligilibility-view/${appointmentData?.patient_id?.id}`, '_blank', 'noreferrer');
            }}
          />
        </Grid>
      </Grid>
    </>
  );
};

export default SaveEligibility;
