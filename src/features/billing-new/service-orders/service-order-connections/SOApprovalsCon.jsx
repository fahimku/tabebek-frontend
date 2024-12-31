import React from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Box, Grid, List, ListItem, ListItemText, Typography } from '@mui/material';
import { connectionListStyle, HtmlTooltip, UlDot } from 'src/services/shared/sharedStyle';
import moment from 'moment';
import { t } from 'i18next';
import { handleCompletedFilters } from 'src/features/approvals/config/ApprovalSlice';

const SOApprovalsCon = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const navigate = useNavigate();
  const { soApprovalsConnections } = useSelector((state) => state.ServiceOrderSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const buId = logedinBusinessunitList?.length > 0 && logedinBusinessunitList[0]?.id;

  // console.log({ soApprovalsConnections });

  const AprText = ({ item }) => {
    var aprlString = `Aprl - ${item?.approval_number}`;
    var aDate = item?.approval_date ? `, Approval Date: ${moment(item?.approval_date).format('DD-MM-YYYY')}` : '';
    var cDate = item?.create_date ? `Created Date: ${moment(item?.create_date).format('DD-MM-YYYY')}` : '';
    var aStatus = item?.approval_status ? `Status: ${item?.approval_status}` : '';

    const handleAprlMove = () => {
      dispatch(
        handleCompletedFilters({
          check: 'changeValue',
          name: 'approval_number',
          value: item?.approval_number,
        })
      );
      navigate('/approvals?tab=4');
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
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <List dense="dense">
            {soApprovalsConnections?.length > 0 &&
              soApprovalsConnections?.map((item) => {
                return (
                  <ListItem>
                    <UlDot />
                    <ListItemText primary={<AprText item={item} />} />
                  </ListItem>
                );
              })}
          </List>
        </Grid>
      </Grid>
    </>
  );
};

export default SOApprovalsCon;
