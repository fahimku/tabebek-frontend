import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Box, Grid, List, ListItem, ListItemText, Typography } from '@mui/material';
import { connectionListStyle, HtmlTooltip, UlDot } from 'src/services/shared/sharedStyle';
import moment from 'moment';
import { t } from 'i18next';

const InvCreditNoteConn = () => {
  const navigate = useNavigate();
  const { invCreditConnections } = useSelector((state) => state.CashInvoiceSlice);

  const InvText = ({ item }) => {
    var secString = `CRDT - ${item?.invoice_number || item?.draft_number || ''}`;
    const handleSOMove = () => {
      navigate(`/billing/credit-note/view-credit-note/${item?.invoice_id}`, {
        state: {
          isView: true,
        },
      });
    };

    return (
      <>
        <Box sx={connectionListStyle}>
          <HtmlTooltip
            title={
              <Typography variant="caption" color="inherit">
                {t('Move to credit note')}
              </Typography>
            }
          >
            <Box className="styledLink" onClick={() => handleSOMove()}>
              {`${secString || ''}, Created at: ${item?.create_date ? moment(item?.create_date).format('lll') : ''} . `}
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
            {invCreditConnections?.length > 0 &&
              invCreditConnections?.map((item) => {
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

export default InvCreditNoteConn;
