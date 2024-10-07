import React, { useCallback, useEffect } from 'react';
import { Autocomplete, Box, Checkbox, Chip, FormControlLabel, Grid, TextField } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { insuranceStyle } from 'src/services/shared/sharedStyle';
import MuiSideModal from 'src/components/ui/MuiSideModal';
import MuiTextField from 'src/components/form/MuiTextField';
import AddIcon from '@mui/icons-material/Add';

import { handleClinicalRole } from 'src/features/business-unit/Users/config/UsersSlice';
import { GetClassificationPackages, SinglePackageServices } from 'src/features/business-unit/Users/config/UsersApi';
import { useState } from 'react';
import DataTable from 'react-data-table-component';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import i18n from 'src/i18n/i18n';

import { HandleInsuranceActivePackagesList } from '../../config/InsuranceSlice';

const PackagesSideModal = ({ isShowButton }) => {
  const dispatch = useDispatch();
  const { control, setValue, watch } = useForm({
    defaultValues: {
      search: '',
    },
  });
  const {
    userClassificationList,
    userSubClassificationList,
    selectedUserClassification,
    selectedUserSubClassification,
    classificationPackagesList,
  } = useSelector((state) => state.UsersSlice);

  const { userData } = useSelector((state) => state.AuthSlice);
  const { insuranceActivePackagesList, insuranceArchivedPackagesList } = useSelector((state) => state.InsuranceSlice);

  const [open, setOpen] = useState(false);
  const [selectedRows, setSelectedRows] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [tableData, setTableData] = useState([]);
  const [clearSelectedRows, setClearSelectedRows] = useState(false);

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
      buId: userData.default_login_business_unit_id,
      obj: {
        search: '',
        classification_id: [],
        sub_classification_id: [],
        gender: '',
        practitioner_id: '',
      },
    };

    dispatch(GetClassificationPackages(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setOpen(true);
          setTableData(data?.data);
        }
      });
  };

  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      omit: false,
      grow: 0,
      maxWidth: '10%',
      selector: (row) => row?.code,
    },

    {
      name: 'Desc.',
      sortable: false,
      omit: false,
      grow: 3,
      cell: (row) => (
        <CustomTableCell value={i18n.dir() === 'rtl' ? row?.english_description : row?.english_description} />
      ),
      selector: (row) => row?.english_description || '-',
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
      omit: false,
      maxWidth: '10%',
      selector: (row) => row?.price || 0,
    },
  ];

  useEffect(() => {
    setFilteredData(classificationPackagesList);
  }, [open]);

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
          // onChange={(_, newValue) => {
          //   dispatch(
          //     handleClinicalRole({
          //       check: 'userclassification',
          //       value: newValue,
          //     })
          //   );
          // }}

          onChange={(_, newValue) => {
            setValue('search', '');
            dispatch(
              handleClinicalRole({
                check: 'userclassification',
                value: newValue,
              })
            );
            if (newValue.length === 0) {
              return setFilteredData(classificationPackagesList);
            }
            const newArr = [];
            newValue.forEach((element) => {
              classificationPackagesList.map((val) => {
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
            // console.log('newValue', newValue);
            dispatch(
              handleClinicalRole({
                check: 'usersubclassification',
                value: newValue,
              })
            );

            setValue('search', '');

            if (newValue.length === 0) {
              return setFilteredData(classificationPackagesList);
            }
            const newArr = [];
            newValue.forEach((element) => {
              classificationPackagesList.map((val) => {
                console.log(Number(val.sub_classification_id), Number(element.id));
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
      {/* <Grid item xs={12} md={2} textAlign="left">
        <MuiSubmitBtn
          variant="contained"
          type="button"
          marginLeft="0"
          text={t('Search')}
          onClick={() => handlePackagePermission()}
        />
      </Grid> */}
    </Grid>
  );

  const handleRowSelected = React.useCallback(
    (state) => {
      setSelectedRows(state.selectedRows);
    },
    [selectedRows, setSelectedRows]
  );

  const contextActions = React.useMemo(() => {
    const handleAssignSelected = () => {
      selectedRows?.forEach((i) => {
        const body = {
          practitioner_id: '',
          package_id: i?.id,
        };

        dispatch(SinglePackageServices(body))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              const obj = {
                ...i,
                status: 'Active',
                approval_status: 'Yes',
                services: data?.data?.map((j) => {
                  return {
                    ...j,
                    defaultDisc: j?.discount,
                    other_code: '',
                    status: 'Active',
                    approval_status: 'Yes',
                  };
                }),
              };
              dispatch(
                HandleInsuranceActivePackagesList({
                  check: 'add',
                  item: obj,
                })
              );
            }
          });
      });

      handleRowSelected({ selectedRows: [] });
      setClearSelectedRows(!clearSelectedRows);
    };

    return (
      <>
        <MuiSubmitBtn
          text={`Assign Items ${selectedRows.length || 0}`}
          type="button"
          onClick={() => handleAssignSelected()}
        />
      </>
    );
  }, [classificationPackagesList, selectedRows, setSelectedRows]);

  const isSelectedRows = useCallback(
    (row) => {
      var newArr = [...insuranceActivePackagesList, ...insuranceArchivedPackagesList];
      return newArr?.find((i) => i?.id === row?.id);
    },
    [insuranceActivePackagesList, insuranceArchivedPackagesList]
  );

  const handleSearch = useCallback(
    (newValue = watch('search')) => {
      if (watch('search') === '') {
        return setFilteredData(classificationPackagesList);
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
      <MuiSideModal open={open} close={() => setOpen(false)} title="Packages">
        <Box marginTop={1} marginBottom={1}>
          <DataTable
            title={filters}
            columns={tableColums}
            data={filteredData}
            pagination
            paginationComponent={DataTablePagination}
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
            clearSelectedRows={clearSelectedRows}
          />
        </Box>
      </MuiSideModal>
      {isShowButton && (
        <Box marginTop={1} marginBottom={1}>
          <MuiSubmitBtn
            variant="outlined"
            type="button"
            marginLeft="0"
            startIcon={<AddIcon />}
            text={t('Item')}
            onClick={() => handleAssignPackage()}
          />
        </Box>
      )}
    </>
  );
};

export default PackagesSideModal;
