import { Box, Grid } from '@mui/material';
import MuiDialog from 'src/components/form/MuiDialog';

const BoldSpan = ({ str }) => {
  return (
    <span>
      <b>{str}</b>
    </span>
  );
};

const QtyCheckModal = ({ open, close, title, data }) => {
  return (
    <>
      <MuiDialog open={open} close={close} title={title} size="sm">
        <Grid item xs={12}>
          {data?.map((v) => {
            var reqQty = Number(v?.quantity || 0) - Number(v?.warehouse_id?.product_quantity || 0);
            var productStr =
              (v?.warehouse_id?.code ? `${v?.warehouse_id?.code || ''} - ${v?.warehouse_id?.name}` : '') || '';
            return (
              <Box>
                <BoldSpan str={reqQty} /> units of <BoldSpan str={v?.product_name || ''} /> needed in{' '}
                <BoldSpan str={productStr} /> to complete this transaction.
              </Box>
            );
          })}
        </Grid>
      </MuiDialog>
    </>
  );
};

export default QtyCheckModal;
