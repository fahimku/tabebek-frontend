import { Box, Card, Grid, IconButton, Typography } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import moment from 'moment';
import MuiSideModal from 'src/components/ui/MuiSideModal';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import { CollapseStyle, HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { CompletedModalTable } from './CompletedModalTable';
import { UpdateCompletedApr } from '../../config/ApprovalApi';
import { handleApprovalList, handleEmptyData } from '../../config/ApprovalSlice';
import { useNavigate } from 'react-router-dom';

const CompletedModal = ({ open, close, singleCompletedId }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { singleCompletedApr } = useSelector((state) => state.ApprovalSlice);
  const buID = logedinBusinessunitList && logedinBusinessunitList.length > 0 && logedinBusinessunitList[0]?.id;

  const pInfo = singleCompletedApr?.patient_information;
  const pInsInfo = singleCompletedApr?.insurance_information;

  const pMrn = pInfo?.patient_mrn || '';
  const fName = pInfo?.first_name || '';
  const mName = pInfo?.middle_name || '';
  const lName = pInfo?.family_name || '';
  const pName = `${pMrn} ${fName} ${mName} ${lName}`;
  const pDOB = pInfo?.date_of_birth ? moment(pInfo?.date_of_birth).format('DD-MM-YYYY') : '';
  const policyExpDate = pInsInfo?.expiry_date ? moment(pInsInfo?.expiry_date).format('DD-MM-YYYY') : '';
  const aprlDate = singleCompletedApr?.approval_date
    ? moment(singleCompletedApr?.approval_date).format('DD-MM-YYYY')
    : '';
  const chiefInfo =
    singleCompletedApr?.chief_complaints?.length > 0 ? singleCompletedApr?.chief_complaints[0]?.chief_complaint : '';
  const diagnosisInfo = singleCompletedApr?.diagnosis;

  const serviceList = singleCompletedApr?.services;

  const [aprNo, setAprNo] = useState('');
  const [aptdate, setAptDate] = useState();
  const [status, setStatus] = useState('');

  useEffect(() => {
    // setStatus(
    //   singleCompletedApr?.approval_status === 'Completed' ? 'Approved' : singleCompletedApr?.approval_status || ''
    // );
    setAprNo(singleCompletedApr?.approval_number || '');
  }, [singleCompletedApr]);

  const handleSubmitCompleted = () => {
    const body = {
      approval_id: singleCompletedId,
      approval_number: aprNo || '',
    };

    dispatch(UpdateCompletedApr(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          // dispatch(
          //   handleApprovalList({
          //     check: 'completed',
          //     id: singleCompletedId,
          //   })
          // );
          dispatch(handleEmptyData());
          close();
        }
      });
  };

  return (
    <>
      <MuiSideModal title={t('Completed Preview')} open={open} close={close}>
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
                {singleCompletedApr?.practitioners?.map((i) => (
                  <Typography className="content">
                    {`${i?.staff_information?.name || ''}(${i?.practitioner_type || ''})`}
                  </Typography>
                ))}
              </CollapseStyle>
              <CollapseStyle>
                <Typography className="title">{t('Order Number')}:</Typography>
                <Typography className="content">
                  <Box
                    className="styledLink"
                    onClick={() => {
                      navigate(`/billing/update-service-order/${singleCompletedApr?.service_order_id}`, {
                        state: {
                          isView: singleCompletedApr?.order_number ? true : false,
                          status: singleCompletedApr?.order_number ? 'Approve' : 'Draft',
                          billType: 'Insurance',
                        },
                      });
                    }}
                  >
                    {singleCompletedApr?.order_number
                      ? `SO - ${singleCompletedApr?.order_number}`
                      : `DRFT - ${singleCompletedApr?.draft_number}`}
                  </Box>
                </Typography>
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
        <Grid container spacing={2} marginTop>
          <Grid item xs={12} md={3}>
            <MuiTextField label={t('Status')} disabled={true} inputValue={singleCompletedApr?.approval_status || ''} />
            {/* <MuiSelect
              label={t('Status')}
              disabled={true}
              value={status}
              changeHandler={(newValue) => setStatus(newValue)}
            >
              <MenuItem value="">Choose</MenuItem>
              {statusList?.map((item) => (
                <MenuItem value={item || singleCompletedApr?.approval_status}>{item}</MenuItem>
              ))}
            </MuiSelect> */}
          </Grid>
          <Grid item xs={12} md={3}>
            <MuiTextField
              label={t('Approval No.')}
              // disabled={true}
              // isRequired={true}
              inputValue={aprNo || ''}
              changehandler={(newValue) => setAprNo(newValue)}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <MuiTextField label={t('Date')} inputValue={aprlDate} disabled={true} />
          </Grid>
          <Grid item xs={12} md={3}>
            <MuiTextField
              label={t('Expiry Date')}
              inputValue={moment(singleCompletedApr?.approval_expiry_date).format('DD-MM-YYYY')}
              disabled={true}
            />
          </Grid>
          {singleCompletedApr?.preauth && (
            <Grid
              item
              xs={12}
              md={3}
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <Typography>View Pre-Auth:</Typography>
              <IconButton
                sx={addPatient}
                onClick={() => {
                  window.open(`${singleCompletedApr?.preauth}`, '_blank');
                }}
              >
                <RemoveRedEyeIcon />
              </IconButton>
            </Grid>
          )}
          <Grid item xs={12} md={9}>
            <MuiTextField
              label={t('Remarks')}
              disabled={true}
              inputValue={singleCompletedApr?.remarks?.map((i) => i?.remarks)?.toString() || ''}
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
                <Typography>{`${item?.icd_code || ''} ${item?.icd_description || ''}  |  ${item?.diagnosis_type || ''} `}</Typography>
              </Box>
            ))}
          </Grid>
          <Grid item xs={12}>
            <CompletedModalTable tableData={serviceList} />
          </Grid>
          <Grid item xs={12} align="right">
            <MuiSubmitBtn type="button" text="save" onClick={() => handleSubmitCompleted()} />
          </Grid>
        </Grid>
      </MuiSideModal>
    </>
  );
};

export default CompletedModal;

const addPatient = {
  borderRadius: '5px',
  border: ' 1px solid',
  padding: '7px 10px',
  color: (t) => t.palette.primary.main,
};
