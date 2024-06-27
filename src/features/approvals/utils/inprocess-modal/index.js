import { Grid, MenuItem, TextField } from '@mui/material';
import { t } from 'i18next';
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import MuiDialog from 'src/components/form/MuiDialog';
import MuiSelect from 'src/components/form/MuiSelect';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiTextField from 'src/components/form/MuiTextField';
import { handleApprovalList } from '../../config/ApprovalSlice';
import { InprocessAprStatus } from '../../config/ApprovalApi';
import moment from 'moment';
import { InporcessModalTable } from './InporcessModalTable';

const InprocessModal = ({ open, close, selectedId }) => {
  const dispatch = useDispatch();
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { singleinProgressApr, inProcessSelectedArr } = useSelector((state) => state.ApprovalSlice);
  const buID = logedinBusinessunitList && logedinBusinessunitList.length > 0 && logedinBusinessunitList[0]?.id;

  const pMrn = singleinProgressApr?.patient_information?.patient_mrn || '';
  const fName = singleinProgressApr?.patient_information?.first_name || '';
  const mName = singleinProgressApr?.patient_information?.middle_name || '';
  const lName = singleinProgressApr?.patient_information?.family_name || '';
  const iqamaID = singleinProgressApr?.patient_information?.iqama_id_no || '';
  const pName = `${pMrn} ${fName} ${mName} ${lName}`;
  const insInfo = singleinProgressApr?.insurance_information;
  const invDate = singleinProgressApr?.create_date ? moment(singleinProgressApr?.create_date).format('DD-MM-YYYY') : '';
  const serviceList = singleinProgressApr?.services;

  const [status, setStatus] = useState('');
  const [aptdate, setAptDate] = useState(moment(new Date()));
  const [approval_no, setApproval_no] = useState('');
  const [approval_expiry_date, setApproval_expiry_date] = useState(null);
  const [preauth, setPreauth] = useState(null);
  const [remarks, setRemarks] = useState('');

  const handleSubmitInProcess = () => {
    var apptDate = aptdate ? moment(aptdate).format('DD-MM-YYYY') : moment(new Date()).format('DD-MM-YYYY');
    var aprlExpirtyDate = approval_expiry_date
      ? moment(approval_expiry_date).format('DD-MM-YYYY')
      : moment(new Date()).format('DD-MM-YYYY');
    var arr = [];
    inProcessSelectedArr?.map((item) => {
      arr.push(item?.id);
    });

    const body = {
      business_unit_id: buID,
      service_order_id: singleinProgressApr?.id,
      patient_id: singleinProgressApr?.patient_id,
      staff_id: singleinProgressApr?.staff_id,
      insurance_company_id: insInfo?.insurance_id,
      policy_id: insInfo?.policy_id,
      class_id: insInfo?.class_id,
      approval_status: status,
      approval_number: approval_no,
      approval_date: apptDate,
      approval_expiry_date: aprlExpirtyDate,
      item_ids: arr.toString(),
      preauth,
      remarks,
      activity_log: '',
      comment: '',
    };

    if (!status || !approval_no || !approval_expiry_date || !preauth) toast.warn('Please fill all fields');
    else if (arr?.length === 0) toast.warn('Please select atleast one service.');
    else {
      dispatch(InprocessAprStatus(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            if (serviceList?.length === arr?.length) {
              dispatch(
                handleApprovalList({
                  check: 'process',
                  id: selectedId,
                })
              );
            }
            close();
          }
        });
    }
  };

  return (
    <MuiDialog open={open} close={close} title={t('In-process Preview')} size="lg">
      <Grid container spacing={2} marginTop={0}>
        <Grid item xs={12} md={4}>
          <MuiTextField disabled={true} label={t('Patient')} inputValue={pName} />
        </Grid>
        <Grid item xs={12} md={2}>
          <MuiTextField disabled={true} label={t('Patient Iqama No.')} inputValue={iqamaID || ''} />
        </Grid>
        <Grid item xs={12} md={2}>
          <MuiTextField disabled={true} label={t('Apt. Date')} inputValue={invDate} />
        </Grid>
        <Grid item xs={12} md={2}>
          <MuiTextField disabled={true} label={t('Doctor')} inputValue={singleinProgressApr?.doctor_name || ''} />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiTextField disabled={true} label={t('Company')} inputValue={insInfo?.insurance_name || ''} />
        </Grid>
        <Grid item xs={12} md={2}>
          <MuiTextField disabled={true} label={t('Policy No.')} inputValue={insInfo?.policy_number || ''} />
        </Grid>
        <Grid item xs={12} md={2}>
          <MuiTextField disabled={true} label={t('Member Id')} inputValue={insInfo?.member_id || ''} />
        </Grid>
        <Grid item xs={12} md={2}>
          <MuiTextField disabled={true} label={t('Deductable')} inputValue={insInfo?.coinsurance_maximum || 0} />
        </Grid>
        <Grid
          item
          xs={12}
          sx={{
            textDecoration: 'underline',
          }}
        >
          Services:
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiSelect label={t('Status')} value={status} changeHandler={(newValue) => setStatus(newValue)}>
            <MenuItem value="">Choose</MenuItem>
            {statusList?.map((item) => (
              <MenuItem value={item}>{item}</MenuItem>
            ))}
          </MuiSelect>
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiTextField
            label={t('Approval No.')}
            isRequired={true}
            inputValue={approval_no}
            changehandler={(newValue) => setApproval_no(newValue)}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiDatePicker
            label={t('Date')}
            inputFormat="dd-MM-yyyy"
            isRequired={false}
            value={aptdate}
            handleChange={(newValue) => setAptDate(newValue)}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiDatePicker
            label={t('Expiry Date')}
            inputFormat="dd-MM-yyyy"
            isRequired={true}
            minDate={aptdate}
            value={approval_expiry_date}
            handleChange={(newValue) => setApproval_expiry_date(newValue)}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <TextField
            fullWidth
            size="small"
            focused
            label={t('Pre-auth')}
            type="file"
            // value={preauth}
            onChange={(e) => setPreauth(e.target.files[0])}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiTextField label={t('Remarks')} inputValue={remarks} changehandler={(newValue) => setRemarks(newValue)} />
        </Grid>
        <Grid item xs={12}>
          <InporcessModalTable tableData={serviceList} />
        </Grid>
        <Grid item xs={12} align="right">
          <MuiSubmitBtn variant="contained" type="button" text="save" onClick={() => handleSubmitInProcess()} />
        </Grid>
      </Grid>
    </MuiDialog>
  );
};

export default InprocessModal;

const statusList = ['Reviewed'];

// 'Approved',
// 'Approved subject to Medical/Progress note',
// 'Partially Approved',
// 'Limit Approved',
// 'Conditionally Approved',
// 'rejected',
// 'further details required',

// const calcCoInsuranceMax = () => {
//     var totalCoMax = 0;
//     serviceList?.map((item) => {
//       var oneCoMax = parseInt(item?.gross_amount) - parseInt(item?.discount_amount);
//       totalCoMax = totalCoMax + oneCoMax;
//     });
//     var coInsPatientShare = (parseInt(class_information?.coinsurance_patient_share) * totalCoMax) / 100;
//     return coInsPatientShare > class_information?.coinsurance_maximum
//       ? class_information?.coinsurance_maximum
//       : coInsPatientShare;
//   };

{
  /* <Grid item xs={12} md={3}>
            <MuiTextField
              label={t('medical aprv. no.')}
              disabled={true}
              inputValue={medication_approval_no}
              changehandler={(newValue) => setMedication_approval_no(newValue)}
            />
          </Grid> */
}
