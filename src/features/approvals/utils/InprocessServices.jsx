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
import { GetInprocessApr, InprocessAprStatus } from '../config/ApprovalApi';
import { handleInprogressTable } from '../config/ApprovalSlice';

const InprocessServices = () => {
  const dispatch = useDispatch();
  const { singleinProgressApr, checkedArr } = useSelector((state) => state.ApprovalSlice);
  const { serviceList } = singleinProgressApr;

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

  return (
    <>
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
            value={approval_expiry_date}
            handleChange={(newValue) => setApproval_expiry_date(newValue)}
          />
        </Grid>
      )}
      {status === 'Approved to Medical/Progress note' && (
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
    </>
  );
};

export default InprocessServices;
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
  'Approved to Medical/Progress note',
  'Partially Approved',
  'Limit Approved',
  'Conditionally Approved',
  'rejected',
  'further details required',
];
