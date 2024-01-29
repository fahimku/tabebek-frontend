import { AccordionDetails, AccordionSummary } from '@mui/material';
import React from 'react';
import MuiTextField from 'src/components/form/MuiTextField';
import { AccordionStyle, HeadTitle, StyledActivityComment, StyledTimeLine } from 'src/services/shared/sharedStyle';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { t } from 'i18next';
import { TimelineConnector, TimelineContent, TimelineDot, TimelineItem, TimelineSeparator } from '@mui/lab';
import { useDispatch } from 'react-redux';
import { handleSOPaymentStatus } from '../config/BillsPaymentSlice';
import { useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { getDateFormate } from 'src/constants/helper';

const SOLogs = () => {
  const { singleSOPaymentObj, draftRefundSinglePayment } = useSelector((state) => state?.BillsPaymentSlice);

  const newObj = singleSOPaymentObj || draftRefundSinglePayment;
  return (
    <StyledTimeLine>
      {newObj?.receipt_log?.map((item) => {
        const activityLogJson = JSON.parse(item?.activity_log || null);
        var userName = `${item?.user_information?.name}: `;
        var msg = item?.message ? `${item?.message}, ` : '';
        var isComment = item?.comment ? `${item?.comment} ` : '';
        var logDate = `${item?.process_date ? getDateFormate(new Date(item?.process_date)) : ''}, `;
        var logTime = `${item?.process_date ? new Date(item?.process_date).toLocaleTimeString() : ''}.`;
        var logString = `${userName} ${msg} ${logDate} ${logTime}`;

        return (
          <>
            {activityLogJson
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
              : ''}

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

const SOPaymentActivityLogs = ({ control }) => {
  const dispatch = useDispatch();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  return (
    <>
      <AccordionStyle>
        <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
          <HeadTitle>{t('Comments & Logs')}</HeadTitle>
        </AccordionSummary>
        <AccordionDetails>
          {!viewOnly && (
            <MuiTextField
              name="comment"
              label={t('Comment')}
              disabled={viewOnly}
              rows={3}
              multiline={true}
              // inputValue={invoiceComment}
              changehandler={(newValue) => {
                dispatch(handleSOPaymentStatus(true));
              }}
              control={control}
              rules={{
                required: false,
              }}
            />
          )}
          <SOLogs />
        </AccordionDetails>
      </AccordionStyle>
    </>
  );
};

export default SOPaymentActivityLogs;
