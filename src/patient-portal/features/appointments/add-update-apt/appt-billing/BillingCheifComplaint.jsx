import { Box, IconButton, Skeleton, Typography } from '@mui/material';
import { t } from 'i18next';
import React, { useState } from 'react';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import { useDispatch, useSelector } from 'react-redux';
import { PatientHistoryBox } from 'src/features/clinical/styles';
import { handleApptCheifComplaint } from '../config/AddUpdateApptSlice';
import MuiTextField from 'src/components/form/MuiTextField';
import { Wrapper } from 'src/services/shared/sharedStyle';

const BillingCheifComplaint = ({ dataloading }) => {
  const dispatch = useDispatch();
  const { cheifComplaintList } = useSelector((state) => state.AddUpdateApptSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { appointment_chief_complaints } = roleHasPermissionList;

  const [value, setValue] = useState('');
  // console.log(cheifComplaintList);

  // , padding: '12px 0 !important'

  return (
    <PatientHistoryBox>
      {!dataloading ? (
        <Box className="body" sx={{ border: 'none !important' }}>
          <MuiTextField
            name="search"
            label={t('Chief Complaints')}
            disabled={!appointment_chief_complaints?.add}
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
                      handleApptCheifComplaint({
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
              {cheifComplaintList?.map((item) => (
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
                          handleApptCheifComplaint({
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

export default BillingCheifComplaint;
