import { Grid } from '@mui/material';
import { useSelector } from 'react-redux';
import SalesCashItemsTable from '../sales-inv-selected-item-table/SalesCashItemsTable';
import { forwardRef, useImperativeHandle } from 'react';

const SalesCashInvDetails = forwardRef(({ watch }, ref) => {
  const { selectedInvsList } = useSelector((state) => state.SalesInvoiceSlice);
  const dataObj = {
    invoice_date: '14-05-2025',
    invoice_time: '10:53',
    business_unit_id: 77,
    invoice_type: 'Cash',
    invoice_ids: [],
    comment: '',
  };
  useImperativeHandle(ref, () => ({
    getData: () => dataObj,
  }));
  return (
    <>
      <Grid item xs={12}>
        <SalesCashItemsTable tableData={selectedInvsList} />
      </Grid>
    </>
  );
});

export default SalesCashInvDetails;
