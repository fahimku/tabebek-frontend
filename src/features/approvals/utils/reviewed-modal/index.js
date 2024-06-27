import { Grid, IconButton, MenuItem, TextField, Tooltip } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import MuiDialog from 'src/components/form/MuiDialog';
import MuiSelect from 'src/components/form/MuiSelect';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiTextField from 'src/components/form/MuiTextField';
import { ReviewAprStatus } from '../../config/ApprovalApi';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import { handleApprovalList, handleEmptyData } from '../../config/ApprovalSlice';
import { getDateFormate, getToday } from 'src/constants/helper';
import { toast } from 'react-toastify';
import { ReviewedModalTable } from './ReviewedModalTable';
import moment from 'moment';

const ReviewedModal = ({ open, close, selectedId }) => {
  const dispatch = useDispatch();
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { singleReviewApr, reviewedSelectedArr } = useSelector((state) => state.ApprovalSlice);
  const buID = logedinBusinessunitList && logedinBusinessunitList.length > 0 && logedinBusinessunitList[0]?.id;

  const pMrn = singleReviewApr?.patient_information?.patient_mrn || '';
  const fName = singleReviewApr?.patient_information?.first_name || '';
  const mName = singleReviewApr?.patient_information?.middle_name || '';
  const lName = singleReviewApr?.patient_information?.family_name || '';
  const iqamaID = singleReviewApr?.patient_information?.iqama_id_no || '';
  const pName = `${pMrn} ${fName} ${mName} ${lName}`;
  const insInfo = singleReviewApr?.insurance_information;
  const invDate = singleReviewApr?.create_date ? moment(singleReviewApr?.create_date).format('DD-MM-YYYY') : '';
  const serviceList = singleReviewApr?.services;

  const [status, setStatus] = useState('');
  const [approval_no, setApproval_no] = useState('');
  const [approval_expiry_date, setApproval_expiry_date] = useState(moment(new Date()));
  const [approval_date, setApproval_date] = useState(moment(new Date()));
  const [preauth, setPreauth] = useState(null);
  const [remarks, setRemarks] = useState('');

  useEffect(() => {
    setStatus(singleReviewApr?.approval_status || '');
    setApproval_no(singleReviewApr?.approval_number || '');
    setApproval_date(singleReviewApr?.approval_date || '');
    setApproval_expiry_date(singleReviewApr?.approval_expiry_date || '');
    setRemarks(singleReviewApr?.remarks || '');
  }, [singleReviewApr]);

  const handleSubmitPending = () => {
    const expDate = approval_expiry_date
      ? moment(approval_expiry_date).format('DD-MM-YYYY')
      : getDateFormate(getToday()) || singleReviewApr?.approval_expiry_date;
    var arr1 = [];
    var arr2 = [];
    serviceList?.map((item) => {
      var isTrue = reviewedSelectedArr?.find((i) => i?.id === item?.id);
      if (isTrue) {
        arr1.push(item?.id);
      } else {
        arr2.push(item?.id);
      }
    });

    const body = {
      id: singleReviewApr?.id,
      business_unit_id: buID,
      service_order_id: singleReviewApr?.service_order_id,
      patient_id: singleReviewApr?.patient_id,
      staff_id: singleReviewApr?.staff_id || '',
      insurance_company_id: insInfo?.insurance_id || '',
      policy_id: insInfo?.policy_id || '',
      class_id: insInfo?.class_id || '',
      approval_status: status || '',
      approval_number: approval_no,
      approval_date: approval_date,
      approval_expiry_date: expDate,
      preauth: preauth || '',
      remarks: remarks,
      item_ids: arr1?.toString(),
      unCheckeServices: arr2?.toString(),
      activity_log: '',
      comment: '',
    };

    if (arr1?.length === 0) toast.warn('Please select atleast one service.');
    else {
      dispatch(ReviewAprStatus(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            if (serviceList?.length === arr1?.length) {
              dispatch(
                handleApprovalList({
                  check: 'reviewed',
                  id: selectedId,
                })
              );
              dispatch(handleEmptyData());
            }
            close();
          }
        });
    }
  };

  return (
    <>
      <MuiDialog open={open} close={close} title={t('services')} size="lg">
        <Grid container spacing={2} marginTop>
          <Grid item xs={12} md={4}>
            <MuiTextField disabled={true} label={t('Patient Name')} inputValue={pName} />
          </Grid>
          <Grid item xs={12} md={2}>
            <MuiTextField disabled={true} label={t('Patient Iqama No.')} inputValue={iqamaID} />
          </Grid>
          {/* <Grid item xs={12} md={2}>
            <MuiTextField disabled={true} label={t('Diagnosis Code')} inputValue={diagnosiscode} />
          </Grid> */}
          <Grid item xs={12} md={2}>
            <MuiTextField disabled={true} label={t('Apt. Date')} inputValue={invDate} />
          </Grid>
          <Grid item xs={12} md={2}>
            <MuiTextField disabled={true} label={t('Doctor')} inputValue={singleReviewApr?.doctor_name} />
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiTextField disabled={true} label={t('Company')} inputValue={insInfo?.insurance_name} />
          </Grid>
          <Grid item xs={12} md={2}>
            <MuiTextField disabled={true} label={t('Policy No.')} inputValue={insInfo?.policy_number} />
          </Grid>
          <Grid item xs={12} md={2}>
            <MuiTextField disabled={true} label={t('Member Id')} inputValue={insInfo?.member_id} />
          </Grid>
          <Grid item xs={12} md={2}>
            <MuiTextField disabled={true} label={t('Deductable')} inputValue={insInfo?.coinsurance_maximum} />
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
                <MenuItem value={item || singleReviewApr?.approval_status}>{item}</MenuItem>
              ))}
            </MuiSelect>
          </Grid>
          {status !== 'Rejected' && (
            <>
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
                  value={approval_date || singleReviewApr?.approval_date}
                  handleChange={(newValue) => setApproval_date(newValue)}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <MuiDatePicker
                  label={t('Expiry Date')}
                  inputFormat="dd-MM-yyyy"
                  isRequired={false}
                  minDate={approval_date || singleReviewApr?.approval_date}
                  value={approval_expiry_date || getToday() || singleReviewApr?.approval_expiry_date}
                  handleChange={(newValue) => setApproval_expiry_date(newValue)}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <Tooltip title={singleReviewApr?.preauth?.split('Approval/')[1]}>
                  <TextField
                    fullWidth
                    size="small"
                    focused
                    label={t('Pre-auth')}
                    helperText={`${singleReviewApr?.preauth?.split('Approval/')[1]?.slice(0, 20)}...`}
                    sx={{
                      '.MuiFormHelperText-root': {
                        margin: '0 !important',
                        textAlign: 'right !important',
                      },
                    }}
                    type="file"
                    onChange={(e) => setPreauth(e.target.files[0])}
                  />
                </Tooltip>
              </Grid>
              <Grid item xs={12} md={3}>
                <IconButton sx={addPatient} onClick={() => window.open(`${singleReviewApr?.preauth}`, '_blank')}>
                  <RemoveRedEyeIcon />
                </IconButton>
              </Grid>
            </>
          )}
          <Grid item xs={12} md={3}>
            <MuiTextField
              label={t('Remarks')}
              inputValue={remarks || singleReviewApr?.remarks}
              changehandler={(newValue) => setRemarks(newValue)}
            />
          </Grid>
          <Grid item xs={12}>
            <ReviewedModalTable tableData={serviceList} />
          </Grid>
          <Grid item xs={12} align="right">
            <MuiSubmitBtn type="button" text="save" onClick={() => handleSubmitPending()} />
          </Grid>
        </Grid>
      </MuiDialog>
    </>
  );
};

export default ReviewedModal;
const statusList = ['Completed', 'in process', 'Reviewed', 'Rejected'];

const addPatient = {
  borderRadius: '5px',
  border: ' 1px solid',
  padding: '7px 8px',
  color: (t) => t.palette.primary.main,
};
// if (singleReviewApr?.preauth) {
//   const fileName = singleReviewApr?.preauth?.split('Approval/')[1];
//   const fileInput = document.querySelector('input[type="file"]');
//   const myFile = new File(['Hello World!'], fileName, {
//     type: 'text/plain',
//     lastModified: new Date(),
//   });
//   const dataTransfer = new DataTransfer();
//   dataTransfer?.items?.add(myFile);
//   if (fileInput) {
//     fileInput.files = dataTransfer?.files;
//   }
// }
