import { Box, IconButton, Skeleton, Typography } from '@mui/material';
import { t } from 'i18next';
import React, { useState } from 'react';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
// import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import { PatientHistoryBox } from '../../../../../../clinical/styles';
import MuiTextField from '../../../../../../../components/form/MuiTextField';
import { Wrapper } from '../../../../../../../services/shared/sharedStyle';
import { useDispatch, useSelector } from 'react-redux';
import { handleCheifComplaint } from '../../../config/AppointmentSlice';

const BillingCheifComplaints = ({ dataloading }) => {
  const dispatch = useDispatch();
  const { cheifComplaintList } = useSelector((state) => state.AppointmentSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { appointment_chief_complaints } = roleHasPermissionList;

  const [value, setValue] = useState('');
  // console.log(cheifComplaintList);

  return (
    <PatientHistoryBox>
      {!dataloading ? (
        <Box className="body" sx={{ border: 'none !important', padding: '12px 0 !important' }}>
          <MuiTextField
            name="search"
            label={t('Chief Complaints')}
            disabled={!appointment_chief_complaints?.add || true}
            inputValue={value}
            changehandler={(newValue) => {
              setValue(newValue);
            }}
            required={false}
          >
            {value !== '' ? (
              <IconButton
                aria-label="icon"
                onClick={() => {
                  if (value?.trim().length !== 0) {
                    dispatch(
                      handleCheifComplaint({
                        check: 'add',
                        item: value,
                      })
                    );
                    setValue('');
                  }
                }}
                edge="end"
              >
                <AddIcon />
              </IconButton>
            ) : (
              ''
            )}
          </MuiTextField>
          {appointment_chief_complaints?.view && (
            <Box className="ListWrapper" sx={{ height: '3.7rem !important', overflow: 'scroll' }}>
              {cheifComplaintList.map((item) => (
                <Box
                  className="addNew"
                  sx={{
                    marginTop: '5px',
                  }}
                >
                  <Typography>{item?.chief_complaint}</Typography>
                  <Wrapper>
                    {/* <RemoveRedEyeIcon className="addIcons" /> */}
                    <DeleteIcon
                      className="addIcons"
                      onClick={() =>
                        dispatch(
                          handleCheifComplaint({
                            check: 'remove',
                            item: item,
                          })
                        )
                      }
                    />
                  </Wrapper>
                </Box>
              ))}
            </Box>
          )}
        </Box>
      ) : (
        <>
          <Skeleton variant="text" sx={{ fontSize: '2.8rem' }} />
          <Skeleton variant="rectangular" height={70} />
        </>
      )}
    </PatientHistoryBox>
  );
};

export default BillingCheifComplaints;
