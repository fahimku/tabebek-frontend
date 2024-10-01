import React, { useEffect, useRef, useState } from 'react';
import { Box, Grid, IconButton, MenuItem } from '@mui/material';
import FlipCameraAndroidIcon from '@mui/icons-material/FlipCameraAndroid';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import {
  AddUser,
  GetActivityLogs,
  GetAllowedPayableAccount,
  GetConsultationCharge,
  GetSingleUser,
  GetUserRoles,
  UpdateUser,
  UserImage,
  UserSignatureImage,
  UserStampImage,
} from '../config/UsersApi';
import { UserCloneStatus, handleUserInfoActivityLogs, storeUserInfoOld } from '../config/UsersSlice';
import MuiCheckBox from '../../../../components/form/MuiCheckBox';
import MuiTextField from '../../../../components/form/MuiTextField';
import MuiAutoComplete from '../../../../components/form/MuiAutoComplete';
import UploadLogo from '../../../../components/ui/UploadLogo';
import MuiSelect from '../../../../components/form/MuiSelect';
import { useForm } from 'react-hook-form';
import { t } from 'i18next';
import MuiSubmitBtn from '../../../../components/form/MuiSubmitBtn';
import { HeadTitle, StyledTimeLine, TitleWrapper } from '../../../../services/shared/sharedStyle';
import { LogoDiv } from '../../styles';
import { toast } from 'react-toastify';
// import { logoDiv } from '../../../comapny-profile/profile.style';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import ReactCountryFlag from 'react-country-flag';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';
import { getDateFormate } from 'src/constants/helper';

const ActivityLogs = ({ newtStep }) => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const [logs, setLogs] = useState([]);
  const { singleUserData } = useSelector((state) => state.UsersSlice);
  const { userData } = useSelector((state) => state.AuthSlice);

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    dispatch(GetActivityLogs(id))
      .unwrap()
      .then(({ data }) => {
        console.log('data::::', data);
        setLogs(data.data);
      });
  }, []);

  //   var fDate = `${
  //     singlePatientView?.patient_created?.created_at
  //       ? getDateFormate(new Date(singlePatientView?.patient_created?.created_at))
  //       : ''
  //   }, `;
  //   var fTime = `${
  //     singlePatientView?.patient_created?.created_at
  //       ? new Date(singlePatientView?.patient_created?.created_at).toLocaleTimeString()
  //       : ''
  //   }.`;

  return (
    <>
      <Box>
        <StyledTimeLine>
          {logs.length > 0 &&
            logs?.map((item) => {
              // console.log(item?.activity_logs);
              const activityLogJson = JSON.parse(item?.activity_log || null);
              var logDate = `${item?.process_date ? getDateFormate(new Date(item?.process_date)) : ''}, `;
              var logTime = `${item?.process_date ? new Date(item?.process_date).toLocaleTimeString() : ''}.`;

              return (
                <>
                  {/* <TimelineItem>
                    <TimelineSeparator>
                      <TimelineDot variant="outlined" color="primary" />
                      <TimelineConnector />
                    </TimelineSeparator>
                    <TimelineContent>{`Created By: ${item?.user_information?.name}`}</TimelineContent>
                  </TimelineItem> */}
                  <TimelineItem key={item?.id}>
                    <TimelineSeparator>
                      <TimelineDot variant="outlined" color="primary" />
                      <TimelineConnector />
                    </TimelineSeparator>
                    <Box>
                      {activityLogJson?.length > 0 ? (
                        activityLogJson?.map((ai) => {
                          var userName = item?.user_information?.name || "' '";
                          var type = ai?.id || "' '";
                          var prevValue = ai?.prevValue || "' '";
                          var msg = ai?.newLog || "' '";
                          return (
                            ai && (
                              <TimelineContent>
                                <b>{userName} </b>
                                changed value of <b> {type} </b>
                                from
                                <b> {prevValue} </b>
                                to
                                <b> {msg} </b>
                                at
                                <b> {logDate} </b>
                                <b> {logTime} </b>
                              </TimelineContent>
                            )
                          );
                        })
                      ) : (
                        <TimelineContent>
                          <b>{item?.message} </b>
                          by <b>{item?.user_information?.name} </b>
                          at
                          <b> {logDate} </b>
                          <b> {logTime} </b>
                        </TimelineContent>
                      )}
                    </Box>
                  </TimelineItem>
                </>
              );
            })}
        </StyledTimeLine>
      </Box>
    </>
  );
};

export default ActivityLogs;

{
  /* <Grid item xs={12}>
<TitleWrapper>
  <HeadTitle>
    <GoBack to="/users" />
    {t('profile')}
  </HeadTitle>
</TitleWrapper>
</Grid> */
}
