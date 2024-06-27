import { Grid, IconButton, TableCell, TableRow, Typography } from '@mui/material';
import { t } from 'i18next';
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import MuiCheckBox from '../../../components/form/MuiCheckBox';
import MuiDialog from '../../../components/form/MuiDialog';
import MuiTextField from '../../../components/form/MuiTextField';
import MuiTable from '../../../components/ui/MuiTable';
import NoData from '../../../components/ui/NoData';
// import { ChangeCompletedStatus } from '../config/ApprovalApi';
import { handleReviewedApprovals } from '../config/ApprovalSlice';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import MuiDatePicker from '../../../components/form/MuiDatePicker';
import moment from 'moment';
import { getFixedAmount } from 'src/constants/helper';

const CompletedModal = ({ open, close, singleCompletedId }) => {
  const dispatch = useDispatch();
  const { singleCompletedApr } = useSelector((state) => state.ApprovalSlice);

  const pMrn = singleCompletedApr?.patient_information?.patient_mrn || '';
  const fName = singleCompletedApr?.patient_information?.first_name || '';
  const mName = singleCompletedApr?.patient_information?.middle_name || '';
  const lName = singleCompletedApr?.patient_information?.family_name || '';
  const iqamaID = singleCompletedApr?.patient_information?.iqama_id_no || '';
  const pName = `${pMrn} ${fName} ${mName} ${lName}`;
  const insInfo = singleCompletedApr?.insurance_information;
  const aprlDate = singleCompletedApr?.approval_date
    ? moment(singleCompletedApr?.approval_date).format('DD-MM-YYYY')
    : '';
  const serviceList = singleCompletedApr?.services;

  const {
    id,
    appointment_date,
    policy_information,
    patient_name,
    approval_number,
    medication_approval_no,
    staff_information,
    insurance_company_information,
    approval_expiry_date,
    remarks,
    class_information,
    approval_status,
    patient_insurance_information,
    preauth,
  } = singleCompletedApr;

  // console.log(singleCompletedApr);

  const [aprNo, setAprNo] = useState();
  const [aptdate, setAptDate] = useState();

  // const handleSubmitCompleted = () => {
  //   const body = {
  //     approval_id: id,
  //     approval_number: aprNo || approval_number,
  //     approval_date: getDateFormate(aptdate) || singleCompletedApr?.approval_date,
  //   };
  //   dispatch(ChangeCompletedStatus(body))
  //     .unwrap()
  //     .then(({ data }) => {
  //       if (data?.success) {
  //         close();
  //       }
  //     });
  // };

  const calcCoInsuranceMax = () => {
    var totalCoMax = 0;
    serviceList?.map((item) => {
      var oneCoMax = parseInt(item?.gross_amount) - parseInt(item?.discount_amount);
      totalCoMax = totalCoMax + oneCoMax;
    });
    var coInsPatientShare = (parseInt(class_information?.coinsurance_patient_share) * totalCoMax) / 100;
    return coInsPatientShare > class_information?.coinsurance_maximum
      ? class_information?.coinsurance_maximum
      : coInsPatientShare;
  };

  return (
    <>
      <MuiDialog open={open} close={close} title={t('Completed Preview')} size="lg">
        <Grid container spacing={2} marginTop>
          <Grid item xs={12} md={3}>
            <MuiTextField disabled={true} label={t('Patient')} inputValue={pName} />
          </Grid>
          <Grid item xs={12} md={3}>
            <MuiTextField disabled={true} label={t('Patient Iqama No.')} inputValue={iqamaID} />
          </Grid>
          {/* <Grid item xs={12} md={3}>
            <MuiTextField disabled={true} label={t('Apt. Date')} inputValue={aprlDate} />
          </Grid> */}
          <Grid item xs={12} md={3}>
            <MuiTextField disabled={true} label={t('Doctor')} inputValue={singleCompletedApr?.doctor_name || ''} />
          </Grid>
          <Grid item xs={12} md={3}>
            <MuiTextField
              disabled={true}
              label={t('Approval Status')}
              inputValue={singleCompletedApr?.approval_status || ''}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <MuiTextField disabled={true} label={t('Company')} inputValue={insInfo?.insurance_name || ''} />
          </Grid>
          <Grid item xs={12} md={3}>
            <MuiTextField disabled={true} label={t('Policy No.')} inputValue={insInfo?.policy_number || ''} />
          </Grid>
          <Grid item xs={12} md={3}>
            <MuiTextField disabled={true} label={t('Member ID')} inputValue={insInfo?.member_id || ''} />
          </Grid>
          <Grid item xs={12} md={3}>
            <MuiTextField disabled={true} label={t('Deductable')} inputValue={insInfo?.coinsurance_maximum || ''} />
          </Grid>
          <Grid item xs={12} md={3}>
            <MuiTextField
              label={t('Approval No.')}
              disabled={true}
              // isRequired={true}
              inputValue={aprNo || singleCompletedApr?.approval_number}
              changehandler={(newValue) => setAprNo(newValue)}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <MuiTextField label={t('Date')} inputValue={aprlDate} disabled={true} />
            {/* <MuiDatePicker
              label={t('Date')}
              inputFormat="dd-MM-yyyy"
              disabled={true}
              isRequired={false}
              value={aprlDate}
              handleChange={(newValue) => setAptDate(newValue)}
            /> */}
          </Grid>
          <Grid item xs={12} md={3}>
            <MuiTextField
              label={t('Expiry Date')}
              inputValue={moment(singleCompletedApr?.approval_expiry_date).format('DD-MM-YYYY')}
              disabled={true}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <MuiTextField label={t('Remarks')} disabled={true} inputValue={singleCompletedApr?.remarks || ''} />
          </Grid>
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
                // dispatch(ViewCompletedApr(id))
                //   .unwrap()
                //   .then(({ data: { data } }) => {
                //     console.log(data);
                //   });
                window.open(`${preauth}`, '_blank');
              }}
            >
              <RemoveRedEyeIcon />
            </IconButton>
          </Grid>
          <Grid item xs={12}>
            {serviceList?.length !== 0 ? (
              <>
                <MuiTable headlist={titles}>
                  {serviceList?.map((item, index) => {
                    return (
                      <TableRow key={item?.id}>
                        <TableCell>{index + 1}</TableCell>
                        {/* <TableCell align="center">
                          <MuiCheckBox
                            value={item?.checkbox_status}
                            changehandler={(newValue) => {
                              dispatch(
                                handleReviewedApprovals({
                                  selectedIndex: index,
                                  value: newValue,
                                })
                              );
                            }}
                          />
                        </TableCell> */}
                        <TableCell>{item?.code || ''}</TableCell>
                        <TableCell>{item?.other_code || ''}</TableCell>
                        <TableCell>{item?.nphies_code || ''}</TableCell>
                        <TableCell>{item?.english_description}</TableCell>
                        <TableCell>{item?.quantity}</TableCell>
                        <TableCell>{getFixedAmount(item?.price)}</TableCell>
                        {/* <TableCell>{getFixedAmount(item?.gross_amount)}</TableCell> */}
                        <TableCell>{getFixedAmount(item?.discount || 0)}</TableCell>
                        <TableCell>{getFixedAmount(item?.discount_amount || 0)}</TableCell>
                        <TableCell>{getFixedAmount(item?.net_amount || 0)}</TableCell>
                      </TableRow>
                    );
                  })}
                </MuiTable>
              </>
            ) : (
              <NoData value={t('services')} />
            )}
          </Grid>
          {/* <Grid item xs={12} align="right">
            <MuiSubmitBtn type="button" text="save" onClick={() => handleSubmitCompleted()} />
          </Grid> */}
        </Grid>
      </MuiDialog>
    </>
  );
};

export default CompletedModal;
const titles = [
  'no',
  // 'Action',
  'Code',
  'Other Code',
  'Nphies Code',
  'Description',
  'Qty',
  'Unit Price',
  // 'Gross Amt.',/
  'Discount',
  'Discount Amt.',
  'Net Amt.',
];

const addPatient = {
  borderRadius: '5px',
  border: ' 1px solid',
  padding: '7px 10px',
  color: (t) => t.palette.primary.main,
};
