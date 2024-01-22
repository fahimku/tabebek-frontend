import React, { useCallback } from 'react';
import { Autocomplete, Box, Checkbox, Chip, FormControlLabel, Grid, TextField } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { insuranceStyle } from 'src/services/shared/sharedStyle';
import MuiSideModal from 'src/components/ui/MuiSideModal';
import MuiTextField from 'src/components/form/MuiTextField';
import { handleClinicalRole, handleSelectedRolePackages } from 'src/features/business-unit/Users/config/UsersSlice';
import {
  GetClassificationPackages,
  GetClassificationServices,
  SinglePackageServices,
} from 'src/features/business-unit/Users/config/UsersApi';
import { useState } from 'react';
import DataTable from 'react-data-table-component';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import DataTablePagination from 'src/components/ui/DataTablePagination';
// import MuiPagination from 'src/components/form/MuiPagination';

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
  const [selectedRows, setSelectedRows] = useState([]);

  const handlePackagePermission = () => {
    var arr1 = selectedUserClassification?.map((item) => item?.parent_classifiction_id);
    var arr2 = selectedUserSubClassification?.map((item) => item?.id);
    const body = {
      buId: selectedBU?.id,
      obj: {
        search: watch('search'),
        classification_id: arr1,
        sub_classification_id: arr2,
        gender: '',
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
    var arr1 = userClassificationList?.map((item) => item?.parent_classifiction_id);
    var arr2 = userSubClassificationList?.map((item) => item?.id);

    const body = {
      buId: selectedBU?.id,
      obj: {
        search: watch('search'),
        classification_id: arr1,
        sub_classification_id: arr2,
        gender: '',
        practitioner_id: '',
      },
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
      maxWidth: '10%',
      selector: (row) => row?.code,
    },
    // {
    //   name: 'Nphies Code',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.nphies_code || '-',
    // },
    {
      name: 'Desc.',
      sortable: false,
      omit: false,
      maxWidth: '50%',
      selector: (row) => row?.english_description || '-',
    },
    {
      name: 'Classification',
      sortable: false,
      omit: false,
      maxWidth: '10%',
      selector: (row) => row?.classification_information?.name || '-',
    },
    {
      name: 'Price',
      sortable: false,
      omit: false,
      maxWidth: '10%',
      selector: (row) => row?.price || 0,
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
      <Grid item xs={12} md={3}>
        <MuiTextField
          name="search"
          label={t('Search')}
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
    </Grid>
  );

  const handleRowSelected = React.useCallback((state) => {
    setSelectedRows(state.selectedRows);
  }, []);

  const contextActions = React.useMemo(() => {
    const handleAssignSelected = () => {
      selectedRows?.forEach((i) => {
        const body = {
          practitioner_id: '',
          package_id: i.id,
        };

        dispatch(SinglePackageServices(body))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              const obj = {
                ...i,
                services: data?.data?.map((j) => {
                  return { ...j, defaultDisc: j?.discount };
                }),
              };
              dispatch(
                handleSelectedRolePackages({
                  check: 'add',
                  selectedItem: obj,
                })
              );
            }
          });
      });
      setSelectedRows([]);
    };

    return (
      <>
        <MuiSubmitBtn text="Assign Selected" type="button" onClick={() => handleAssignSelected()} />
      </>
    );
  }, [classificationPackagesList, selectedRows]);

  const isSelectedRows = useCallback((row) => row?.status, [classificationPackagesList, selectedRows]);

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
        <Box marginTop={1} marginBottom={1}>
          <DataTable
            title={filters}
            columns={tableColums}
            data={classificationPackagesList}
            pagination
            paginationComponent={DataTablePagination}
            // progressPending={loading}
            // progressComponent={<LinearIndeterminate />}
            direction="auto"
            fixedHeaderScrollHeight="75vh"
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

export default UserRolePackagesSideModal;

// const serviceTitles = ['Code', 'Description', 'classification', 'Price', 'Action'];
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
// const AddDelete = ({ item }) => {
//   const dispatch = useDispatch();
//   const { selectedRolePackages } = useSelector((state) => state.UsersSlice);
//   const [checked, setChecked] = useState(false);

//   const handleAdd = () => {
//     const body = {
//       patient_id: null,
//       bill_type: 'Cash',
//       package_id: item?.id,
//     };
//     const index = selectedRolePackages?.findIndex((i) => i?.id === item?.id);

//     if (index === -1) {
//       setChecked(true);
//       dispatch(SinglePackageServices(body))
//         .unwrap()
//         .then(({ data }) => {
//           if (data?.success) {
//             const obj = {
//               ...item,
//               services: data?.data,
//             };
//             dispatch(
//               handleSelectedRolePackages({
//                 check: 'add',
//                 selectedItem: obj,
//               })
//             );
//           }
//         });
//     }
//   };

//   const handleDelete = () => {
//     setChecked(false);
//     dispatch(
//       handleSelectedRolePackages({
//         check: 'delete',
//         id: item?.id,
//       })
//     );
//   };

//   return checked ? (
//     <IconButton onClick={() => handleDelete()}>
//       <DeleteIcon />
//     </IconButton>
//   ) : (
//     <IconButton onClick={() => handleAdd()}>
//       <AddBoxIcon />
//     </IconButton>
//   );
// };
