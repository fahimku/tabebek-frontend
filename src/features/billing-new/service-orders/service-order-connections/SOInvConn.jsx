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

  const InvText = ({ item , index }) => {
    var invStr =
      `PRO - ${item?.performa_number || index + 1}, INV - ${item?.invoice_number}` || `DRFT - ${item?.draft_number}` || '';
    const handleInvMove = () => {
      navigate(`/billing/invoices/view-invoice/${item?.brach_invoice_id}`, {
        state: {
          isView: true,
          section: item?.performa_number ? 'Proforma' : 'Insurance',
        },
      });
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
              soInvConnections?.map((item,index) => {
                return (
                  <ListItem>
                    <UlDot />
                    <ListItemText primary={<InvText item={item} index={index} />} />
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
