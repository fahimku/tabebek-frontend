import { Grid, MenuItem } from '@mui/material';
import { t } from 'i18next';
import React from 'react';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';
import MuiDatePicker from '../../../../components/form/MuiDatePicker';
import MuiDialog from '../../../../components/form/MuiDialog';
import MuiSelect from '../../../../components/form/MuiSelect';
import MuiSubmitBtn from '../../../../components/form/MuiSubmitBtn';
import MuiTextField from '../../../../components/form/MuiTextField';
import { getToday } from '../../../../constants/helper';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import { PatientFinantialInfo, PatientOpeningBalance } from '../../config/PatientApi';

const OpeningBalanceModal = ({ open, close, fetchList, body }) => {
  const dispatch = useDispatch();
  const { id } = useParams();

  const [opening_balance_date, setOpening_balance_date] = useState(getToday());
  const [opening_balance_description, setOpening_balance_description] = useState('');
  const [opening_balance_amount, setOpening_balance_amount] = useState(null);
  const [opening_balance_type, setOpening_balance_type] = useState(null);

  const handleOpeningBalance = () => {
    const balanceBody = {
      patient_id: id,
      opening_balance_date,
      opening_balance_description,
      opening_balance_amount,
      opening_balance_type,
    };
    dispatch(PatientOpeningBalance(balanceBody))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          fetchList(body);
          close();
          setOpening_balance_date(getToday());
          setOpening_balance_description('');
          setOpening_balance_amount(0);
          setOpening_balance_type(0);
        }
      });
  };
  return (
    <>
      <MuiDialog open={open} close={close} title={t('opening balance')} size="sm">
        <Grid container spacing={2} marginTop={0}>
          <Grid item xs={12} md={6}>
            {/* <MuiDatePicker
              label={t('date')}
              inputFormat="dd-MM-yyyy"
              isRequired={false}
              value={opening_balance_date}
              handleChange={(newValue) => setOpening_balance_date(newValue)}
            /> */}
            <CustomDatePicker
              name="date"
              selected={opening_balance_date}
              isRequired={false}
              handleChange={(newValue) => setOpening_balance_date(newValue)}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <MuiTextField
              label={t('Description')}
              inputValue={opening_balance_description}
              changehandler={(newValue) => setOpening_balance_description(newValue)}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <MuiSelect
              name="type"
              label={t('Type')}
              vlaue={opening_balance_type}
              changeHandler={(newValue) => setOpening_balance_type(newValue)}
            >
              {['Debit', 'Credit'].map((item) => (
                <MenuItem value={item}>{item}</MenuItem>
              ))}
            </MuiSelect>
          </Grid>
          <Grid item xs={12} md={6}>
            <MuiTextField
              label={t('Amount')}
              type="number"
              inputValue={opening_balance_amount}
              changehandler={(newValue) => setOpening_balance_amount(newValue)}
            />
          </Grid>
          <Grid item xs={12} textAlign="right">
            <MuiSubmitBtn type="button" text={t('Add')} onClick={() => handleOpeningBalance()} />
          </Grid>
          {/* <Grid item xs={12}>
            {[]?.length !== 0 ? (
              <>
                <MuiTable headlist={titles}>
                  {[]?.map((item, index) => {
                    return (
                      <TableRow key={item?.id}>
                        <TableCell>{index + 1}</TableCell>
                        <TableCell>{parseInt(item?.quantity)}</TableCell>
                        <TableCell>{parseInt(item?.unit_price)}</TableCell>
                        <TableCell>{parseInt(item?.gross_amount)}</TableCell>
                        <TableCell>{parseInt(item?.discount_amount)}</TableCell>
                        <TableCell>{parseInt(item?.vat_amount)}</TableCell>
                        <TableCell>{parseInt(item?.net_amount)}</TableCell>
                      </TableRow>
                    );
                  })}
                </MuiTable>
              </>
            ) : (
              <NoData value={t("opening balance")} />
            )}
          </Grid> */}
        </Grid>
      </MuiDialog>
    </>
  );
};

export default OpeningBalanceModal;

// const titles = ["data", "description", "type"];
