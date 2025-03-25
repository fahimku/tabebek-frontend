import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';
import { StyledTimeLine } from 'src/services/shared/sharedStyle';

import { fSplitString } from 'src/utils/formatString';
import moment from 'moment';


const ReferralLogs = ({ logs }) => {

    return (
        <StyledTimeLine>

            {logs?.map((item) => {
                var userName = `${item?.created_information?.name || ''}: ` || '';
                var msg = item?.description ? `${item?.description} ` : '';
                var logDate = moment(item?.action_date).format('DD-MM-YYYY') + " " + "," + " ";
                var logTime = `${moment(item?.action_date).format('h:mm A')}.`;
                var logString = ``;

                if (item?.description === 'created') {
                    logString = `${userName} Create Referral   , ${logDate} ${logTime}  `;
                }





                if (item?.description === 'updated' && item?.properties) {
                    var newString = ` Changed  `;

                    Object.entries(item?.properties?.old).forEach(([key1, value1]) => {
                        Object.entries(item?.properties?.attributes).forEach(([key2, value2]) => {
                            if (key1 === key2) {
                                newString += `${fSplitString(key1, '_')} from  ${value1 || '" "'} to ${fSplitString(key2, '_')} :  ${value2 || '" "  , '
                                    }   ,  `;
                            }
                        });
                    });



                    logString = userName + " " + newString + " " + logDate + logTime;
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
    )
}

export default ReferralLogs