import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';
import { StyledTimeLine } from 'src/services/shared/sharedStyle';
import {
    Box,
} from '@mui/material';
import { fSplitString } from 'src/utils/formatString';
import moment from 'moment';

const ApptReferralsLogs = ({logsData}) => {

    return (

            <Box sx={apptLogStyle}>
                <StyledTimeLine>
                {logsData?.map((item) => {
                        var userName = `${item?.created_information?.name || ''}: ` || '';
                        var msg = item?.message ? `${item?.message}: ` : '';
                        var logDate = moment(item?.action_date).format('DD-MM-YYYY') + " " + "," + " ";
                        var logTime = `${moment(item?.action_date).format('h:mm A')}.`;
                        var logString = ``;

                        
                        if (item?.description === 'created') {
                            logString = `${userName} create the Appointment at ${logDate} ${logTime}  `;
                        }

                    if (item?.description === 'deleted' && item?.properties) {
                        var newString = `Deleted `;

                        // Iterate over the old properties
                        Object.entries(item?.properties?.old).forEach(([key, value]) => {
                            newString += `${fSplitString(key, '_')}: ${value || '""'}, `;
                        });

                        // Remove the trailing comma and space
                        newString = newString.replace(/, $/, '');

                        // Construct the final log string
                        const userName = item?.created_information?.name || "Unknown User";
                        const logDate = new Date(item?.action_date).toLocaleDateString();
                        const logTime = new Date(item?.action_date).toLocaleTimeString();

                         logString = `${userName} ${newString} on ${logDate} at ${logTime}`;

                        
                    }

                    if (item?.description === 'updated' && item?.properties) {
                            var newString = ` Changed from `;

                            Object.entries(item?.properties?.old).forEach(([key1, value1]) => {
                                Object.entries(item?.properties?.attributes).forEach(([key2, value2]) => {
                                    if (key1 === key2) {
                                        newString += `${fSplitString(key1, '_')}: ${value1 || '" "'} to ${fSplitString(key2, '_')} :  ${value2 || '" "  , '
                                            }   ,  `;
                                    }
                                });
                            });

                            logString = userName + " "  + " " + newString + " " + logDate + logTime;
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
            </Box>
        
    );
};

export default ApptReferralsLogs;

const apptLogStyle = {
    marginTop: '1rem',
    marginBottom: '1rem',
    // display: 'flex',
    // justifyContent: 'flex-start',
    // alignItems: 'center',
    // width: '100%',
    // marginTop: '1rem',
    // marginBottom: '1rem',
    // '.MuiSvgIcon-root': {
    //   ':hover': {
    //     fill: '#FF706F!important',
    //   },
    // },
};
