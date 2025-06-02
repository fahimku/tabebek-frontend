import { useState } from 'react';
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

const AddUpdatePCSettings = ({ setShow }) => {
  const dispatch = useDispatch();
  const { patientCredentialsList } = useSelector((state) => state.TabebekPatientSettingSlice);

  const [mainArrIndex, setMainArrIndex] = useState();
  const [selectedItem, setSelectedItem] = useState(null);

  const handleAddRow = () => {
    dispatch(
      handlePCUsersTable({
        check: 'ADD_ITEM',
      })
    );
  };

  const handleDeleteRow = (index) => {
    dispatch(
      handlePCUsersTable({
        check: 'DELETE_ITEM',
        index,
      })
    );
  };

  const handleAddBtn = (row, index) => {
    setMainArrIndex(index);
    setSelectedItem(row);
    dispatch(
      handlePCUsersTable({
        check: 'ADD_USER_ROW',
        index,
      })
    );
  };
  const isCredential = false;
  const handleRefresh = () => {
    setShow(false);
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
              {isCredential?.id ? 'Edit' : 'Add'} Patient Credentials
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
                    <IconButton onClick={() => handleDeleteRow(index)}>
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
      </Grid>
    </>
  );
};

export default AddUpdatePCSettings;
