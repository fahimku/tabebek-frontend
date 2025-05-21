import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';
import { AccordionStyle, HeadTitle } from 'src/services/shared/sharedStyle';
import { StyledTimeLine } from 'src/services/shared/sharedStyle';
import { AccordionDetails, AccordionSummary } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { t } from 'i18next';
import moment from 'moment';
import { fSplitString } from 'src/utils/formatString';

const ApptGenSettingLogs = ({ logsData }) => {
  return (
    <>
      <AccordionStyle>
        <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
          <HeadTitle>{t('Activity Logs')}</HeadTitle>
        </AccordionSummary>
        <AccordionDetails>
          <StyledTimeLine>
            {logsData?.map((item) => {
              var userName = `${item?.created_information?.name || ''}: ` || '';
              var logDate = moment(item?.action_date).format('DD-MM-YYYY') + ' ' + ',' + ' ';
              var logTime = `${moment(item?.action_date).format('h:mm A')}.`;
              var logString = ``;

              if (item?.description === 'created') {
                logString = `CREATED by ${userName} at ${logDate} ${logTime}  `;
              }

              if (item?.description === 'updated' && item?.properties) {
                var newString = ` `;

                Object.entries(item?.properties?.old).forEach(([key1, value1]) => {
                  Object.entries(item?.properties?.attributes).forEach(([key2, value2]) => {
                    if (key1 === key2) {
                      newString += `${fSplitString(key1, '_')} from  ${value1 || '" "'} to ${fSplitString(key2, '_')} :  ${
                        value2 || '" "  , '
                      }   ,  `;
                    }
                  });
                });

                logString = `UPDATED by ${userName} ${newString} at ${logDate} ${logTime} `;
              }

              return (
                <TimelineItem key={item?.id}>
                  <TimelineSeparator>
                    <TimelineDot variant="outlined" color="primary" />
                    <TimelineConnector />
                  </TimelineSeparator>
                  <TimelineContent>{logString}</TimelineContent>
                </TimelineItem>
              );
            })}
          </StyledTimeLine>
        </AccordionDetails>
      </AccordionStyle>
    </>
  );
};

export default ApptGenSettingLogs;
