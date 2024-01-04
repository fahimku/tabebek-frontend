import React, { useCallback } from 'react';
import { Autocomplete, Box, Checkbox, Chip, FormControlLabel, Grid, TextField } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { insuranceStyle } from 'src/services/shared/sharedStyle';
import MuiSideModal from 'src/components/ui/MuiSideModal';
import MuiTextField from 'src/components/form/MuiTextField';
import { handleClinicalRole, handleSelectedRoleServices } from 'src/features/business-unit/Users/config/UsersSlice';
import { GetClassificationServices } from 'src/features/business-unit/Users/config/UsersApi';
import { useState } from 'react';
import DataTable from 'react-data-table-component';
import DataTablePagination from 'src/components/ui/DataTablePagination';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';

const UserRoleServicesSideModal = () => {
  const dispatch = useDispatch();
  const {
    selectedBU,
    userClassificationList,
    userSubClassificationList,
    selectedUserClassification,
    selectedUserSubClassification,
    classificationServicesList,
  } = useSelector((state) => state.UsersSlice);
  const { control, setValue, watch } = useForm({
    defaultValues: {
      search: '',
    },
  });
  // console.log(selectedBU);

  const [open, setOpen] = useState(false);
  const [selectedRows, setSelectedRows] = useState([]);

  const handleServicePermission = () => {
    var arr1 = selectedUserClassification?.map((item) => item?.parent_classifiction_id);
    var arr2 = selectedUserSubClassification?.map((item) => item?.id);

    const body = {
      buId: selectedBU?.id,
      obj: {
        search: watch('search') || '',
        classification_id: arr1,
        sub_classification_id: arr2,
        practitioner_id: '',
      },
    };
    dispatch(GetClassificationServices(body));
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
    console.log(userClassificationList);
    var arr1 = userClassificationList?.map((item) => item?.parent_classifiction_id) || [];
    var arr2 = userSubClassificationList?.map((item) => item?.id) || [];

    const body = {
      buId: selectedBU?.id,
      obj: {
        search: watch('search') || '',
        classification_id: arr1,
        sub_classification_id: arr2,
        practitioner_id: '',
      },
    };
    dispatch(GetClassificationServices(body))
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
      selector: (row) => row?.code || '-',
    },
    {
      name: 'Desc.',
      sortable: false,
      omit: false,
      selector: (row) => row?.english_description || '-',
    },
    {
      name: 'Net Amt.',
      sortable: false,
      omit: false,
      selector: (row) => row?.net_amount || 0,
    },
    // {
    //   name: 'Action',
    //   cell: (row) => <AddDelete item={row} />,
    //   allowOverflow: true,
    //   button: true,
    // },
  ];

  const filters = (
    <Grid container marginTop spacing={2}>
      <Grid item xs={12} md={4} lg={3}>
        <MuiTextField
          name="search"
          label={t('Search')}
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
    </Grid>
  );

  const handleRowSelected = React.useCallback((state) => {
    setSelectedRows(state.selectedRows);
  }, []);

  const contextActions = React.useMemo(() => {
    const handleAssignSelected = () => {
      selectedRows?.forEach((i) => {
        dispatch(
          handleSelectedRoleServices({
            check: 'add',
            selectedItem: i,
          })
        );
      });
      setSelectedRows([]);
    };

    return (
      <>
        <MuiSubmitBtn text="Assign Selected" type="button" onClick={() => handleAssignSelected()} />
      </>
    );
  }, [classificationServicesList, selectedRows]);

  const isSelectedRows = useCallback((row) => row?.status, [classificationServicesList, selectedRows]);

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
        <Box marginTop={1} marginBottom={1}>
          <DataTable
            title={filters}
            columns={tableColums}
            data={classificationServicesList}
            pagination
            paginationComponent={DataTablePagination}
            direction="auto"
            responsive
            subHeaderAlign="right"
            subHeaderWrap
            fixedHeader
            highlightOnHover
            pointerOnHover
            onSelectedRowsChange={handleRowSelected}
            selectableRows
            selectableRowDisabled={isSelectedRows}
            contextActions={contextActions}
            customStyles={customStyles}
          />
        </Box>
      </MuiSideModal>
    </>
  );
};

export default UserRoleServicesSideModal;

// const serviceTitles = ['code', 'description', 'price', 'net_amount', 'action'];

// {
//   classificationServicesList?.length !== 0 ? (
//     <Box marginTop={2}>
//       <MuiTable headlist={serviceTitles}>
//         {classificationServicesList?.map((item) => {
//           return (
//             <TableRow hover key={item?.id}>
//               <TableCell>{item?.code}</TableCell>
//               <TableCell>{item?.english_description}</TableCell>
//               <TableCell>{item?.price}</TableCell>
//               <TableCell>{item?.net_amount}</TableCell>
//               <TableCell align="center">
//                 <AddDelete item={item} />
//               </TableCell>
//             </TableRow>
//           );
//         })}
//       </MuiTable>
//     </Box>
//   ) : (
//     <NoData value={t('services')} />
//   );
// }
// const AddDelete = ({ item }) => {
//   const dispatch = useDispatch();
//   const { selectedRoleServices } = useSelector((state) => state.UsersSlice);
//   const index = selectedRoleServices?.findIndex((i) => i?.service_id === item.service_id);

//   const handleAdd = () => {
//     if (index === -1) {
//       dispatch(
//         handleSelectedRoleServices({
//           check: 'add',
//           selectedItem: item,
//         })
//       );
//     }
//   };

//   const handleDelete = () => {
//     dispatch(
//       handleSelectedRoleServices({
//         check: 'delete',
//         id: item?.service_id,
//       })
//     );
//   };

//   return index !== -1 ? (
//     <IconButton onClick={() => handleDelete()}>
//       <DeleteIcon />
//     </IconButton>
//   ) : (
//     <IconButton onClick={() => handleAdd()}>
//       <AddBoxIcon />
//     </IconButton>
//   );
// };
