import React from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Box, Grid, IconButton, Stack, styled, Typography } from '@mui/material';
import { StyledTimeLine, UlDot } from 'src/services/shared/sharedStyle';
import moment from 'moment';
import { t } from 'i18next';
import { TimelineConnector, TimelineContent, TimelineDot, TimelineItem, TimelineSeparator } from '@mui/lab';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import FileDownloadIcon from '@mui/icons-material/FileDownload';

const ZatcaStyledBox = styled(Box)(({ color }) => ({
  marginBottom: '1rem',
  '.zStatus': {
    span: {
      color: color,
      fontWeight: 'bold',
      maginLeft: '10px',
    },
  },
}));

const ZatcaXMLStyled = styled(Box)(({}) => ({
  position: 'relative',
  display: 'flex',
  justifyContent: 'flex-start',
  alignItems: 'center',
  marginLeft: '1rem',
  marginTop: '5px',
  marginBottom: '5px',
  width: '50%',
  color: '#000000',
  backgroundColor: 'rgb(176 176 176 / 16%)',
  borderRadius: '5px',
  padding: '5px',
  '.dIcon': {
    position: 'absolute',
    right: '0',
    top: '0',
  },
}));

const StyledZatcaComment = styled(Stack)(({}) => ({
  marginLeft: '1rem',
  marginTop: '5px',
  marginBottom: '5px',
  width: '50%',
  color: '#000000',
  border: '1px solid #cccccc',
  borderRadius: '5px',
  padding: '5px',
}));

const InvZatcaInfo = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const navigate = useNavigate();
  const { invZatcaArr } = useSelector((state) => state.CashInvoiceSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const buId = logedinBusinessunitList?.length > 0 && logedinBusinessunitList[0]?.id;

  console.log({ invZatcaArr });

  const ZErrorText = ({ item }) => {
    return (
      <>
        <ZatcaStyledBox color="red">
          <Typography className="zStatus">
            Status: <Typography component="span">{item?.zatca_status || ''}</Typography>
          </Typography>
        </ZatcaStyledBox>

        <StyledTimeLine>
          {item?.responsemsg?.map((item) => {
            var logString = `${item?.status || ''}: ${item?.code || ''}, ${item?.category || ''}.`;

            return (
              <>
                <TimelineItem key={item?.id}>
                  <TimelineSeparator>
                    <TimelineDot variant="outlined" color="primary" />
                    <TimelineConnector />
                  </TimelineSeparator>

                  <TimelineContent>
                    {logString}
                    {item?.message && (
                      <StyledZatcaComment direction="row" spacing={1}>
                        {item?.message || ''}
                      </StyledZatcaComment>
                    )}
                  </TimelineContent>
                </TimelineItem>
              </>
            );
          })}
        </StyledTimeLine>
      </>
    );
  };

  const ZSuccessText = ({ item }) => {
    const resObj = JSON.parse(item?.response || null);
    var logString = `Invoice is submitted to ZATCA at ${moment(item?.signing_time).format('lll') || ''}.`;
    console.log({ resObj });

    const handleDXLSX = (item) => {
      const link = document.createElement('a');
      link.href = `${item?.public_path}/${item?.xml}`;
      link.download = item?.xml;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    };
    return (
      <>
        <ZatcaStyledBox color="green">
          <Typography className="zStatus">
            Status: <Typography component="span">{item?.zatca_status || ''}</Typography>
          </Typography>
        </ZatcaStyledBox>

        <StyledTimeLine>
          <TimelineItem key={item?.id}>
            <TimelineSeparator>
              <TimelineDot variant="outlined" color="primary" />
              <TimelineConnector />
            </TimelineSeparator>

            <TimelineContent>
              {logString}
              <ZatcaXMLStyled>
                <AttachFileIcon />
                <p>{item?.xml}</p>
                <IconButton className="dIcon" onClick={() => handleDXLSX(item)} size="small">
                  <FileDownloadIcon />
                </IconButton>
              </ZatcaXMLStyled>
              {resObj?.validationResults?.infoMessages?.length > 0 &&
                resObj?.validationResults?.infoMessages?.map((msgValue) => {
                  return (
                    <>
                      <StyledZatcaComment direction="row" spacing={1}>
                        {msgValue?.message || ''} <br />
                        {`Code: ${msgValue?.code || ''}, Category: ${msgValue?.category || ''}`}
                      </StyledZatcaComment>
                    </>
                  );
                })}
            </TimelineContent>
          </TimelineItem>
        </StyledTimeLine>
      </>
    );
  };

  return (
    <>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          {invZatcaArr?.length > 0 &&
            invZatcaArr?.map((item) => {
              if (item?.zatca_status === 'Error - NOT_REPORTED') {
                return <ZErrorText item={item} />;
              } else if (item?.zatca_status === 'Success - REPORTED' || item?.zatca_status === 'Warning - REPORTED') {
                return <ZSuccessText item={item} />;
              }
            })}
        </Grid>
      </Grid>
    </>
  );
};

export default InvZatcaInfo;
