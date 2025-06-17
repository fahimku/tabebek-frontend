import * as React from 'react';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';
import { getDateFormate } from 'src/constants/helper';
import { StyledActivityComment, StyledTimeLine } from 'src/services/shared/sharedStyle';

const PurchaseReceiptLogsComponents = ({ logsData }) => {
    return (
        <StyledTimeLine>
            {logsData?.map((item) => {
                const activityLogJson = JSON.parse(item?.activity_log || null);
                var userName = `${item?.user_information?.name}: `;
                var msg = item?.message ? `${item?.message}, ` : '';
                var isComment = item?.comment ? `${item?.comment} ` : '';
                var logDate = `${item?.process_date ? getDateFormate(new Date(item?.process_date)) : ''}, `;
                var logTime = `${item?.process_date ? new Date(item?.process_date).toLocaleTimeString() : ''}.`;
                var logString = `${userName} ${msg} ${logDate} ${logTime}`;

                return (
                    <>
                        {typeof activityLogJson === 'object' &&
                            activityLogJson?.length > 0 &&
                            activityLogJson?.map((activityItem) => {
                                var activityString = `${userName} ${activityItem?.newLog || ''} ${logDate} ${logTime}`;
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
                            })}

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

export default PurchaseReceiptLogsComponents;
