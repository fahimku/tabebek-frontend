import { Grid, IconButton, MenuItem, TableCell, TableRow, TextField, Tooltip } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import MuiCheckBox from '../../../components/form/MuiCheckBox';
import MuiDatePicker from '../../../components/form/MuiDatePicker';
import MuiDialog from '../../../components/form/MuiDialog';
import MuiSelect from '../../../components/form/MuiSelect';
import MuiSubmitBtn from '../../../components/form/MuiSubmitBtn';
import MuiTextField from '../../../components/form/MuiTextField';
import MuiTable from '../../../components/ui/MuiTable';
import NoData from '../../../components/ui/NoData';
import { TableTextField } from '../../Inventory/styles';
import { ReviewAprStatus } from '../config/ApprovalApi';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import {
  handleApprovalList,
  handleEmptyData,
  handleReviewedApprovals,
  handleReviewedTable,
} from '../config/ApprovalSlice';
import { getDateFormate, getToday } from 'src/constants/helper';
import { toast } from 'react-toastify';

const ReviewedModal = ({ open, close, selectedId }) => {
  const dispatch = useDispatch();
  const { singleReviewApr } = useSelector((state) => state.ApprovalSlice);
  const {
    id,
    patient_id,
    staff_id,
    insurance_company_id,
    policy_id,
    class_id,
    appointment_date,
    approvel_table_id,
    patient_name,
    patient_mrn,
    serviceList,
    approval_number,
    insurance_company_information,
    policy_information,
    member_id,
    staff_information,
    class_information,
    patient_information,
    diagnosiscode,
  } = singleReviewApr;

  const [status, setStatus] = useState('');
  // console.log(singleReviewApr);

  const [approval_no, setApproval_no] = useState(approval_number);
  const [medication_approval_no, setMedication_approval_no] = useState(singleReviewApr?.medication_approval_no);
  const [approval_expiry_date, setApproval_expiry_date] = useState(getToday());
  const [approval_date, setApproval_date] = useState();
  const [preauth, setPreauth] = useState(null);
  const [medical_report, setMedical_report] = useState(null);
  const [remarks, setRemarks] = useState(singleReviewApr?.remarks);

  useEffect(() => {
    if (singleReviewApr?.approval_status !== undefined) {
      setStatus(singleReviewApr?.approval_status || '');
      setApproval_no(approval_number);
      setMedication_approval_no(singleReviewApr?.medication_approval_no);
      setApproval_expiry_date(singleReviewApr?.approval_expiry_date);
      setRemarks(singleReviewApr?.remarks);
    }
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
  }, [singleReviewApr]);

  const handleSubmitPending = () => {
    var arr1 = [];
    var arr2 = [];
    serviceList?.map((item) => {
      if (item?.checkbox_status) {
        arr1.push({
          id: item?.id,
          approval_qty: item?.approval_qty,
          approval_unit_price: item?.approval_unit_price,
          approval_gross_price: item?.approval_gross_price,
        });
      } else {
        arr2.push({
          id: item?.id,
          approval_qty: item?.approval_qty,
          approval_unit_price: item?.approval_unit_price,
          approval_gross_price: item?.approval_gross_price,
        });
      }
    });

    const body = {
      appointment_id: id,
      patient_id,
      staff_id,
      insurance_company_id,
      policy_id,
      class_id,
      approval_status: status || singleReviewApr?.approval_status,
      approval_no: approval_no || approval_number,
      approval_date: approval_date || singleReviewApr?.approval_date,
      approval_expiry_date:
        getDateFormate(new Date(approval_expiry_date)) ||
        getDateFormate(getToday()) ||
        singleReviewApr?.approval_expiry_date,
      preauth: preauth,
      // preauth: preauth !== null ? preauth : 'previous',
      medical_report,
      remarks: remarks || singleReviewApr?.remarks,
      serviceList: JSON.stringify(arr1),
      unCheckedServiceList: JSON.stringify(arr2),
      medicineList: JSON.stringify([]),
      unCheckedMedicationList: JSON.stringify([]),
      medication_approval_no: medication_approval_no || singleReviewApr?.medication_approval_no,
      medication_approval_status: '',
      medication_approval_date: '',
      medication_expiry_date: '',
      medication_preauth: '',
      medication_medical_report: '',
      medication_remarks: '',
      approvel_table_id,
    };
    // console.log(body);

    if (arr1?.length !== 0) {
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
    } else {
      toast.warn('please add atleast one service.');
    }
  };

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
      <MuiDialog open={open} close={close} title={t('services')} size="lg">
        <Grid container spacing={2} marginTop>
          <Grid item xs={12} md={4}>
            <MuiTextField disabled={true} label={t('Patient Name')} inputValue={`${patient_mrn}-${patient_name}`} />
          </Grid>
          <Grid item xs={12} md={2}>
            <MuiTextField
              disabled={true}
              label={t('Patient Iqama No.')}
              inputValue={patient_information?.iqama_id_no}
            />
          </Grid>
          <Grid item xs={12} md={2}>
            <MuiTextField disabled={true} label={t('Diagnosis Code')} inputValue={diagnosiscode} />
          </Grid>
          <Grid item xs={12} md={2}>
            <MuiTextField disabled={true} label={t('Member Id')} inputValue={member_id} />
          </Grid>
          <Grid item xs={12} md={2}>
            <MuiTextField disabled={true} label={t('Deductable')} inputValue={calcCoInsuranceMax()} />
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiTextField disabled={true} label={t('Company')} inputValue={insurance_company_information?.name} />
          </Grid>
          <Grid item xs={12} md={2}>
            <MuiTextField disabled={true} label={t('Policy No.')} inputValue={policy_information?.policy_number} />
          </Grid>
          <Grid item xs={12} md={2}>
            <MuiTextField disabled={true} label={t('Apt. Date')} inputValue={appointment_date} />
          </Grid>
          <Grid item xs={12} md={2}>
            <MuiTextField disabled={true} label={t('Doctor')} inputValue={staff_information?.name} />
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
            <MuiSelect
              label={t('status')}
              // defaultValue={singleReviewApr?.approval_status}
              value={status}
              changeHandler={(newValue) => setStatus(newValue)}
            >
              {statusList?.map((item) => (
                <MenuItem value={item || singleReviewApr?.approval_status}>{item}</MenuItem>
              ))}
            </MuiSelect>
          </Grid>
          {status === 'rejected' || status === 'further details required' ? (
            ''
          ) : (
            <Grid item xs={12} md={3}>
              <MuiTextField
                label={t('approval no.')}
                isRequired={true}
                inputValue={approval_no}
                changehandler={(newValue) => setApproval_no(newValue)}
              />
            </Grid>
          )}
          {status === 'rejected' || status === 'further details required' ? (
            ''
          ) : (
            <Grid item xs={12} md={3}>
              <MuiTextField
                label={t('medical aprv. no.')}
                disabled={true}
                inputValue={medication_approval_no || singleReviewApr?.medication_approval_no}
                changehandler={(newValue) => setMedication_approval_no(newValue)}
              />
            </Grid>
          )}
          {status === 'rejected' || status === 'further details required' ? (
            ''
          ) : (
            <Grid item xs={12} md={3}>
              <MuiDatePicker
                label={t('date')}
                inputFormat="dd-MM-yyyy"
                isRequired={false}
                value={approval_date || singleReviewApr?.approval_date}
                handleChange={(newValue) => setApproval_date(newValue)}
              />
            </Grid>
          )}
          {status === 'rejected' || status === 'further details required' ? (
            ''
          ) : (
            <Grid item xs={12} md={3}>
              <MuiDatePicker
                label={t('expiry')}
                inputFormat="dd-MM-yyyy"
                isRequired={false}
                minDate={approval_date || singleReviewApr?.approval_date}
                value={approval_expiry_date || getToday() || singleReviewApr?.approval_expiry_date}
                handleChange={(newValue) => setApproval_expiry_date(newValue)}
              />
            </Grid>
          )}
          {status === 'Approved subject to Medical/Progress note' && (
            <Grid item xs={12} md={3}>
              <TextField
                fullWidth
                size="small"
                focused
                label={t('medical report')}
                type="file"
                onChange={(e) => setMedical_report(e.target.files[0])}
              />
            </Grid>
          )}
          {status === 'rejected' || status === 'further details required' ? (
            ''
          ) : (
            <>
              <Grid item xs={12} md={3}>
                <Tooltip title={singleReviewApr?.preauth?.split('Approval/')[1]}>
                  <TextField
                    fullWidth
                    size="small"
                    focused
                    label={t('preauth')}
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
              <Grid
                item
                xs={12}
                md={3}
                // sx={{
                //   display: 'flex',
                //   alignItems: 'center',
                // }}
              >
                <IconButton sx={addPatient} onClick={() => window.open(`${singleReviewApr?.preauth}`, '_blank')}>
                  <RemoveRedEyeIcon />
                </IconButton>
              </Grid>
            </>
          )}
          <Grid item xs={12} md={3}>
            <MuiTextField
              label={t('remarks')}
              inputValue={remarks || singleReviewApr?.remarks}
              changehandler={(newValue) => setRemarks(newValue)}
            />
          </Grid>
          <Grid item xs={12}>
            {serviceList?.length !== 0 ? (
              <>
                <MuiTable headlist={titles}>
                  {serviceList?.map((item, index) => {
                    return (
                      <TableRow key={item?.id}>
                        <TableCell>{index + 1}</TableCell>
                        <TableCell align="center">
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
                        </TableCell>
                        <TableCell>{item?.service_code}</TableCell>
                        <TableCell>{item?.service_description_english}</TableCell>
                        <TableCell>{parseInt(item?.quantity)}</TableCell>
                        <TableCell>{parseInt(item?.unit_price)}</TableCell>
                        <TableCell>{parseInt(item?.gross_amount)}</TableCell>
                        <TableCell>{parseInt(item?.discount_amount)}</TableCell>
                        <TableCell>{parseInt(item?.vat_amount)}</TableCell>
                        <TableCell>{parseInt(item?.net_amount)}</TableCell>
                        <TableCell>
                          <TableTextField
                            value={item?.approval_qty}
                            disabled={status === 'Partially Approved' ? false : true}
                            size="small"
                            onChange={(e) =>
                              dispatch(
                                handleReviewedTable({
                                  check: 'qty',
                                  value: e.target.value,
                                  index,
                                })
                              )
                            }
                          />
                        </TableCell>
                        <TableCell>
                          <TableTextField
                            value={item?.approval_unit_price}
                            disabled={status === 'Partially Approved' ? false : true}
                            size="small"
                            onChange={(e) =>
                              dispatch(
                                handleReviewedTable({
                                  check: 'approveUnitPrice',
                                  value: e.target.value,
                                  index,
                                })
                              )
                            }
                          />
                        </TableCell>
                        <TableCell>{item?.approval_gross_price}</TableCell>
                      </TableRow>
                    );
                  })}
                </MuiTable>
              </>
            ) : (
              <NoData value={t('services')} />
            )}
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
const titles = [
  'no',
  'Action',
  'Code',
  'description',
  'qty',
  'unit price',
  'gross',
  'disc. amt.',
  'vat amount',
  'net amount',
  'approved qty',
  'approved unit price',
  'approved gross',
];

const statusList = [
  'Approved',
  'Approved subject to Medical/Progress note',
  'Partially Approved',
  'Conditionally Approved',
  'Limit Approved',
  'in process',
  'rejected',
  'further details required',
];

const addPatient = {
  borderRadius: '5px',
  border: ' 1px solid',
  padding: '7px 8px',
  color: (t) => t.palette.primary.main,
};
