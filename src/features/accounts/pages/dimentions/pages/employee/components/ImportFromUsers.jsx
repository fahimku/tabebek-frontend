import React, { useState } from 'react';
import { Grid, MenuItem } from '@mui/material';
import { Autocomplete, Checkbox, Chip, FormControlLabel, TextField } from '@mui/material';
import { t } from 'i18next';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useDispatch, useSelector } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import { useForm } from 'react-hook-form';
import { insuranceStyle } from 'src/services/shared/sharedStyle';
import MuiSideModal from 'src/components/ui/MuiSideModal';
import { GetSpacialityList, GetUsersList } from '../../../config/DimentionsApi';
import UserListTable from './UserListTable';

const ImportFromUsers = ({ setMenu1, fetchList }) => {
  const dispatch = useDispatch();
  const { SpacialityList } = useSelector((state) => state.DimentionsSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { handleSubmit, control, watch, setValue } = useForm({
    defaultValues: {
      search: '',
    },
  });

  const [selectedBranches, setSelectedBranches] = useState([]);
  const [selectedSpeciality, setSelectedSpeciality] = useState([]);
  const [usersList, setUsersList] = useState([]);
  const [search, setSearch] = useState('');
  const [open, setOpen] = useState(false);

  const handleFilters = () => {
    let obj = {
      business_unit_id: selectedBranches.map((e) => e.id) ?? [],
      speciality_id: selectedSpeciality.map((e) => e.id) ?? [],
      search: search ?? '',
    };
    dispatch(GetUsersList(obj))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setUsersList(data?.data);
        }
      });
  };

  const handleOpen = () => {
    let obj = {
      business_unit_id: logedinBusinessunitList.map((e) => e.id) ?? [],
      speciality_id: SpacialityList.map((e) => e.id) ?? [],
      search: search ?? '',
    };
    dispatch(GetUsersList(obj))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setUsersList(data?.data);
          setOpen(true);
          setMenu1(false);
        }
      });
  };

  return (
    <>
      <MenuItem onClick={() => handleOpen()}>Load From Users</MenuItem>
      <MuiSideModal open={open} close={() => setOpen(false)} title="Import From Users List">
        <Grid
          spacing={2}
          container
          component="form"
          paddingTop
          noValidate
          onSubmit={handleSubmit((data) => handleFilters(data))}
        >
          <Grid item xs={12} md={3}>
            <Autocomplete
              multiple
              sx={insuranceStyle}
              limitTags={1}
              size="small"
              options={logedinBusinessunitList}
              disableCloseOnSelect={true}
              value={selectedBranches}
              onChange={(_, newValue) => {
                setSelectedBranches(newValue);
                dispatch(
                  GetSpacialityList({
                    business_unit_id: newValue?.map((e) => e.id),
                  })
                );
              }}
              getOptionLabel={(option) => option?.name || logedinBusinessunitList[0]?.name}
              renderTags={(tagValue, getTagProps) =>
                tagValue?.slice(0, 2)?.map((option, index) => <Chip {...getTagProps({ index })} label={option.name} />)
              }
              renderOption={(props, option, { selected }) => (
                <li {...props}>
                  <FormControlLabel label={option.name} control={<Checkbox size="sm" checked={selected} />} />
                </li>
              )}
              renderInput={(params) => (
                <TextField focused {...params} label={t('Branch')} placeholder="Select multiple.." />
              )}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <Autocomplete
              multiple
              sx={insuranceStyle}
              limitTags={1}
              size="small"
              options={SpacialityList}
              disableCloseOnSelect={true}
              value={selectedSpeciality}
              onChange={(_, newValue) => setSelectedSpeciality(newValue)}
              getOptionLabel={(option) => option?.speciality_name || ''}
              renderTags={(tagValue, getTagProps) =>
                tagValue
                  ?.slice(0, 2)
                  ?.map((option, index) => <Chip {...getTagProps({ index })} label={option.speciality_name} />)
              }
              renderOption={(props, option, { selected }) => (
                <li {...props}>
                  <FormControlLabel
                    label={option.speciality_name}
                    control={<Checkbox size="sm" checked={selected} />}
                  />
                </li>
              )}
              renderInput={(params) => (
                <TextField focused {...params} label={t('Speciality')} placeholder="Select multiple.." />
              )}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <MuiTextField
              name="search"
              label={t('Search By')}
              placeholder="code/name (package,service)"
              changehandler={(newValue) => setSearch(newValue)}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={2}>
            <MuiSubmitBtn text={t('Search')} marginLeft="0" />
          </Grid>
          <Grid item xs={12}>
            <UserListTable close={() => setOpen(false)} usersList={usersList} fetchList={fetchList} />
          </Grid>
        </Grid>
      </MuiSideModal>
    </>
  );
};

export default ImportFromUsers;
