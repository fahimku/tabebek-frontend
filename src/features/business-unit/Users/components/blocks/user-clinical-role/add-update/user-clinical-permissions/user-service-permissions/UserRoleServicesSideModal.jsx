import React from 'react';
import AddBoxIcon from '@mui/icons-material/AddBox';
import {
  Autocomplete,
  Box,
  Checkbox,
  Chip,
  FormControlLabel,
  Grid,
  IconButton,
  TableCell,
  TableRow,
  TextField,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import NoData from 'src/components/ui/NoData';
import MuiTable from 'src/components/ui/MuiTable';
import { insuranceStyle } from 'src/services/shared/sharedStyle';
import MuiSideModal from 'src/components/ui/MuiSideModal';
import MuiTextField from 'src/components/form/MuiTextField';
import { handleClinicalRole, handleSelectedRoleServices } from 'src/features/business-unit/Users/config/UsersSlice';
import { GetClassificationServices } from 'src/features/business-unit/Users/config/UsersApi';
import { useState } from 'react';
// import MuiPagination from 'src/components/form/MuiPagination';

const AddDelete = ({ item }) => {
  const dispatch = useDispatch();
  const { selectedRoleServices } = useSelector((state) => state.UsersSlice);
  const index = selectedRoleServices?.findIndex((i) => i?.service_id === item.service_id);

  const handleAdd = () => {
    if (index === -1) {
      dispatch(
        handleSelectedRoleServices({
          check: 'add',
          selectedItem: item,
        })
      );
    }
  };

  const handleDelete = () => {
    dispatch(
      handleSelectedRoleServices({
        check: 'delete',
        id: item?.service_id,
      })
    );
  };

  return index !== -1 ? (
    <IconButton onClick={() => handleDelete()}>
      <DeleteIcon />
    </IconButton>
  ) : (
    <IconButton onClick={() => handleAdd()}>
      <AddBoxIcon />
    </IconButton>
  );
};

const UserRoleServicesSideModal = () => {
  const dispatch = useDispatch();
  const { control, setValue, watch } = useForm({
    defaultValues: {
      search: '',
    },
  });
  const {
    selectedBU,
    userClassificationList,
    userSubClassificationList,
    selectedUserClassification,
    selectedUserSubClassification,
    classificationServicesList,
    selectedRoleServices,
  } = useSelector((state) => state.UsersSlice);
  // console.log(selectedBU);

  const [open, setOpen] = useState(false);
  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);

  // useEffect(() => {
  //   if (selectedBU?.id) {
  //     var arr1 = selectedUserClassification?.map((item) => item?.id);
  //     var arr2 = selectedUserSubClassification?.map((item) => item?.id);
  //     const body = {
  //       business_unit_id: selectedBU?.id,
  //       classification_id: arr1,
  //       sub_classification_id: arr2,
  //       search: watch('search'),
  //       start_point: page1,
  //       limit: rowsPerPage1,
  //     };
  //     dispatch(GetClassificationServices(body))
  //       .unwrap()
  //       .then(({ data }) => {
  //         if (data?.success) {
  //           setOpen(true);
  //         }
  //       });
  //   }
  // }, []);

  const handleServicePermission = () => {
    var arr1 = selectedUserClassification?.map((item) => item?.id);
    var arr2 = selectedUserSubClassification?.map((item) => item?.id);
    const body = {
      business_unit_id: selectedBU?.id,
      classification_id: arr1,
      sub_classification_id: arr2,
      search: watch('search'),
      start_point: 0,
      limit: 10,
    };
    dispatch(GetClassificationServices(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setOpen(true);
        }
      });
  };

  const handleAssignService = () => {
    dispatch(
      handleClinicalRole({
        check: 'userclassification',
        value: [],
      })
    );
    dispatch(
      handleClinicalRole({
        check: 'usersubclassification',
        value: [],
      })
    );
    setValue('search', '');
    var arr1 = userClassificationList?.map((item) => item?.id);
    var arr2 = userSubClassificationList?.map((item) => item?.id);
    const body = {
      business_unit_id: selectedBU?.id,
      classification_id: arr1,
      sub_classification_id: arr2,
      search: watch('search'),
      start_point: 0,
      limit: 10,
    };
    dispatch(GetClassificationServices(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setOpen(true);
        }
      });
  };

  return (
    <>
      <Box marginTop={1} marginBottom={1}>
        <MuiSubmitBtn
          variant="text"
          type="button"
          marginLeft="0"
          text={t('Assign Services')}
          onClick={() => handleAssignService()}
        />
      </Box>
      <MuiSideModal open={open} close={() => setOpen(false)} title="services">
        <Grid container marginTop spacing={2}>
          <Grid item xs={12} md={4} lg={3}>
            <MuiTextField
              name="search"
              label={t('search')}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4} lg={3}>
            <Autocomplete
              multiple
              sx={insuranceStyle}
              limitTags={1}
              size="small"
              options={userClassificationList}
              isOptionEqualToValue={(option, value) => option.id === value.id}
              getOptionLabel={(option) => option?.name || ''}
              value={selectedUserClassification || userClassificationList[0]}
              onChange={(_, newValue) => {
                dispatch(
                  handleClinicalRole({
                    check: 'userclassification',
                    value: newValue,
                  })
                );
              }}
              renderTags={(tagValue, getTagProps) =>
                tagValue?.map((option, index) => (
                  <Chip
                    {...getTagProps({ index })}
                    sx={{
                      display: index > 1 ? 'none' : '',
                    }}
                    label={option?.name}
                  />
                ))
              }
              renderOption={(props, option, { selected }) => (
                <li {...props}>
                  <FormControlLabel label={option?.name} control={<Checkbox size="sm" checked={selected} />} />
                </li>
              )}
              renderInput={(params) => (
                <TextField focused {...params} label={t('Classification')} placeholder="Choose multiple.." />
              )}
            />
          </Grid>
          <Grid item xs={12} md={4} lg={3}>
            <Autocomplete
              multiple
              sx={insuranceStyle}
              limitTags={1}
              size="small"
              options={userSubClassificationList}
              isOptionEqualToValue={(option, value) => option.value === value.value}
              getOptionLabel={(option) => option?.name || userSubClassificationList[0]?.name}
              value={selectedUserSubClassification || [userSubClassificationList[0]]}
              onChange={(_, newValue) => {
                dispatch(
                  handleClinicalRole({
                    check: 'usersubclassification',
                    value: newValue,
                  })
                );
              }}
              renderTags={(tagValue, getTagProps) =>
                tagValue?.map((option, index) => (
                  <Chip
                    {...getTagProps({ index })}
                    sx={{
                      display: index > 1 ? 'none' : '',
                    }}
                    label={option?.name}
                  />
                ))
              }
              renderOption={(props, option, { selected }) => (
                <li {...props}>
                  <FormControlLabel label={option?.name} control={<Checkbox size="sm" checked={selected} />} />
                </li>
              )}
              renderInput={(params) => (
                <TextField focused {...params} label={t('Sub Classification')} placeholder="Choose multiple.." />
              )}
            />
          </Grid>
          <Grid item xs={12} md={2} textAlign="left">
            <MuiSubmitBtn
              variant="contained"
              type="button"
              marginLeft="0"
              text={t('Search')}
              onClick={() => handleServicePermission()}
            />
          </Grid>

          <Grid item xs={12}>
            {classificationServicesList?.length !== 0 ? (
              <Box marginTop={2}>
                <MuiTable headlist={serviceTitles}>
                  {classificationServicesList?.map((item) => {
                    return (
                      <TableRow hover key={item?.id}>
                        <TableCell>{item?.service_code}</TableCell>
                        <TableCell>{item?.service_description_english}</TableCell>
                        <TableCell>{item?.price}</TableCell>
                        <TableCell>{item?.net_amount}</TableCell>
                        <TableCell align="center">
                          <AddDelete item={item} />
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </MuiTable>
                {/* <MuiPagination
                  page={page1}
                  rowsPerPage={rowsPerPage1}
                  setPage={setPage1}
                  setRowsPerPage={setRowsPerPage1}
                  label={t('Services Per Page')}
                  count={classificationServicesList?.length}
                /> */}
              </Box>
            ) : (
              <NoData value={t('services')} />
            )}
          </Grid>
        </Grid>
      </MuiSideModal>
    </>
  );
};

export default UserRoleServicesSideModal;

const serviceTitles = ['code', 'description', 'price', 'net_amount', 'action'];

{
  /* <Grid item xs={12} md={3}>
<MuiAutoComplete
  name="classification_id"
  label={t('classification')}
  control={control}
  list={serviceClassificationList}
  getOptionLabel={(option) => option.name || ''}
  changehandler={(data) => {
    setValue('sub_classification_id', {});
  }}
  rules={{
    required: false,
  }}
/>
</Grid>
<Grid item xs={12} md={3}>
<MuiAutoComplete
  name="sub_classification_id"
  label={t('sub_classification')}
  control={control}
  list={serviceSubClassificationList}
  getOptionLabel={(option) => option.name || ''}
  rules={{
    required: false,
  }}
/>
</Grid> */
}
