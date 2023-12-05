import { Grid, MenuItem, TableCell, TableRow, TextField } from '@mui/material';
import { t } from 'i18next';
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import MuiCheckBox from '../../../components/form/MuiCheckBox';
import MuiDatePicker from '../../../components/form/MuiDatePicker';
import MuiDialog from '../../../components/form/MuiDialog';
import MuiSelect from '../../../components/form/MuiSelect';
import MuiSubmitBtn from '../../../components/form/MuiSubmitBtn';
import MuiTextField from '../../../components/form/MuiTextField';
import MuiTable from '../../../components/ui/MuiTable';
import NoData from '../../../components/ui/NoData';
import { getDateFormate, getFixedAmount, getToday } from '../../../constants/helper';
import { TableTextField } from '../../Inventory/styles';
import { InprocessAprStatus } from '../config/ApprovalApi';
import { handleApprovalList, handleInprogressTable } from '../config/ApprovalSlice';

const InprocessModal = ({ open, close, selectedId }) => {
  const dispatch = useDispatch();
  const { singleinProgressApr, checkedArr } = useSelector((state) => state.ApprovalSlice);
  const {
    appointment_date,
    patient_name,
    serviceList,
    id,
    patient_id,
    staff_id,
    insurance_company_id,
    policy_information,
    member_id,
    policy_id,
    staff_information,
    class_id,
    insurance_company_information,
    class_information,
    patient_information,
    patient_mrn,
  } = singleinProgressApr;

  const [status, setStatus] = useState('');
  const [aptdate, setAptDate] = useState(getToday());
  const [approval_no, setApproval_no] = useState('');
  const [medication_approval_no, setMedication_approval_no] = useState('');
  const [approval_expiry_date, setApproval_expiry_date] = useState(null);
  const [preauth, setPreauth] = useState(null);
  const [medical_report, setMedical_report] = useState(null);
  const [remarks, setRemarks] = useState('');
  // console.log(aptdate)

  const handleGrossApproved = (e, index) => {
    const { value } = e.target;
    dispatch(
      handleInprogressTable({
        check: 'approveGrossPrice',
        value,
        index,
      })
    );
    if (Number(value) === 0) {
      dispatch(
        handleInprogressTable({
          check: 'checkbox',
          value: false,
          index,
        })
      );
      dispatch(
        handleInprogressTable({
          check: 'checkedArr',
        })
      );
    } else {
      dispatch(
        handleInprogressTable({
          check: 'checkbox',
          value: true,
          index,
        })
      );
      dispatch(
        handleInprogressTable({
          check: 'checkedArr',
        })
      );
    }
  };

  const handleCheckboxStatus = (newValue, index, item) => {
    const newGross = Number(item?.quantity) * Number(item?.unit_price);
    dispatch(
      handleInprogressTable({
        check: 'checkbox',
        value: newValue,
        index,
      })
    );
    dispatch(
      handleInprogressTable({
        check: 'checkedArr',
      })
    );
    if (newValue) {
      dispatch(
        handleInprogressTable({
          check: 'approveGrossPrice',
          value: newGross,
          index,
        })
      );
    } else {
      dispatch(
        handleInprogressTable({
          check: 'approveGrossPrice',
          value: 0,
          index,
        })
      );
    }
  };

  const handleSubmitPending = () => {
    var arr = [];
    serviceList?.map((item) => {
      if (item?.checkbox_status) {
        arr.push({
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
      approval_status: status,
      approval_no,
      approval_date: getDateFormate(aptdate) || getDateFormate(getToday()),
      approval_expiry_date: getDateFormate(approval_expiry_date) || getDateFormate(getToday()),
      preauth,
      medical_report,
      remarks,
      serviceList: JSON.stringify(arr),
      medicineList: [],
      medication_approval_no,
      medication_approval_status: '',
      medication_approval_date: '',
      medication_expiry_date: '',
      medication_preauth: '',
      medication_remarks: '',
      medication_medical_report: '',
    };

    if (arr?.length !== 0) {
      if (status === 'rejected' || status === 'further details required') {
        dispatch(InprocessAprStatus(body))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              handleReset(arr);
            }
          });
      } else if (status === 'Approved subject to Medical/Progress note ') {
        if (
          status !== '' &&
          approval_no !== '' &&
          // medication_approval_no !== "" &&
          approval_expiry_date !== null &&
          preauth !== null &&
          medical_report !== null
        ) {
          dispatch(InprocessAprStatus(body))
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                handleReset(arr);
              }
            });
        } else {
          toast.warn('Please Fill All Fields');
        }
      } else {
        if (
          status !== '' &&
          approval_no !== '' &&
          // medication_approval_no !== "" &&
          approval_expiry_date !== null &&
          preauth !== null
        ) {
          dispatch(InprocessAprStatus(body))
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                handleReset(arr);
              }
            });
        } else {
          toast.warn('Please Fill All Fields');
        }
      }
    } else {
      toast.warn('please add atleast one service.');
    }
  };

  const handleReset = (arr) => {
    if (serviceList?.length === arr?.length) {
      dispatch(
        handleApprovalList({
          check: 'process',
          id: selectedId,
        })
      );
    }
    close();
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
    <MuiDialog open={open} close={close} title={t('In-process Preview')} size="lg">
      <Grid container spacing={2} marginTop={0}>
        <Grid item xs={12} md={4}>
          <MuiTextField disabled={true} label={t('Patient Name')} inputValue={`${patient_mrn}-${patient_name}`} />
        </Grid>
        <Grid item xs={12} md={2}>
          <MuiTextField disabled={true} label={t('Patient Iqama No.')} inputValue={patient_information?.iqama_id_no} />
        </Grid>
        <Grid item xs={12} md={2}>
          <MuiTextField disabled={true} label={t('Member Id')} inputValue={member_id} />
        </Grid>
        <Grid item xs={12} md={2}>
          <MuiTextField disabled={true} label={t('Deductable')} inputValue={calcCoInsuranceMax()} />
        </Grid>
        <Grid item xs={12} md={2}>
          <MuiTextField disabled={true} label={t('Doctor')} inputValue={staff_information?.name} />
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
          <MuiSelect label={t('status')} value={status} changeHandler={(newValue) => setStatus(newValue)}>
            {statusList?.map((item) => (
              <MenuItem value={item}>{item}</MenuItem>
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
        {/* {status === 'rejected' || status === 'further details required' ? (
          ''
        ) : (
          <Grid item xs={12} md={3}>
            <MuiTextField
              label={t('medical aprv. no.')}
              disabled={true}
              inputValue={medication_approval_no}
              changehandler={(newValue) => setMedication_approval_no(newValue)}
            />
          </Grid>
        )} */}
        {status === 'rejected' || status === 'further details required' ? (
          ''
        ) : (
          <Grid item xs={12} md={3}>
            <MuiDatePicker
              label={t('date')}
              inputFormat="dd-MM-yyyy"
              isRequired={false}
              value={aptdate}
              handleChange={(newValue) => setAptDate(newValue)}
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
              isRequired={true}
              minDate={aptdate}
              value={approval_expiry_date}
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
              // value={medical_report}
              onChange={(e) => setMedical_report(e.target.files[0])}
            />
          </Grid>
        )}
        {status === 'rejected' || status === 'further details required' ? (
          ''
        ) : (
          <Grid item xs={12} md={3}>
            <TextField
              fullWidth
              size="small"
              focused
              label={t('preauth')}
              type="file"
              // value={preauth}
              onChange={(e) => setPreauth(e.target.files[0])}
            />
          </Grid>
        )}
        <Grid item xs={12} md={3}>
          <MuiTextField label={t('remarks')} inputValue={remarks} changehandler={(newValue) => setRemarks(newValue)} />
        </Grid>
        <Grid item xs={12}>
          {singleinProgressApr?.serviceList?.length !== 0 ? (
            <>
              <MuiTable headlist={titles}>
                {serviceList?.map((item, index) => {
                  return (
                    <TableRow key={item?.id}>
                      <TableCell>{index + 1}</TableCell>
                      <TableCell align="center">
                        <MuiCheckBox
                          value={item?.checkbox_status}
                          changehandler={(newValue) => handleCheckboxStatus(newValue, index, item)}
                        />
                      </TableCell>
                      <TableCell>{item?.service_code}</TableCell>
                      <TableCell>{item?.service_description_english}</TableCell>
                      <TableCell>{item?.quantity}</TableCell>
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
                              handleInprogressTable({
                                check: 'qty',
                                value: e.target.value,
                                index,
                              })
                            )
                          }
                        />
                      </TableCell>
                      <TableCell>
                        {item?.approval_unit_price}
                        {/* <TableTextField
                          value={item?.approval_unit_price}
                          disabled={status === "Limit Approved" ? false : true}
                          size="small"
                          onChange={(e) =>
                            dispatch(
                              handleInprogressTable({
                                check: "approveUnitPrice",
                                value: e.target.value,
                                index,
                              })
                            )
                          }
                        /> */}
                      </TableCell>
                      <TableCell>
                        <TableTextField
                          value={Number(getFixedAmount(item?.approval_gross_price)).toString()}
                          disabled={status === 'Limit Approved' ? false : true}
                          size="small"
                          onChange={(e) => handleGrossApproved(e, index)}
                        />
                      </TableCell>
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
          <MuiSubmitBtn
            type="button"
            text="save"
            disabled={checkedArr?.length !== 0 ? false : true}
            onClick={() => handleSubmitPending()}
          />
        </Grid>
      </Grid>
    </MuiDialog>
  );
};

export default InprocessModal;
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
  'Limit Approved',
  'Conditionally Approved',
  'rejected',
  'further details required',
];
