import { TableCell, TableRow } from '@mui/material';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import MuiTable from 'src/components/ui/MuiTable';
import { TableTextField } from 'src/features/Inventory/styles';
import { handleInvActivityLogs, handlePerformaInvoice, handlePerformaStatus } from '../../config/BillingSlice';
import NoData from 'src/components/ui/NoData';
import { getFixedAmount } from 'src/constants/helper';
import { useParams } from 'react-router-dom';

const PerformaInvoicesTable = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { PerformaCalcItemsList } = useSelector((state) => state?.BillingSlice);

  const handleDisc = (e, index, desc) => {
    if (id) {
      dispatch(
        handleInvActivityLogs({
          check: 'addUpdate',
          id: `desc_id`,
          newLog: `Performa Invoice Description Changed from ${desc || ''} to ${e.target.value} `,
        })
      );
    }
    dispatch(handlePerformaStatus(true));
    dispatch(
      handlePerformaInvoice({
        check: 'desc_item',
        newValue: e.target.value,
        index,
      })
    );
  };

  return (
    <>
      {PerformaCalcItemsList?.length !== 0 ? (
        <MuiTable headlist={performaInvoiceHeadTitle}>
          {PerformaCalcItemsList?.map((item, index) => {
            return (
              <TableRow key={item?.id}>
                <TableCell>{index + 1}</TableCell>
                <TableCell>
                  <TableTextField
                    size="small"
                    type="text"
                    width="100%"
                    value={item?.service_description_english}
                    onChange={(e) => handleDisc(e, index, item?.service_description_english)}
                  />
                </TableCell>
                <TableCell>{item?.quantity}</TableCell>
                <TableCell>{getFixedAmount(item?.price) || 0}</TableCell>
                <TableCell>{getFixedAmount(item?.gross_amount) || 0}</TableCell>
                <TableCell>{getFixedAmount(item?.discount_amount) || 0}</TableCell>
                <TableCell>{getFixedAmount(item?.net_before_vat) || 0}</TableCell>
                <TableCell>{getFixedAmount(item?.co_insurance) || 0}</TableCell>
                <TableCell>{getFixedAmount(item?.insurance_credit_receivable) || 0}</TableCell>
                <TableCell>{getFixedAmount(item?.vat_on_insurance_credit_receivable) || 0}</TableCell>
              </TableRow>
            );
          })}
        </MuiTable>
      ) : (
        <NoData value="Items" />
      )}
    </>
  );
};

export default PerformaInvoicesTable;
const performaInvoiceHeadTitle = [
  'no',
  'Description',
  'Qty',
  'Unit Price',
  'Gross Amount',
  'Discount Amount',
  'Net Before',
  'Patient Share',
  'Insurance Share',
  'vat Amount',
];
