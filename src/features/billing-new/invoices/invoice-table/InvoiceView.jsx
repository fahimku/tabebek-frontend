import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Grid,
  MenuItem,
  TableCell,
  TableRow,
  Typography,
} from '@mui/material';
import React from 'react';
import { useRef } from 'react';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import GoBack from 'src/components/ui/GoBack';
import { GenerateInvoicePdf, SingleInvoiceView, ViewPerformaTaxInvoice } from 'src/features/billing/config/BillingApi';
import { calcWrapper } from 'src/features/billing/create-invoice/cash-create/CreateCashInvoice';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import InvoiceActivityLogs from '../update-invoice/cash-invoice/InvoiceActivityLogs';
import { invoiceWrapper } from 'src/features/billing/components/Invoices';
import { getFixedAmount } from 'src/constants/helper';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import MuiTable from 'src/components/ui/MuiTable';
import { isInvoiceType } from 'src/features/billing/utils/UpdateCashInvoice';
import InvoiceDetailView from '../InvoiceDetailView';
import { useState } from 'react';
import DropDown from 'src/components/ui/DropDown';
import ViewInvoiceMenu from './ViewInvoiceMenu';
import { InvoiceBox } from 'src/features/billing/styles';

const InvoiceView = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { id } = useParams();
  const navigate = useNavigate();
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { billing_draft_payment } = roleHasPermissionList;
  const [show, setShow] = useState(null);
  const [viewInvObj, setViewInvObj] = useState(null);

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;

    if (id) {
      if (viewInvObj?.invoice_type !== 'Insurance' || viewInvObj?.invoice_type !== 'Credit') {
        const body = {
          invoiceid: id,
          apiType: 'print-branch-invoice',
        };
        dispatch(GenerateInvoicePdf(body))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              setViewInvObj(data?.data);
            }
          });
        // dispatch(SingleInvoiceView(id));
      } else {
        dispatch(ViewPerformaTaxInvoice(id))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              setViewInvObj(data?.data);
            }
          });
      }
    }
  }, []);

  const insObj = (
    <Grid item xs={12} md={6} lg={6} xl={3}>
      <InvoiceBox>
        <Typography>Patient Share On Unapproved Services</Typography>
        <Typography>
          {getFixedAmount(viewInvObj?.cash_invoice_information?.patient_share_not_approved_services) || 0}
        </Typography>
      </InvoiceBox>
      <InvoiceBox>
        <Typography>Vat on Unapproved services</Typography>
        <Typography>{getFixedAmount(viewInvObj?.cash_invoice_information?.vat_on_unapproved_services) || 0}</Typography>
      </InvoiceBox>
      <InvoiceBox>
        <Typography>Co Insurance with VAT</Typography>
        <Typography>{getFixedAmount(viewInvObj?.cash_invoice_information?.co_insurance_with_vat) || 0}</Typography>
      </InvoiceBox>
      <InvoiceBox>
        <Typography>Citizen VAT Exemption</Typography>
        <Typography>{getFixedAmount(viewInvObj?.cash_invoice_information?.citizen_vat_exemption) || 0}</Typography>
      </InvoiceBox>
      <InvoiceBox>
        <Typography>Insurance Receivable</Typography>
        <Typography>{getFixedAmount(viewInvObj?.performa_invoice_information?.insurance_receivable) || 0}</Typography>
      </InvoiceBox>
      <InvoiceBox>
        <Typography>VAT on Insurance Receivable</Typography>
        <Typography>
          {getFixedAmount(viewInvObj?.performa_invoice_information?.vat_on_insurance_receivable) || 0}
        </Typography>
      </InvoiceBox>
      <InvoiceBox>
        <Typography>Net Insurance Receivable</Typography>
        <Typography>
          {getFixedAmount(viewInvObj?.performa_invoice_information?.net_insurance_receivable) || 0}
        </Typography>
      </InvoiceBox>
    </Grid>
  );

  const creditObj = (
    <Grid item xs={12} md={6} lg={6} xl={3}>
      <InvoiceBox>
        <Typography>Co Insurance With VAT</Typography>
        <Typography>{getFixedAmount(viewInvObj?.cash_invoice_information?.co_insurance_with_vat)}</Typography>
      </InvoiceBox>
      <InvoiceBox>
        <Typography>Citizen VAT Exemption</Typography>
        <Typography>{getFixedAmount(viewInvObj?.cash_invoice_information?.citizen_vat_exemption)}</Typography>
      </InvoiceBox>
      <InvoiceBox>
        <Typography>Credit Receivable</Typography>
        <Typography>{getFixedAmount(viewInvObj?.credit_invoice_information?.credit_receivable)}</Typography>
      </InvoiceBox>
      <InvoiceBox>
        <Typography>VAT on Credit Receivable</Typography>
        <Typography>{getFixedAmount(viewInvObj?.credit_invoice_information?.vat_on_credit_receivable)}</Typography>
      </InvoiceBox>
      <InvoiceBox>
        <Typography>Citizen VAT Exemption on Credit Receivable</Typography>
        <Typography>
          {getFixedAmount(viewInvObj?.credit_invoice_information?.vat_exemption_credit_receivable)}
        </Typography>
      </InvoiceBox>
      <InvoiceBox>
        <Typography>Net Credit Receivable</Typography>
        <Typography>{getFixedAmount(viewInvObj?.credit_invoice_information?.net_credit_receivable)}</Typography>
      </InvoiceBox>
    </Grid>
  );

  return (
    <>
      <Box marginBottom={4}>
        <TitleWrapper>
          <GoBack to="/billings/1" />
          <HeadTitle>Invoice</HeadTitle>
          <Wrapper>
            <ViewInvoiceMenu viewInvObj={viewInvObj} />
            {/* <MuiSubmitBtn text="edit" width="4rem" height="1.7rem" onClick={() => handleEdit()} /> */}
          </Wrapper>
        </TitleWrapper>
      </Box>
      <Box sx={invoiceWrapper}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <InvoiceDetailView selectedItem={viewInvObj} isStatus={true} />
          </Grid>

          <Grid item xs={12}>
            <MuiTable headlist={headerList}>
              {viewInvObj?.services?.map((item, index) => (
                <TableRow key={item?.id}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>{item?.service_code}</TableCell>
                  <TableCell>{item?.service_description_english}</TableCell>
                  <TableCell>{item?.quantity}</TableCell>
                  <TableCell>{item?.unit_price}</TableCell>
                  <TableCell>{item?.gross_amt}</TableCell>
                  <TableCell>{item?.discount}</TableCell>
                  <TableCell>{item?.discount_amount}</TableCell>
                  <TableCell>{item?.vat}</TableCell>
                  <TableCell>{item?.vat_amount}</TableCell>
                  <TableCell>{item?.net_amount}</TableCell>
                </TableRow>
              ))}
              {viewInvObj?.packages?.map((item, index) => (
                <TableRow key={item?.id}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>{item?.package_code}</TableCell>
                  <TableCell>{item?.package_description_english}</TableCell>
                  <TableCell>{item?.quantity || 0}</TableCell>
                  <TableCell>{item?.unit_price || 0}</TableCell>
                  <TableCell>{item?.gross_amt || 0}</TableCell>
                  <TableCell>{item?.discount || 0}</TableCell>
                  <TableCell>{item?.discount_amount || 0}</TableCell>
                  <TableCell>{item?.vat || 0}</TableCell>
                  <TableCell>{item?.vat_amount || 0}</TableCell>
                  <TableCell>{item?.net_amount || 0}</TableCell>
                </TableRow>
              ))}
            </MuiTable>
          </Grid>

          <Grid item xs={12} md={8} xl={6}></Grid>
          {isInvoiceType(viewInvObj?.invoice_type) === 'Insurance' ? (
            insObj
          ) : isInvoiceType(viewInvObj?.invoice_type) === 'Credit' ? (
            creditObj
          ) : (
            <Grid item xs={12} md={6} lg={6} xl={9}></Grid>
          )}

          <Grid item xs={12} md={6} lg={6} xl={3}>
            <InvoiceBox>
              <Typography>Gross Amount</Typography>
              <Typography className="calcvalue">{getFixedAmount(viewInvObj?.gross_amount)}</Typography>
            </InvoiceBox>
            <InvoiceBox>
              <Typography>Discount Amount</Typography>
              <Typography className="calcvalue">{getFixedAmount(viewInvObj?.discount_amount)}</Typography>
            </InvoiceBox>
            <InvoiceBox>
              <Typography>Total Before VAT</Typography>
              <Typography className="calcvalue">{getFixedAmount(viewInvObj?.net_before_vat)}</Typography>
            </InvoiceBox>
            <InvoiceBox>
              <Typography>Total VAT</Typography>
              <Typography className="calcvalue">{getFixedAmount(viewInvObj?.tax)}</Typography>
            </InvoiceBox>
            <InvoiceBox>
              <Typography>Citizen VAT Exemption</Typography>
              <Typography className="calcvalue">
                {viewInvObj?.cash_invoice_information?.citizen_vat_exemption}
              </Typography>
            </InvoiceBox>
            <InvoiceBox>
              <Typography>Net Amount</Typography>
              <Typography className="calcvalue">
                {getFixedAmount(viewInvObj?.cash_invoice_information?.net_amount)}
              </Typography>
            </InvoiceBox>
            <InvoiceBox>
              <Typography>Available Credit</Typography>
              <Typography className="calcvalue">{viewInvObj?.advance_balance}</Typography>
            </InvoiceBox>
            <InvoiceBox>
              <Typography>Use Credit</Typography>
              <Typography className="calcvalue">{viewInvObj?.cash_invoice_information?.credit_applied}</Typography>
            </InvoiceBox>
            <InvoiceBox>
              <Typography>Receipt Amount</Typography>
              <Typography className="calcvalue">{viewInvObj?.cash_invoice_information?.receipt_amount}</Typography>
            </InvoiceBox>
            <InvoiceBox>
              <Typography>Payment Method</Typography>
              <Typography className="calcvalue">{viewInvObj?.cash_invoice_information?.payment_method}</Typography>
            </InvoiceBox>

            {viewInvObj?.cash_invoice_information?.payment_method === 'Split Payment' && (
              <>
                <InvoiceBox>
                  <Typography>Split Mode</Typography>
                  <Typography className="calcvalue">
                    {viewInvObj?.cash_invoice_information?.split_payment_method_one}
                  </Typography>
                </InvoiceBox>
                <InvoiceBox>
                  <Typography>Split Mode Amount</Typography>
                  <Typography className="calcvalue">
                    {viewInvObj?.cash_invoice_information?.split_payment_method_one_amount}
                  </Typography>
                </InvoiceBox>
                <InvoiceBox>
                  <Typography>Split Mode</Typography>
                  <Typography className="calcvalue">
                    {viewInvObj?.cash_invoice_information?.split_payment_method_two}
                  </Typography>
                </InvoiceBox>
                <InvoiceBox>
                  <Typography>Split Mode Amount</Typography>
                  <Typography className="calcvalue">
                    {viewInvObj?.cash_invoice_information?.split_payment_method_two_amount}
                  </Typography>
                </InvoiceBox>
              </>
            )}
            <InvoiceBox>
              <Typography>Payment Reference</Typography>
              <Typography className="calcvalue">
                {viewInvObj?.cash_invoice_information?.payment_transaction_id || '-'}
              </Typography>
            </InvoiceBox>
          </Grid>

          <Grid item xs={12}>
            <Accordion>
              <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
                <Typography>Comments & Logs</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <InvoiceActivityLogs />
              </AccordionDetails>
            </Accordion>
          </Grid>
        </Grid>
      </Box>

      {/* create new dropdown */}
      <DropDown ddWidth="8rem" control={show} setcontrol={setShow}>
        <MenuItem
          disabled={!billing_draft_payment?.add}
          // onClick={() => handleCreateAppointment()}
        >
          Receipt
        </MenuItem>
      </DropDown>
    </>
  );
};

export default InvoiceView;

const headerList = [
  'Sr#',
  'Code',
  'Desc.',
  'Qty',
  'Price',
  'Gross',
  'Disc.(%)',
  'Disc.(amt.)',
  'Vat(%)',
  'Vat(amt.)',
  'Net(amt.)',
];

// const handleEdit = () => {
//   var move =
//     viewInvObj?.invoice_type === 'Cash'
//       ? `/invoice/update-cash-invoice/${viewInvObj?.id}`
//       : viewInvObj?.invoice_type === 'Insurance'
//       ? `/invoice/update-insurance-invoice/${viewInvObj?.id}`
//       : viewInvObj?.invoice_type === 'Credit'
//       ? `/invoice/update-credit-invoice/${viewInvObj?.id}`
//       : viewInvObj?.invoice_type === 'Cash Insurance'
//       ? `/invoice/update-insurance-invoice/${viewInvObj?.id}`
//       : viewInvObj?.invoice_type === 'Cash Credit'
//       ? `/invoice/update-credit-invoice/${viewInvObj?.id}`
//       : `/invoice/update-insurance-invoice/${viewInvObj?.id}`;
//   navigate(move);
// };
