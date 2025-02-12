import React, { useCallback, useEffect } from 'react';
import { Autocomplete, Box, Checkbox, Chip, FormControlLabel, Grid, TextField } from '@mui/material';
import i18next, { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { insuranceStyle } from 'src/services/shared/sharedStyle';
import MuiSideModal from 'src/components/ui/MuiSideModal';
import MuiTextField from 'src/components/form/MuiTextField';
import AddIcon from '@mui/icons-material/Add';
import * as Yup from 'yup';
import { handleClinicalRole } from 'src/features/business-unit/Users/config/UsersSlice';
import { GetClassificationPackages, SinglePackageServices } from 'src/features/business-unit/Users/config/UsersApi';
import { useState } from 'react';
import DataTable from 'react-data-table-component';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import i18n from 'src/i18n/i18n';

import { HandleInsuranceActivePackagesList } from '../../config/InsuranceSlice';
import { GetClassificationList } from '../../config/InsuranceApi';
import { useFormik } from 'formik';

const PackagesSideModal = ({ isShowButton }) => {
  const dispatch = useDispatch();
  const { control, setValue, watch } = useForm({
    defaultValues: {
      search: '',
    },
  });
  const {

    userSubClassificationList,
    classificationPackagesList,
  } = useSelector((state) => state.UsersSlice);

  const { userData } = useSelector((state) => state.AuthSlice);
  const { logedinBusinessunitList, } = useSelector((state) => state.HeaderSlice);

  const { insuranceActivePackagesList, insuranceArchivedPackagesList } = useSelector((state) => state.InsuranceSlice);

  const [open, setOpen] = useState(false);
  const [selectedRows, setSelectedRows] = useState([]);
  const [tableData, setTableData] = useState([]);
  const [serviceClassificationList, setServiceClassificationList] = useState([]);
  const [clearSelectedRows, setClearSelectedRows] = useState(false);
  const [originalData, setOriginalData] = useState([]);
  const [displayedData, setDisplayedData] = useState([]);

  const validationSchema = Yup.object().shape({
    search: Yup.string().optional(),
    classification_id: Yup.object().nullable().optional(),
    sub_classification_id: Yup.object().nullable().optional(),
  });



  const formik = useFormik({
    initialValues: {
      search: '',
      classification_id: null,
      sub_classification_id: null,
    },
    validationSchema,
    onSubmit: (values) => {
      handleFilter(values);
    },
  });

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
    var arr1 = serviceClassificationList?.map((item) => item?.parent_classifiction_id);
    var arr2 = userSubClassificationList?.map((item) => item?.id);

    const body = {
      buId: logedinBusinessunitList[0]?.id,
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
    setDisplayedData(classificationPackagesList)
    setOriginalData(classificationPackagesList)
  }, [open]);

  useEffect(() => {

    dispatch(GetClassificationList(logedinBusinessunitList[0]?.id)).unwrap().then(({ data }) => {
      if (data.success) {
        setServiceClassificationList(data?.data);
      }
    });
  }, []);

  useEffect(() => {
    // Form a filter object based on formik.values
    const filters = {
      classification_id: formik.values.classification_id?.classification_information?.id || null,
      sub_classification_id: formik.values.sub_classification_id?.id || null,
      search: formik.values.search || '',
    };

    console.log('filters->>', filters)

    // Filter the originalData based on formik values
    const filteredList = originalData.filter((item) => {
      const matchClassification =
        filters?.classification_id === null || Number(item?.classification_id) === Number(filters?.classification_id);

      const matchSubClassification =
        filters?.sub_classification_id === null ||
        (filters?.classification_id === null
          ? true // If classification is null, consider all sub-classifications
          : Number(item?.sub_classification_id) === Number(filters?.sub_classification_id));

      const matchSearch =
        filters.search === '' ||
        item[i18next.dir() === 'ltr' ? 'english_description' : 'arabic_description']
          ?.toLowerCase()
          .includes(filters?.search?.toLowerCase()) ||
        item?.code?.toString()?.toLowerCase().includes(filters?.search?.toLowerCase()) ||
        item?.nphies_code?.toString()?.toLowerCase().includes(filters?.search?.toLowerCase());

      return matchClassification && matchSubClassification && matchSearch;
    });

    setDisplayedData(filteredList);
  }, [formik.values, originalData]);

  useEffect(() => {
    formik.setFieldValue('sub_classification_id', null);
  }, [formik?.values?.classification_id]);

  const filters = (
    <Grid container spacing={2} marginTop component="form" noValidate onSubmit={formik.handleSubmit}>
      <Grid item xs={12} md={4}>
        <TextField
          fullWidth
          id="search"
          name="search"
          label="Search"
          variant="outlined"
          size="small"
          InputLabelProps={{
            shrink: true,
          }}
          value={formik.values.search}
          onChange={formik.handleChange}
        />
      </Grid>
      <Grid item xs={12} md={4}>
        <Autocomplete
          options={serviceClassificationList}
          getOptionLabel={(option) => option?.classification_information?.name || ''}
          size="small"
          InputLabelProps={{ shrink: true }}
          value={formik.values.classification_id}
          name={'classification_id'}
          onChange={(_, newValue) => formik.setFieldValue('classification_id', newValue)}
          renderInput={(params) => (
            <TextField
              {...params}
              size="small"
              InputLabelProps={{
                shrink: true,
              }}
              label={t('classification')}
              variant="outlined"
              placeholder="Chose"
            />
          )}
        />
      </Grid>
      <Grid item xs={12} md={4}>
        <Autocomplete
          options={formik.values.classification_id?.sub_classification || []}
          getOptionLabel={(option) => option?.name || ''}
          size="small"
          disabled={formik.values.classification_id === null ? true : false}
          InputLabelProps={{ shrink: true }}
          value={formik.values.sub_classification_id}
          name={'sub_classification_id'}
          onChange={(_, newValue) => formik.setFieldValue('sub_classification_id', newValue)}
          renderInput={(params) => (
            <TextField
              {...params}
              size="small"
              InputLabelProps={{
                shrink: true,
              }}
              label={t('sub_classification')}
              variant="outlined"
              placeholder="Chose"
            />
          )}
        />
      </Grid>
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
        return (classificationPackagesList);
      }
      const filterList = displayedData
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

      (filterList); // Update displayedData state
    },
    [displayedData]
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
            data={displayedData}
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
