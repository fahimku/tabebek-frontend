import React from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Box, Grid, List, ListItem, ListItemText, Typography } from '@mui/material';
import { connectionListStyle, HtmlTooltip, UlDot } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';

const SOInvConn = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const navigate = useNavigate();
  const { soInvConnections } = useSelector((state) => state.ServiceOrderSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const buId = logedinBusinessunitList?.length > 0 && logedinBusinessunitList[0]?.id;

  //   console.log({ soInvConnections });

  const InvText = ({ item }) => {
    var invStr = "";
    if (item?.invoice_status === "Approved" || item?.invoice_status === "Cancelled") {
      if (item?.invoice_number && item?.performa_number) {
        invStr = `PRO - ${item?.performa_number} - INV - ${item?.invoice_number} , Status :  ${item?.invoice_status}`;
      } else if (item?.invoice_number && !item?.performa_number) {
        invStr = `INV - ${item?.invoice_number} , Status :  ${item?.invoice_status}`;
      } else if (item?.performa_number && !item?.invoice_number) {
        invStr = `PRO - ${item?.performa_number} , Status :  ${item?.invoice_status}`;
      }
    } else {
      invStr = `DRAFT - ${item?.draft_number}`;
    }
    const handleInvMove = () => {
      if (item?.invoice_status === "Draft") {
        navigate(`/billing/invoices/update-invoice/${item?.brach_invoice_id}`);
      } else {
        navigate(`/billing/invoices/view-invoice/${item?.brach_invoice_id}`, {
          state: {
            isView: true,
            section: item?.performa_number ? 'Proforma' : 'Insurance',
          },
        });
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
              {invStr}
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
            {soInvConnections?.length > 0 &&
              soInvConnections?.map((item, index) => {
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

export default SOInvConn;
