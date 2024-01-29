import { Grid, TableCell, TableRow } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import MuiTable from '../../../../components/ui/MuiTable';
import NoData from '../../../../components/ui/NoData';
import MuiCheckBox from '../../../../components/form/MuiCheckBox';
import { TableTextField } from 'src/features/Inventory/styles';
import { handleCreditNoteStatus, handleNoteInvoiceList } from '../../config/BillingSlice';
import { useRef } from 'react';
import { getFixedAmount } from 'src/constants/helper';
import { useLocation } from 'react-router-dom';

const CreditNoteServices = ({ handleCalculateTotal }) => {
  const dispatch = useDispatch();
  const inputRef = useRef();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { printCreditNoteData } = useSelector((state) => state.BillingSlice);

  const [checkedAll, setCheckedAll] = useState(false);

  useEffect(() => {
    var isChecked = printCreditNoteData?.services?.every((item) => item?.checkbox_status);
    setCheckedAll(isChecked);
  }, [handleCalculateTotal]);

  const handlecheckBox = (newValue, index) => {
    dispatch(handleCreditNoteStatus(true));
    dispatch(
      handleNoteInvoiceList({
        check: 'checkbox',
        newValue,
        index,
      })
    );
    handleCalculateTotal();
  };

  const handleQuantity = (e, item, index) => {
    const { value } = e.target;
    dispatch(handleCreditNoteStatus(true));

    var newValue = value;

    if (parseFloat(value) > 0) {
      if (parseFloat(value) <= item?.mainQty) {
        inputRef.current.value = value;
      } else {
        newValue = value?.substr(value?.length - 1);
        if (parseFloat(newValue) <= item?.mainQty) {
          inputRef.current.value = newValue;
        } else {
          inputRef.current.value = item?.mainQty;
        }
      }
    } else {
      inputRef.current.value = 1;
    }

    dispatch(
      handleNoteInvoiceList({
        check: 'creditQty',
        newValue: inputRef.current.value > 0 ? inputRef.current.value : 1,
        index,
      })
    );
    handleCalculateTotal();
  };

  const handleMainCheckbox = (newValue) => {
    dispatch(handleCreditNoteStatus(true));
    setCheckedAll(newValue);
    dispatch(
      handleNoteInvoiceList({
        check: 'checkboxall',
        newValue,
      })
    );
    handleCalculateTotal();
  };

  const invoiceHeadTitle = [
    <MuiCheckBox
      name="main_Box"
      disabled={viewOnly}
      value={checkedAll}
      changehandler={(newValue) => handleMainCheckbox(newValue)}
    />,
    'code',
    'disc.',
    'qty',
    // 'cosm. qty.',
    // 'rem. qty.',
    'refund qty.',
    'unit price',
    'gross',
    'disc.(%)',
    'disc.(Amt)',
    'vat(%)',
    'vat(Amt)',
    'net amount',
  ];

  return (
    <>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          {printCreditNoteData?.services ? (
            <MuiTable headlist={invoiceHeadTitle}>
              {printCreditNoteData?.services?.map(
                (item, index) =>
                  item?.refund_qty > 0 && (
                    <TableRow hover key={item?.id}>
                      <TableCell>
                        <MuiCheckBox
                          value={item?.checkbox_status}
                          disabled={item?.refund_qty <= 0 || viewOnly}
                          changehandler={(newValue) => handlecheckBox(newValue, index)}
                        />
                      </TableCell>
                      <TableCell>{item?.service_code}</TableCell>
                      <TableCell>{item?.service_description_english}</TableCell>
                      <TableCell>{item?.quantity}</TableCell>
                      {/* <TableCell>{item?.consumed_qty}</TableCell>
                  <TableCell>{item?.remaining_qty}</TableCell> */}
                      <TableCell>
                        <TableTextField
                          size="small"
                          type="number"
                          inputRef={inputRef}
                          disabled={!item?.checkbox_status || viewOnly}
                          value={item?.refund_qty}
                          onChange={(e) => handleQuantity(e, item, index)}
                        />
                      </TableCell>
                      <TableCell>{item?.unit_price}</TableCell>
                      <TableCell>{getFixedAmount(item?.gross_amount)}</TableCell>
                      <TableCell>{item?.discount}</TableCell>
                      <TableCell>{getFixedAmount(item?.discount_amount)}</TableCell>
                      <TableCell>{item?.vat}</TableCell>
                      <TableCell>{getFixedAmount(item?.vat_amount)}</TableCell>
                      <TableCell>{getFixedAmount(item?.net_amount)}</TableCell>
                    </TableRow>
                  )
              )}
            </MuiTable>
          ) : (
            <NoData value={t('invoices')} />
          )}
        </Grid>
      </Grid>
    </>
  );
};

export default CreditNoteServices;
