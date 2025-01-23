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
import { downloadFileBaseUrl } from 'src/config/baseUrl';

const ZatcaStyledBox = styled(Box)(({ zStatus }) => ({
  marginBottom: '1rem',
  '.zStatus': {
    span: {
      color: zStatus === 'Warning' ? '#b76e00' : '#b71d18',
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

  const ZErrorText = ({ item }) => {

    const handleDXLSX = async (item) => {
      const xmlFileUrl = `${downloadFileBaseUrl}${item?.xml}`; // Replace with your XML file URL
      try {
        // Step 1: Fetch the XML file
        const response = await fetch(xmlFileUrl);

        if (!response.ok) {
          throw new Error('Failed to fetch XML');
        }

        // Step 2: Convert the response to text (XML content)
        const xmlContent = await response.text();

        // Step 3: Create a Blob from the XML content
        const blob = new Blob([xmlContent], { type: 'application/xml' });

        // Step 4: Create an anchor element and trigger the download
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = 'invoice.xml'; // Customize the file name if needed
        link.click(); // Trigger the download
      } catch (error) {
        console.error('Error downloading XML:', error);
      }
    };

    return (
      <>
        <ZatcaStyledBox zStatus={item?.responsestatus}>
          <Typography className="zStatus">
            Status: <Typography component="span">{item?.zatca_status || ''}</Typography>
          </Typography>
        </ZatcaStyledBox>

        <StyledTimeLine>
          {item?.responsemsg?.map((i) => {
            var logString = `${i?.status || ''}: ${i?.code || ''}, ${i?.category || ''}.`;

            return (
              <>
                <TimelineItem key={i?.code}>
                  <TimelineSeparator>
                    <TimelineDot variant="outlined" color="primary" />
                    <TimelineConnector />
                  </TimelineSeparator>

                  <TimelineContent>
                    {logString}
                    {item?.responsestatus === 'Warning' && (
                      <ZatcaXMLStyled>
                        <AttachFileIcon />
                        <p>{item?.xml}</p>
                        <IconButton
                          className="dIcon"
                          onClick={() => handleDXLSX(item)}
                          size="small"
                        >
                          <FileDownloadIcon />
                        </IconButton>
                      </ZatcaXMLStyled>
                    )}
                    {i?.message && (
                      <StyledZatcaComment direction="row" spacing={1}>
                        {i?.message || ''}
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

    const handleDXLSX = async (item) => {
      const xmlFileUrl = `${downloadFileBaseUrl}${item?.xml}`; // Replace with your XML file URL
      try {
        // Step 1: Fetch the XML file
        const response = await fetch(xmlFileUrl);

        if (!response.ok) {
          throw new Error('Failed to fetch XML');
        }

        // Step 2: Convert the response to text (XML content)
        const xmlContent = await response.text();

        // Step 3: Create a Blob from the XML content
        const blob = new Blob([xmlContent], { type: 'application/xml' });

        // Step 4: Create an anchor element and trigger the download
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = 'invoice.xml'; // Customize the file name if needed
        link.click(); // Trigger the download
      } catch (error) {
        console.error('Error downloading XML:', error);
      }
    };

    var color = '';
    var bgColor = '';
    if (item?.responsestatus === 'Success') {
      color = 'rgb(17, 141, 87)';
      bgColor = 'rgba(34, 197, 94, 0.16)';
    } else if (item?.responsestatus === 'Not Reported') {
      color = 'rgb(183 0 0)';
      bgColor = 'rgb(255 101 0 / 16%)';
    } else if (item?.responsestatus === 'Warning') {
      color = 'rgb(183, 110, 0)';
      bgColor = 'rgba(255, 171, 0, 0.16)';
    } else if (item?.responsestatus === 'Error') {
      color = 'rgb(183, 29, 24)';
      bgColor = 'rgba(255, 86, 48, 0.16)'; //red
    } else {
      color = 'rgb(99, 115, 129)';
      bgColor = 'rgba(145, 158, 171, 0.16)'; //gray
    }
    return (
      <>
        <ZatcaStyledBox color={color}>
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
              if (item?.responsestatus === 'Warning' || item?.responsestatus === 'Error') {
                return <ZErrorText item={item} />;
              } else if (item?.responsestatus === 'Success') {
                return <ZSuccessText item={item} />;
              }
            })}
        </Grid>
      </Grid>
    </>
  );
};

export default InvZatcaInfo;

// item?.responsestatus === 'Not Reported'
