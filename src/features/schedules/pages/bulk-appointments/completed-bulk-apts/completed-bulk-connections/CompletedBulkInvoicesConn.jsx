import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Box, Grid, List, ListItem, ListItemText, Typography } from '@mui/material';
import { connectionListStyle, HtmlTooltip, UlDot } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import moment from 'moment';
import {
  handleCashInvoiceStatus,
  handleCIAdvance,
} from 'src/features/billing-new/invoices/cash-invoice/config/CashInvoiceSlice';
import { useDispatch } from 'react-redux';

const CompletedBulkInvoicesConn = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { singleCompletedBulk } = useSelector((state) => state.BulkAppointmentSlice);

  //   console.log({ soInvConnections });

  const InvText = ({ item }) => {
    var str = `, ${item?.create_date ? moment(item?.create_date).format('lll') : ''}`;

    const handleInvMove = () => {
      dispatch(handleCIAdvance());
      dispatch(handleCashInvoiceStatus(false));
      if (item?.invoice_status !== 'Draft') {
        console.log('ASFD');
        var invType = item?.patient_type;
        navigate(`/billing/invoices/view-invoice/${item?.brach_invoice_id}`, {
          state: {
            isView: true,
            section: item?.performa_number ? 'Proforma' : 'Insurance',
            billType:
              invType === 'Cash'
                ? 'Cash'
                : invType === 'Cash Insurance' || invType === 'Insurance'
                  ? 'Insurance'
                  : invType === 'Cash Credit' || invType === 'Credit'
                    ? 'Credit'
                    : 'Cash',
          },
        });
      } else {
        navigate(`/billing/invoices/update-invoice/${item?.brach_invoice_id}`);
      }
    };

    return (
      <>
        <Box sx={connectionListStyle}>
          <HtmlTooltip
            title={
              <Typography variant="caption" color="inherit">
                {t('Move to invoice')}
              </Typography>
            }
          >
            <Box className="styledLink" onClick={() => handleInvMove()}>
              {item?.performa_number
                ? `PRO - ${item?.performa_number}${str}`
                : item?.invoice_number
                  ? `INV - ${item?.invoice_number}${str}`
                  : `DRAFT - ${item?.draft_number}${str}` || '-'}
            </Box>
          </HtmlTooltip>
        </Box>
      </>
    );
  };

  return (
    <>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <List dense="dense">
            {singleCompletedBulk?.invoice?.length > 0 &&
              singleCompletedBulk?.invoice?.map((item) => {
                return (
                  <ListItem>
                    <UlDot />
                    <ListItemText primary={<InvText item={item} />} />
                  </ListItem>
                );
              })}
          </List>
        </Grid>
      </Grid>
    </>
  );
};

export default CompletedBulkInvoicesConn;
