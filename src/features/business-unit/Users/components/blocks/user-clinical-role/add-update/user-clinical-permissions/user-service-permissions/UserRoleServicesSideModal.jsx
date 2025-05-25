import React, { useCallback, useEffect } from 'react';
import { Autocomplete, Box, Checkbox, Chip, FormControlLabel, Grid, TextField } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { insuranceStyle } from 'src/services/shared/sharedStyle';
import MuiSideModal from 'src/components/ui/MuiSideModal';
import MuiTextField from 'src/components/form/MuiTextField';
import {
  handleClinicalActivityLogs,
  handleClinicalRole,
  handleSelectedRoleServices,
} from 'src/features/business-unit/Users/config/UsersSlice';
import { GetClassificationServices } from 'src/features/business-unit/Users/config/UsersApi';
import { useState } from 'react';
import DataTable from 'react-data-table-component';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import i18n from 'src/i18n/i18n';

const UserRoleServicesSideModal = () => {
  const dispatch = useDispatch();
  const {
    selectedBU,
    userClassificationList,
    userSubClassificationList,
    selectedUserClassification,
    selectedUserSubClassification,
    classificationServicesList,
    selectedRoleServices,
    clinicalRoleOld,
  } = useSelector((state) => state.UsersSlice);
  const { userData } = useSelector((state) => state.AuthSlice);

  const { control, setValue, watch } = useForm({
    defaultValues: {
      search: '',
    },
  });
  // console.log({ userClassificationList });

  const [open, setOpen] = useState(false);
  const [selectedRows, setSelectedRows] = useState([]);
  const [filteredData, setFilteredData] = useState([]);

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
    // console.log(userClassificationList);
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
      grow: 0,
      selector: (row) => row?.code || '',
    },
    // {
    //   name: 'Nphies Code',
    //   sortable: false,
    //   selector: (row) => row?.nphies_code || '',
    // },
    {
      name: 'Desc.',
      sortable: false,
      // maxWidth: '50%',
      grow: 3,
      cell: (row) => (
        <CustomTableCell value={i18n.dir() === 'rtl' ? row?.english_description : row?.english_description} />
      ),
      selector: (row) => row?.english_description || '',
      // [i18n.dir() !== 'ltr' ? 'english_description' : 'arabic_description'] || '',
    },
    {
      name: 'Classification',
      sortable: false,
      omit: false,
      selector: (row) => row?.classification_information?.name || '-',
    },
    {
      name: 'Price',
      sortable: false,
      maxWidth: '10%',
      selector: (row) => row?.price || 0,
    },
    {
      name: 'Disc. Amt.',
      sortable: false,
      maxWidth: '10%',
      selector: (row) => row?.discount_amount || 0,
    },
    {
      name: 'Net Amt',
      sortable: false,
      maxWidth: '10%',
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
      <Grid item xs={12} md={4}>
        <MuiTextField
          name="search"
          label={t('Search')}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={4}>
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
            setValue('search', '');
            dispatch(
              handleClinicalRole({
                check: 'userclassification',
                value: newValue,
              })
            );
            if (newValue.length === 0) {
              return setFilteredData(classificationServicesList);
            }
            const newArr = [];
            newValue.forEach((element) => {
              classificationServicesList.map((val) => {
                if (val.classification_id === element.parent_classifiction_id) {
                  newArr.push(val);
                }
              });
            });

            const uniqueArr = new Set();

            // Filter the array based on whether the 'id' property is already in the Set
            const uniqueArray = newArr.filter((obj) => {
              const isUnique = !uniqueArr.has(obj.id);
              uniqueArr.add(obj.id); // Add the 'id' to the Set for future checks
              return isUnique;
            });

            setFilteredData(uniqueArray);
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
      <Grid item xs={12} md={4}>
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
            // console.log('newValue', newValue);
            dispatch(
              handleClinicalRole({
                check: 'usersubclassification',
                value: newValue,
              })
            );

            setValue('search', '');

            if (newValue.length === 0) {
              return setFilteredData(classificationServicesList);
            }
            const newArr = [];
            newValue.forEach((element) => {
              classificationServicesList.map((val) => {
                if (Number(val.sub_classification_id) === Number(element.id)) {
                  newArr.push(val);
                }
              });
            });

            const uniqueArr = new Set();

            // Filter the array based on whether the 'id' property is already in the Set
            const uniqueArray = newArr.filter((obj) => {
              const isUnique = !uniqueArr.has(obj.id);
              uniqueArr.add(obj.id); // Add the 'id' to the Set for future checks
              return isUnique;
            });

            setFilteredData(uniqueArray);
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
    </Grid>
  );

  const handleRowSelected = React.useCallback((state) => {
    setSelectedRows(state.selectedRows);
  }, []);

  const contextActions = React.useMemo(() => {
    const handleAssignSelected = () => {
      // const results = selectedRoleServices?.filter((i) => !selectedRows?.some((j) => j?.id === i?.id));
      // console.log(results, selectedRoleServices);
      const serArr = [];
      // const newSerArr = [];

      selectedRows?.map((i) => {
        var isP = selectedRoleServices?.find((j) => j?.code === i?.code);

        if (!isP) {
          serArr.push(`${i.code} - ${i.english_description}`);
          dispatch(
            handleSelectedRoleServices({
              check: 'add',
              selectedItem: i,
            })
          );
        }
      });
      if (selectedRoleServices.length > 0) {
        const newSerArr = [...selectedRoleServices, ...selectedRows];

        if (newSerArr.length > 0) {
          const uniqueCodesDescriptions = [];
          for (let i = 0; i < newSerArr.length; i++) {
            let code, description;
            if (newSerArr[i]?.service_information) {
              code = newSerArr[i]?.service_information?.code;
              description = newSerArr[i]?.service_information?.english_description;
            } else {
              code = newSerArr[i]?.code;
              description = newSerArr[i]?.english_description;
            }

            const codeDescription = `${code}-${description}`;

            if (!uniqueCodesDescriptions.includes(codeDescription)) {
              uniqueCodesDescriptions.push(codeDescription);
            }
          }
          // Now uniqueCodesDescriptions contains unique code-description pairs
          dispatch(
            handleClinicalActivityLogs({
              check: 'addUpdate',
              id: `New Services Added`,
              newLog: uniqueCodesDescriptions.toString(),
              updatedBy: userData?.name,
              prevValue: clinicalRoleOld.service_permission
                .map(
                  ({ service_information }) => `${service_information.code}-${service_information.english_description}`
                )
                .toString(),
            })
          );
        }
      }

      // selectedRows?.forEach((i) => {
      //   var isP = selectedRoleServices?.find((j) => i?.id === i?.id);

      //   if (!isP) {
      //     dispatch(
      //       handleSelectedRoleServices({
      //         check: 'add',
      //         selectedItem: i,
      //       })
      //     );
      //   }
      // });
      setSelectedRows([]);
    };

    return (
      <>
        <MuiSubmitBtn text="Assign Selected" type="button" onClick={() => handleAssignSelected()} />
      </>
    );
  }, [classificationServicesList, selectedRows, selectedRoleServices]);

  const isSelectedRows = useCallback((row) => row?.status, [classificationServicesList, selectedRows]);

  useEffect(() => {
    setFilteredData(classificationServicesList);
  }, [open]);

  // console.log('classificationServicesList', classificationServicesList);

  const handleSearch = useCallback(
    (newValue = watch('search')) => {
      if (watch('search') === '') {
        return setFilteredData(classificationServicesList);
      }
      const filterList = filteredData
        ?.filter((item) => {
          if (!newValue) {
            return item;
          } else if (
            item?.code?.toString().toLowerCase().includes(newValue.toString().toLowerCase()) ||
            // item?.nphies_code?.toString().toLowerCase().includes(newValue.toString().toLowerCase()) ||
            item[i18n.dir() !== 'ltr' ? 'english_description' : 'arabic_description']
              ?.toString()
              .toLowerCase()
              .includes(newValue.toString().toLowerCase())
          ) {
            return item;
          }
        })
        .map((i) => i);

      setFilteredData(filterList); // Update filteredData state
    },
    [filteredData]
  );

  useEffect(() => {
    handleSearch();
  }, [watch('search')]);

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
        {filters}
        <Box marginTop={1} marginBottom={1}>
          <DataTable
            title={' '}
            columns={tableColums}
            data={filteredData}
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
