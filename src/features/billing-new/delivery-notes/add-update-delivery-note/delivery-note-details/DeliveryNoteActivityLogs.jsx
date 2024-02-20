import React from 'react';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { AccordionDetails, AccordionSummary } from '@mui/material';
import MuiTextField from 'src/components/form/MuiTextField';
import { AccordionStyle, HeadTitle } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import { useDispatch } from 'react-redux';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';
import { useSelector } from 'react-redux';
import { getDateFormate } from 'src/constants/helper';
import { StyledActivityComment, StyledTimeLine } from 'src/services/shared/sharedStyle';
import { handleDeliveryNoteStatus } from '../../config/DeliveryNoteSlice';

const CashInvActivityLogs = () => {
  const { singleSOForDelivery } = useSelector((state) => state.DeliveryNoteSlice);
  return (
    <StyledTimeLine>
      {singleSOForDelivery?.delivery_note_log?.map((item) => {
        const activityLogJson = JSON.parse(item?.activity_log || null);
        var userName = `${item?.user_information?.name}: `;
        var msg = item?.message ? `${item?.message}, ` : '';
        var isComment = item?.comment ? `${item?.comment} ` : '';
        var logDate = `${item?.process_date ? getDateFormate(new Date(item?.process_date)) : ''}, `;
        var logTime = `${item?.process_date ? new Date(item?.process_date).toLocaleTimeString() : ''}.`;
        var logString = `${userName} ${msg} ${logDate} ${logTime}`;

        return (
          <>
            {/* {activityLogJson
              ? activityLogJson?.map((activityItem) => {
                  var activityString = `${userName} ${activityItem || ''}.`;
                  return (
                    activityItem && (
                      <>
                        <TimelineItem key={item?.id}>
                          <TimelineSeparator>
                            <TimelineDot variant="outlined" color="primary" />
                            <TimelineConnector />
                          </TimelineSeparator>
                          <TimelineContent>{activityString}</TimelineContent>
                        </TimelineItem>
                      </>
                    )
                  );
                })
              : ''} */}

            <TimelineItem key={item?.id}>
              <TimelineSeparator>
                <TimelineDot variant="outlined" color="primary" />
                <TimelineConnector />
              </TimelineSeparator>

              <TimelineContent>
                {logString}
                {isComment && (
                  <StyledActivityComment direction="row" spacing={1}>
                    {isComment || ''}
                  </StyledActivityComment>
                )}
              </TimelineContent>
            </TimelineItem>
          </>
        );
      })}
    </StyledTimeLine>
  );
};

const DeliveryNoteActivityLogs = ({ control, viewOnly }) => {
  const dispatch = useDispatch();
  return (
    <>
      <AccordionStyle>
        <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
          <HeadTitle>Comments & Activity Logs</HeadTitle>
        </AccordionSummary>
        <AccordionDetails>
          <MuiTextField
            name="comment"
            label={t('Comment')}
            rows={3}
            multiline={true}
            disabled={viewOnly}
            changehandler={() => {
              dispatch(handleDeliveryNoteStatus(true));
            }}
            control={control}
            rules={{
              required: false,
            }}
          />
          <CashInvActivityLogs />
        </AccordionDetails>
      </AccordionStyle>
    </>
  );
};

export default DeliveryNoteActivityLogs;
