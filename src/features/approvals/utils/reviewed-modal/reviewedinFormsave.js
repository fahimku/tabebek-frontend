import { Box, Card, Grid, IconButton, MenuItem, TextField, Tooltip, Typography } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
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
import MuiSideModal from 'src/components/ui/MuiSideModal';
import { CollapseStyle, HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import { useForm } from 'react-hook-form';

const ReviewedModal = ({ open, close, selectedId }) => {
  const dispatch = useDispatch();
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { singleReviewApr, reviewedSelectedArr } = useSelector((state) => state.ApprovalSlice);
  const { handleSubmit, control, reset, setValue, watch } = useForm({
    defaultValues: {
      status: '',
      approval_no: '',
      approval_expiry_date: new Date(),
      approval_date: new Date(),
      preauth: null,
      remarks: '',
    },
  });
  const buID = logedinBusinessunitList && logedinBusinessunitList.length > 0 && logedinBusinessunitList[0]?.id;

  const pInfo = singleReviewApr?.patient_information;
  const pInsInfo = singleReviewApr?.patient_insurance_information;

  const pMrn = pInfo?.patient_mrn || '';
  const fName = pInfo?.first_name || '';
  const mName = pInfo?.middle_name || '';
  const lName = pInfo?.family_name || '';
  const pName = `${pMrn} ${fName} ${mName} ${lName}`;
  const pDOB = pInfo?.date_of_birth ? moment(pInfo?.date_of_birth).format('DD-MM-YYYY') : '';
  const policyExpDate = pInsInfo?.expiry_date ? moment(pInsInfo?.expiry_date).format('DD-MM-YYYY') : '';
  const chiefInfo = singleReviewApr?.chief_complaints?.length > 0 ? singleReviewApr?.chief_complaints[0]?.chief_complaint : '';
  const diagnosisInfo = singleReviewApr?.diagnosis;

  const serviceList = singleReviewApr?.services;
  console.log({ singleReviewApr });

  useEffect(() => {
    if (singleReviewApr?.id) {
      const aprDate = singleReviewApr?.approval_date ? moment(singleReviewApr?.approval_date).format('DD-MM-YYYY') : '';
      const aprExpDate = singleReviewApr?.approval_expiry_date
        ? moment(singleReviewApr?.approval_expiry_date).format('DD-MM-YYYY')
        : '';
      setValue('approval_date', aprDate || null);
      setValue('approval_expiry_date', aprExpDate || null);
      setValue('approval_status', singleReviewApr?.approval_status || '');
      setValue('approval_number', singleReviewApr?.approval_number || null);
      setValue('remarks', singleReviewApr?.remarks || '');
      setValue('approval_date', singleReviewApr?.approval_status || '');
    }
  }, [singleReviewApr]);

  // console.log(watch('approval_date'), watch('approval_expiry_date'));

  const handleSubmitReviewed = (data) => {
    console.log({ data });
    return;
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
      insurance_company_id: pInsInfo?.insurance_id || '',
      policy_id: pInsInfo?.policy_id || '',
      class_id: pInsInfo?.class_id || '',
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
      <MuiSideModal title={t('Reviewed Preview')} open={open} close={close}>
        <Card sx={{ padding: '1rem', backgroundColor: (t) => t?.palette.primary.lighter }}>
          <Grid container>
            <Grid item xs={12} md={6} xl={4}>
              <CollapseStyle>
                <Typography className="title">{t('name')}:</Typography>
                <Typography className="content">
                  <Box
                    className="styledLink"
                    onClick={() => {
                      window.open(`/patient/update/${pInfo?.id}`, '_blank');
                      // navigate(`/payers-edit/${pInfo?.id}`);
                    }}
                  >
                    {pName || '-'}
                    <sup>
                      <OpenInNewIcon fontSize="10px" />
                    </sup>
                  </Box>
                </Typography>
              </CollapseStyle>
              <CollapseStyle>
                <Typography className="title">{t('id_iqama_no')}:</Typography>
                <Typography className="content">{pInfo?.iqama_id_no || '-'}</Typography>
              </CollapseStyle>
              <CollapseStyle>
                <Typography className="title">{t('nationality')}:</Typography>
                <Typography className="content">{pInfo?.country_information?.name || '-'}</Typography>
              </CollapseStyle>
              <CollapseStyle>
                <Typography className="title">{t('Gender')}:</Typography>
                <Typography className="content">{pInfo?.gender || '-'}</Typography>
              </CollapseStyle>
              <CollapseStyle>
                <Typography className="title">{t('Date of birth')}:</Typography>
                <Typography className="content">{pDOB || '-'}</Typography>
              </CollapseStyle>
              <CollapseStyle>
                <Typography className="title">{t('practitioner')}:</Typography>
                {singleReviewApr?.practitioners?.map((i) => (
                  <Typography className="content">
                    {`${i?.staff_information?.name || ''}(${i?.staff_information?.type || ''})`}
                  </Typography>
                ))}
              </CollapseStyle>
            </Grid>
            <Grid item xs={12} md={6} xl={4}>
              {pInsInfo?.tpa_information && (
                <CollapseStyle>
                  <Typography className="title">{t('TPA')}:</Typography>
                  <Typography className="content">{pInsInfo?.tpa_information?.name}</Typography>
                </CollapseStyle>
              )}
              <CollapseStyle>
                <Typography className="title">{t('insurance_company')}:</Typography>
                <Typography className="content">
                  <Box
                    className="styledLink"
                    onClick={() => {
                      window.open(`/payers-edit/${pInfo?.id}`, '_blank');
                      // navigate(`/payers-edit/${pInfo?.id}`);
                    }}
                  >
                    {pInsInfo?.insurance_name || '-'}
                    <sup>
                      <OpenInNewIcon fontSize="10px" />
                    </sup>
                  </Box>
                </Typography>
              </CollapseStyle>
              <CollapseStyle>
                <Typography className="title">{t('policy_holder_name')}:</Typography>
                <Typography className="content">
                  <Box
                    className="styledLink"
                    onClick={() => {
                      window.open(`/insurance/policy/update/${pInsInfo?.policy_id}`, '_blank');
                    }}
                  >
                    {pInsInfo?.policy_holder_name || '-'}
                    <sup>
                      <OpenInNewIcon fontSize="10px" />
                    </sup>
                  </Box>
                </Typography>
              </CollapseStyle>
              <CollapseStyle>
                <Typography className="title">{t('policy_number')}:</Typography>
                <Typography className="content">{pInsInfo?.policy_number || '-'}</Typography>
              </CollapseStyle>
              <CollapseStyle>
                <Typography className="title">{t('Member ID')}:</Typography>
                <Typography className="content">{pInsInfo?.member_id}</Typography>
              </CollapseStyle>
              <CollapseStyle>
                <Typography className="title">{t('expiry_date')}:</Typography>
                <Typography className="content">{policyExpDate}</Typography>
              </CollapseStyle>
              <CollapseStyle>
                <Typography className="title">{t('class')}:</Typography>
                <Typography className="content">{pInsInfo?.class_name}</Typography>
              </CollapseStyle>
              <CollapseStyle>
                <Typography className="title">{t('co_insurance')}(%):</Typography>
                <Typography className="content">{`${pInsInfo?.coinsurance_patient_share}(%)`}</Typography>
              </CollapseStyle>
              <CollapseStyle>
                <Typography className="title">{t('co_insurance_max')}:</Typography>
                <Typography className="content">{`${pInsInfo?.coinsurance_maximum}(SAR)`}</Typography>
              </CollapseStyle>
            </Grid>
          </Grid>
        </Card>
        <Grid
          container
          spacing={2}
          marginTop
          component="form"
          noValidate
          onSubmit={handleSubmit((data) => handleSubmitReviewed(data))}
        >
          <Grid item xs={12} md={3}>
            <MuiSelect
              name="status"
              label="Status"
              control={control}
              rules={{
                required: false,
              }}
            >
              <MenuItem value="">Choose</MenuItem>
              {statusList?.map((item) => (
                <MenuItem value={item}>{item}</MenuItem>
              ))}
            </MuiSelect>
          </Grid>
          {watch('status') !== 'Rejected' && (
            <>
              <Grid item xs={12} md={3}>
                <MuiTextField
                  name={'approval_no'}
                  label={t('Approval No.')}
                  isRequired={true}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <CustomDatePicker
                  label={t('Date')}
                  required={!watch('approval_date')}
                  selected={watch('approval_date')}
                  onChange={(date) => {
                    setValue('approval_date', date);
                  }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <CustomDatePicker
                  label={t('Expiry Date')}
                  required={!watch('approval_expiry_date')}
                  minDate={watch('approval_date')}
                  selected={watch('approval_expiry_date')}
                  onChange={(date) => {
                    setValue('approval_expiry_date', date);
                  }}
                />
              </Grid>
              <Grid item xs={12} md={2.4}>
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
                    onChange={(e) => setValue('preauth', e.target.files[0])}
                  />
                </Tooltip>
              </Grid>
              <Grid item xs={12} md={0.6}>
                <IconButton sx={addPatient} onClick={() => window.open(`${singleReviewApr?.preauth}`, '_blank')}>
                  <RemoveRedEyeIcon />
                </IconButton>
              </Grid>
            </>
          )}
          <Grid item xs={12} md={9}>
            <MuiTextField
              name={'remarks'}
              label={t('Remarks')}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              name="cheifComplaint"
              label={t('Chief Complaint')}
              disabled={true}
              type="textarea"
              rows={5}
              multiline={true}
              inputValue={chiefInfo || ''}
              placeholder="Write minimum 100 words..."
            />
          </Grid>
          <Grid item xs={12}>
            <TitleWrapper>
              <HeadTitle>{t('Diagnosis')}</HeadTitle>
            </TitleWrapper>
            {diagnosisInfo?.map((item, i) => (
              <Box
                sx={{
                  bgcolor: '#eaecf1',
                  display: 'flex',
                  width: '100%',
                  justifyContent: 'space-between',
                  borderRadius: '0.3125rem',
                  p: '.5rem',
                  pb: '.2rem',
                  mb: i === diagnosisInfo?.length ? '0' : '.2rem',
                }}
              >
                <Typography>{`${item?.icd_code || ''} ${item?.icd_description || ''}  |  ${item?.status?.value || ''} `}</Typography>
              </Box>
            ))}
          </Grid>
          <Grid item xs={12}>
            <TitleWrapper>
              <HeadTitle>{t('Services')}</HeadTitle>
            </TitleWrapper>
          </Grid>
          <Grid item xs={12}>
            <ReviewedModalTable tableData={serviceList} />
          </Grid>
          <Grid item xs={12} align="right">
            <MuiSubmitBtn text="save" />
          </Grid>
        </Grid>
      </MuiSideModal>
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
