import React from 'react';
import { Autocomplete, Box, Checkbox, Chip, FormControlLabel, Grid, IconButton, TextField } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import AddBoxIcon from '@mui/icons-material/AddBox';
import { useDispatch, useSelector } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { insuranceStyle } from 'src/services/shared/sharedStyle';
import MuiSideModal from 'src/components/ui/MuiSideModal';
import MuiTextField from 'src/components/form/MuiTextField';
import DeleteIcon from '@mui/icons-material/Delete';
import { handleClinicalRole, handleSelectedRolePackages } from 'src/features/business-unit/Users/config/UsersSlice';
import {
  GetClassificationPackages,
  GetClassificationServices,
  SinglePackageServices,
} from 'src/features/business-unit/Users/config/UsersApi';
import { useState } from 'react';
import DataTable from 'react-data-table-component';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
// import MuiPagination from 'src/components/form/MuiPagination';

const AddDelete = ({ item }) => {
  const dispatch = useDispatch();
  const { selectedRolePackages } = useSelector((state) => state.UsersSlice);
  const [checked, setChecked] = useState(false);

  const handleAdd = () => {
    const body = {
      patient_id: null,
      bill_type: 'Cash',
      package_id: item?.id,
    };
    const index = selectedRolePackages?.findIndex((i) => i?.id === item?.id);

    if (index === -1) {
      setChecked(true);
      dispatch(SinglePackageServices(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            const obj = {
              ...item,
              services: data?.data,
            };
            dispatch(
              handleSelectedRolePackages({
                check: 'add',
                selectedItem: obj,
              })
            );
          }
        });
    }
  };

  const handleDelete = () => {
    setChecked(false);
    dispatch(
      handleSelectedRolePackages({
        check: 'delete',
        id: item?.id,
      })
    );
  };

  return checked ? (
    <IconButton onClick={() => handleDelete()}>
      <DeleteIcon />
    </IconButton>
  ) : (
    <IconButton onClick={() => handleAdd()}>
      <AddBoxIcon />
    </IconButton>
  );
};

const UserRolePackagesSideModal = () => {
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
    classificationPackagesList,
  } = useSelector((state) => state.UsersSlice);

  const [open, setOpen] = useState(false);
  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);

  const handlePackagePermission = () => {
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

  const handleAssignPackage = () => {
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
    dispatch(GetClassificationPackages(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setOpen(true);
        }
      });
  };

  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      omit: false,
      selector: (row) => row?.package_code,
    },
    {
      name: 'Description',
      sortable: false,
      omit: false,
      selector: (row) => row?.package_description_english,
    },
    {
      name: 'classification',
      sortable: false,
      omit: false,
      selector: (row) => row?.classification_information?.name,
    },
    {
      name: 'Price',
      sortable: false,
      omit: false,
      selector: (row) => row?.price,
    },
    {
      name: 'Action',
      cell: (row) => <AddDelete item={row} />,
      allowOverflow: true,
      button: true,
    },
  ];

  return (
    <>
      <Box marginTop={1} marginBottom={1}>
        <MuiSubmitBtn
          variant="text"
          type="button"
          marginLeft="0"
          text={t('Assign Packages')}
          onClick={() => handleAssignPackage()}
        />
      </Box>
      <MuiSideModal open={open} close={() => setOpen(false)} title="Packages">
        <Grid container marginTop spacing={2}>
          <Grid item xs={12} md={3}>
            <MuiTextField
              name="search"
              label={t('search')}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={3}>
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
          <Grid item xs={12} md={3}>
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
              onClick={() => handlePackagePermission()}
            />
          </Grid>

          <Grid item xs={12}>
            <DataTable
              columns={tableColums}
              data={classificationPackagesList}
              pagination
              paginationComponent={CustomTablePagination}
              // progressPending={loading}
              // progressComponent={<LinearIndeterminate />}
              direction="auto"
              fixedHeaderScrollHeight="600px"
              responsive
              subHeaderAlign="right"
              subHeaderWrap
              fixedHeader
              highlightOnHover
              pointerOnHover
              customStyles={customStyles}
            />
          </Grid>
        </Grid>
      </MuiSideModal>
    </>
  );
};

export default UserRolePackagesSideModal;

const serviceTitles = ['Code', 'Description', 'classification', 'Price', 'Action'];
// {classificationPackagesList?.length !== 0 ? (
//   <Box marginTop={2}>
//     <MuiTable headlist={serviceTitles}>
//       {classificationPackagesList?.map((item) => (
//         <TableRow hover key={item?.id}>
//           <TableCell>{item?.service_code}</TableCell>
//           <TableCell>{item?.service_description_english}</TableCell>
//           <TableCell>{item?.price}</TableCell>
//           <TableCell>{item?.net_amount}</TableCell>
//           <TableCell align="center">
//             <IconButton onClick={() => handleAdd(item)}>
//               <AddBoxIcon />
//             </IconButton>
//           </TableCell>
//         </TableRow>
//       ))}
//     </MuiTable>
//   </Box>
// ) : (
//   <NoData value={t('services')} />
// )}
