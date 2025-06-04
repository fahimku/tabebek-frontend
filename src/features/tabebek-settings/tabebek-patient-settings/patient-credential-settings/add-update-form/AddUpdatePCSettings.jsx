import { useEffect, useState } from 'react';
import { Box, Grid, IconButton, Typography } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import { useDispatch, useSelector } from 'react-redux';
import PCSelectedUsersTable from './PCSelectedUsersTable';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { handlePCUsersTable } from '../../config/TabebekPatientSettingSlice';
import CredentialPatientDropdown from './CredentialPatientDropdown';
import { backIconStyle, HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import i18next from 'i18next';
import { ArrowBack, ArrowForward } from '@mui/icons-material';
import { CreateGlobalPatientCredential, DeleteMainPatient, GetBUUsers } from '../../config/TabebekPatientSettingsApi';
import { toast } from 'react-toastify';

const AddUpdatePCSettings = ({ setShow }) => {
  const dispatch = useDispatch();
  const { patientCredentialsList, singlePC } = useSelector((state) => state.TabebekPatientSettingSlice);
  const { buUsersList } = useSelector((state) => state.TabebekPatientSettingSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const buID = logedinBusinessunitList.length > 0 && logedinBusinessunitList[0]?.id;

  useEffect(() => {
    if (singlePC?.id) {
      const pObj = {
        id: singlePC?.patient_id,
        patient_mrn: singlePC?.patient_mrn,
        first_name: singlePC?.first_name,
        middle_name: singlePC?.middle_name,
        family_name: singlePC?.family_name,
        id_type: singlePC?.id_type,
        iqama_id_no: singlePC?.iqama_id_no,
        gender: singlePC?.gender,
        full_name: singlePC?.full_name,
        phone: singlePC?.phone,
      };

      dispatch(GetBUUsers(buID))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            const uArr = [];

            singlePC?.users?.forEach((uItem) => {
              const findUser = data?.data?.find((user) => user?.id === uItem?.user_id);
              if (findUser) {
                uArr.push({
                  id: uItem?.id,
                  user_id: findUser,
                  user_password: uItem?.password || '',
                  user_expiry_date: uItem?.expiry_date || null,
                });
              }
            });

            dispatch(
              handlePCUsersTable({
                check: 'LIST',
                newList: [
                  {
                    id: singlePC?.id,
                    patientObj: pObj,
                    selectedUserList: uArr,
                  },
                ],
              })
            );
          }
        });
    } else {
      if (buUsersList?.length === 0 && buID) {
        dispatch(GetBUUsers(buID));
      }
    }
  }, [singlePC]);

  const handleAddRow = () => {
    dispatch(
      handlePCUsersTable({
        check: 'ADD_ITEM',
      })
    );
  };

  const handleDeleteRow = (row, index) => {
    if (row?.id) {
      dispatch(DeleteMainPatient(row?.id))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(
              handlePCUsersTable({
                check: 'DELETE_ITEM',
                index,
              })
            );
            setShow(false);
          }
        });
    } else {
      dispatch(
        handlePCUsersTable({
          check: 'DELETE_ITEM',
          index,
        })
      );
    }
  };

  const handleAddBtn = (row, index) => {
    dispatch(
      handlePCUsersTable({
        check: 'ADD_USER_ROW',
        index,
      })
    );
  };

  const handleAddUpdatePCSettings = () => {
    const errors = [];
    const pArr = [];

    patientCredentialsList?.forEach((item, itemIndex) => {
      if (!item?.patientObj?.id) {
        errors.push(`Row ${itemIndex + 1}: Patient not selected`);
        return;
      }

      if (!item?.selectedUserList?.length) {
        errors.push(`Row ${itemIndex + 1}: No users added`);
        return;
      }

      const userArr = [];

      item?.selectedUserList?.forEach((user, userIndex) => {
        if (!user?.user_id?.id) {
          errors.push(`Row ${itemIndex + 1}, User ${userIndex + 1}: User not selected`);
          return;
        }

        if (!user?.user_password) {
          errors.push(`Row ${itemIndex + 1}, User ${userIndex + 1}: Password missing`);
          return;
        }

        if (!user?.user_expiry_date) {
          errors.push(`Row ${itemIndex + 1}, User ${userIndex + 1}: Expiry date missing`);
          return;
        }

        userArr.push({
          user_id: user?.user_id?.id,
          password: user?.user_password,
          expiry_date: user?.user_expiry_date,
          status: true,
        });
      });

      pArr.push({
        id: item?.id,
        patient_id: item?.patientObj?.id,
        business_unit_id: buID,
        users: userArr,
      });
    });

    if (errors.length > 0) {
      // Show all errors (or just the first one)
      errors.forEach((err) => toast.warn(err));
      return; // Stop submission
    }

    const body = {
      patients: pArr,
    };

    dispatch(CreateGlobalPatientCredential(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          handleRefresh();
        }
      });
  };

  const handleRefresh = () => {
    setShow(false);
    dispatch(
      handlePCUsersTable({
        check: 'RESET',
      })
    );
  };

  return (
    <>
      <Grid container my={2} spacing={2}>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>
              <Typography component="span" sx={backIconStyle} onClick={handleRefresh}>
                {i18next.dir() === 'ltr' ? <ArrowBack /> : <ArrowForward />}
              </Typography>
              Patient Credentials
            </HeadTitle>
          </TitleWrapper>
        </Grid>
        <Grid item xs={12}>
          {patientCredentialsList &&
            patientCredentialsList?.length > 0 &&
            patientCredentialsList?.map((row, index, arr) => (
              <Box border="1px solid #dcdcdc" borderRadius={1} my={2} pt={2}>
                <Grid container spacing={2} p={1}>
                  <Grid item xs={12} md={6}>
                    <CredentialPatientDropdown row={row} index={index} />
                  </Grid>
                  <Grid item xs={2} display="flex" alignItems="center">
                    <IconButton onClick={() => handleDeleteRow(row, index)}>
                      <DeleteIcon />
                    </IconButton>
                  </Grid>
                  <Grid item xs={12}>
                    <PCSelectedUsersTable tableData={row?.selectedUserList} mainIndex={index} />
                  </Grid>
                  <Grid item xs={12}>
                    <MuiSubmitBtn
                      text="Item"
                      variant="text"
                      // disabled={!row?.patientObj?.id}
                      type="button"
                      width="7rem"
                      height="2.3rem"
                      startIcon={<AddIcon />}
                      onClick={() => handleAddBtn(row, index)}
                    />
                  </Grid>
                </Grid>
              </Box>
            ))}
        </Grid>
        <Grid item xs={12}>
          <MuiSubmitBtn
            text="Row"
            variant="text"
            type="button"
            height="2.3rem"
            startIcon={<AddIcon />}
            onClick={() => handleAddRow()}
          />
        </Grid>
        <Grid item xs={12} textAlign="right">
          <MuiSubmitBtn text="Save" type="button" height="2.3rem" onClick={() => handleAddUpdatePCSettings()} />
        </Grid>
      </Grid>
    </>
  );
};

export default AddUpdatePCSettings;
