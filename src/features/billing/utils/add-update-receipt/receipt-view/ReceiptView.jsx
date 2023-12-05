import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Grid,
  TableCell,
  TableRow,
  Typography,
} from '@mui/material';
import React from 'react';
import { useRef } from 'react';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import GoBack from 'src/components/ui/GoBack';
import { PrintReceipt } from 'src/features/billing/config/BillingApi';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { invoiceWrapper } from 'src/features/billing/components/Invoices';
import { getFixedAmount } from 'src/constants/helper';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import MuiTable from 'src/components/ui/MuiTable';
import { useState } from 'react';
import { InvoiceBox } from 'src/features/billing/styles';
import ReceiptActivityLogs from '../ReceiptActivityLogs';
import ReceiptViewDetail from './ReceiptViewDetail';

const ReceiptView = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { id } = useParams();
  const navigate = useNavigate();
  const [viewReceiptObj, setViewReceiptObj] = useState(null);

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;

    if (id) {
      dispatch(PrintReceipt(id))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setViewReceiptObj(data?.data);
          }
        });
    }
  }, []);

  const simpleReceiptTable = (
    <MuiTable headlist={headerList}>
      {viewReceiptObj?.receipt_invoice?.map((item, index) => (
        <TableRow key={item?.id + index}>
          <TableCell>{item?.invoice_information?.invoice_number}</TableCell>
          <TableCell>{item?.invoice_information?.name}</TableCell>
          <TableCell>{item?.cash_invoice_information?.net_amount}</TableCell>
          <TableCell>{item?.cash_invoice_information?.pending_amount}</TableCell>
          <TableCell>{getFixedAmount(item?.cash_invoice_information?.credit_applied + item?.paid_amount)}</TableCell>
        </TableRow>
      ))}
    </MuiTable>
  );

  const advanceReceiptTable = (
    <MuiTable headlist={advanceHeaderList}>
      {viewReceiptObj?.advance_service?.map((item, index) => {
        var ServicePackageCode = '';
        var ServicePackageDesc = '';
        var ServicePackageNet = '';
        if (item?.service_information) {
          ServicePackageCode = item?.service_information?.service_code;
          ServicePackageDesc = item?.service_information?.service_description_english;
          ServicePackageNet = item?.service_information?.net_amount;
        } else {
          ServicePackageCode = item?.package_information?.package_code;
          ServicePackageDesc = item?.package_information?.package_description_english;
          ServicePackageNet = item?.package_information?.price;
        }
        return (
          <TableRow key={item?.id + index}>
            <TableCell>{ServicePackageCode}</TableCell>
            <TableCell>{ServicePackageDesc}</TableCell>
            <TableCell>{ServicePackageNet}</TableCell>
          </TableRow>
        );
      })}
    </MuiTable>
  );

  return (
    <>
      <Box marginBottom={4}>
        <TitleWrapper>
          <GoBack to="/billings/3" />
          <HeadTitle>Receipt</HeadTitle>
        </TitleWrapper>
      </Box>
      <Box sx={invoiceWrapper}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <ReceiptViewDetail selectedItem={viewReceiptObj} />
          </Grid>

          <Grid item xs={12}>
            {viewReceiptObj?.create_advance_receipt ? advanceReceiptTable : simpleReceiptTable}
          </Grid>

          <Grid item xs={12} md={8} xl={9}></Grid>

          <Grid item xs={12} md={4} xl={3}>
            <InvoiceBox>
              <Typography>Total Paid Amount</Typography>
              <Typography className="calcvalue">{getFixedAmount(viewReceiptObj?.receipt_amount)}</Typography>
            </InvoiceBox>
            <InvoiceBox>
              <Typography>Total Use Credit</Typography>
              <Typography className="calcvalue">{getFixedAmount(viewReceiptObj?.advance_amount)}</Typography>
            </InvoiceBox>
            <InvoiceBox>
              <Typography>Net Receipt</Typography>
              <Typography className="calcvalue">{getFixedAmount(viewReceiptObj?.net_before_vat)}</Typography>
            </InvoiceBox>
            <InvoiceBox>
              <Typography> Payment Mode</Typography>
              <Typography className="calcvalue">
                {getFixedAmount(viewReceiptObj?.receipt_amount + viewReceiptObj?.advance_amount)}
              </Typography>
            </InvoiceBox>
            <InvoiceBox>
              <Typography>Payment Mode</Typography>
              <Typography className="calcvalue">{viewReceiptObj?.payment_method}</Typography>
            </InvoiceBox>
            {viewReceiptObj?.payment_method === 'Split Payment' && (
              <>
                <InvoiceBox>
                  <Typography>Split Mode</Typography>
                  <Typography className="calcvalue">{viewReceiptObj?.split_payment_method_one}</Typography>
                </InvoiceBox>
                <InvoiceBox>
                  <Typography>Split Mode Amount</Typography>
                  <Typography className="calcvalue">{viewReceiptObj?.split_payment_method_one_amount}</Typography>
                </InvoiceBox>
                <InvoiceBox>
                  <Typography>Split Mode</Typography>
                  <Typography className="calcvalue">{viewReceiptObj?.split_payment_method_two}</Typography>
                </InvoiceBox>
                <InvoiceBox>
                  <Typography>Split Mode Amount</Typography>
                  <Typography className="calcvalue">{viewReceiptObj?.split_payment_method_two_amount}</Typography>
                </InvoiceBox>
              </>
            )}

            <InvoiceBox>
              <Typography> Reference ID</Typography>
              <Typography className="calcvalue">{viewReceiptObj?.payment_transaction_id}</Typography>
            </InvoiceBox>
          </Grid>

          <Grid item xs={12}>
            <Accordion>
              <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
                <Typography>Comments & Logs</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <ReceiptActivityLogs />
              </AccordionDetails>
            </Accordion>
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default ReceiptView;

const headerList = ['Invoice No.', 'Business Unit', 'Grand Total (Amt)', 'Outstanding (Amt)', 'Allocated (Amt)'];

const advanceHeaderList = ['Service/Package Code', 'Desc.', 'Net(Amt)'];
