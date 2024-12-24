import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Box, Grid, List, ListItem, ListItemText, Typography } from '@mui/material';
import { connectionListStyle, HtmlTooltip, UlDot } from 'src/services/shared/sharedStyle';
import moment from 'moment';
import { t } from 'i18next';

const CompletedBulkApprovalConn = () => {
  const navigate = useNavigate();
  const { singleCompletedBulk } = useSelector((state) => state.BulkAppointmentSlice);

  const AprText = () => {
    var item = singleCompletedBulk?.approval;
    var aprlString = `Aprl - ${item?.approval_number}`;
    var aDate = item?.approval_date ? `, Approval Date: ${moment(item?.approval_date).format('DD-MM-YYYY')}` : '';
    var cDate = item?.create_date ? `Created Date: ${moment(item?.create_date).format('DD-MM-YYYY')}` : '';
    var aStatus = item?.approval_status ? `Status: ${item?.approval_status}` : '';

    const handleAprlMove = () => {
      navigate(`/approvals`);
    };

    return (
      <>
        <Box sx={connectionListStyle}>
          <HtmlTooltip
            title={
              <Typography variant="caption" color="inherit">
                {t('Move to Approvals')}
              </Typography>
            }
          >
            <Box className="styledLink" onClick={() => handleAprlMove()}>
              {aprlString}
            </Box>
          </HtmlTooltip>
          <Typography>{`${aDate}, ${cDate}, ${aStatus} .`}</Typography>
        </Box>
      </>
    );
  };

  return (
    <>
      {singleCompletedBulk?.approval && (
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <List dense="dense">
              <ListItem>
                <UlDot />
                <ListItemText primary={<AprText item={singleCompletedBulk?.approval} />} />
              </ListItem>
            </List>
          </Grid>
        </Grid>
      )}
    </>
  );
};

export default CompletedBulkApprovalConn;
