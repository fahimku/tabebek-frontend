import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';
import { StyledTimeLine } from 'src/services/shared/sharedStyle';
import {
    Box,
    // IconButton, Typography
} from '@mui/material';
import { fSplitString } from 'src/utils/formatString';
import moment from 'moment';

const WaitingListLogs = ({ logs }) => {

    return (
        <StyledTimeLine>

            {logs?.map((item) => {
                var userName = `${item?.created_information?.name || ''}: ` || '';
                var msg = item?.event ? `${item?.event} ` : '';
                var logDate = moment(item?.action_date).format('DD-MM-YYYY') + " " + "," + " ";
                var logTime = `${moment(item?.action_date).format('h:mm A')}.`;
                var logString = ``;

                if (item?.event === 'created') {
                    logString = `${userName} ${msg} Waiting List  Appointment , ${logDate} ${logTime}  `;
                }





                if (item?.event === 'updated' && item?.properties) {
                    var newString = ` Changed from `;

                    Object.entries(item?.properties?.old).forEach(([key1, value1]) => {
                        Object.entries(item?.properties?.attributes).forEach(([key2, value2]) => {
                            if (key1 === key2) {
                                newString += `${fSplitString(key1, '_')}: ${value1 || '" "'} to ${fSplitString(key2, '_')} :  ${value2 || '" "  , '
                                    }   ,  `;
                            }
                        });
                    });



                    logString = userName + " " + msg + " " + newString + " " + logDate + logTime;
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
    );
};

export default WaitingListLogs;

