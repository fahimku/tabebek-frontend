import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Autocomplete, Button, Grid, TextField, IconButton } from '@mui/material';
import { toast } from 'react-toastify';
import { useFormik } from 'formik';
import { useDispatch, useSelector } from 'react-redux';
import * as Yup from 'yup';
import DataTable from 'react-data-table-component';
import i18next, { t } from 'i18next';
import AddBoxIcon from '@mui/icons-material/AddBox';
import { BUServiceClassification, labInvestigationServicesListBranch } from '../../../../Inventory/pages/services/config/ServicesApi';
import { SvgIconStyle } from '../../../../../services/shared/sharedStyle';
import { SharedServiceTableBU, GetClassificationList } from '../config/InsuranceApi';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import MuiSideModal from '../../../../../components/ui/MuiSideModal';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import CustomTableColumnsDialog, { useForceUpdate } from 'src/components/ui/CustomTableColumnsDialog';
import SettingsIcon from '@mui/icons-material/Settings';
import { handlePayersSelectedServices } from '../config/InsuranceSlice';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';

const InsuranceServicesModal = ({ type, title, open, close, formik: formikTable }) => {
  const [forceUpdate, setForceUpdate] = useState(1);
  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);
  const [hideShowOpen, setHideShowOpen] = useState(false);
  const [clearSelectedRows, setClearSelectedRows] = useState(false);
  const [openM, setOpenM] = useState(false);
  const [originalData, setOriginalData] = useState([]);
  const [displayedData, setDisplayedData] = useState([]);
  const [selectedRows, setSelectedRows] = useState([]);
  const [omittedColumns, setOmittedColumns] = useState([]);

  const [serviceClassificationList, setServiceClassificationList] = useState([]);

  const dispatch = useDispatch();

  const { default_login_business_unit_id } = useSelector(
    (state) => state.AuthSlice.userData //sharedServiceTableList
  );
  const { insuranceActiveServicesList, insuranceArchivedServicesList } = useSelector(
    (state) => state.InsuranceSlice //sharedServiceTableList
  );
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

  const handleRowSelected = useCallback((state) => {
    setSelectedRows(state.selectedRows);
  }, []);

  useEffect(() => {
    dispatch(GetClassificationList(default_login_business_unit_id)).then((data) => {
      if (data.payload.data.success) {
        setServiceClassificationList(data.payload.data.data);
      }
    });
  }, []);
  useEffect(() => {
    dispatch(
      SharedServiceTableBU({
        id: default_login_business_unit_id,
        classification_id: [],
        sub_classification_id: [],
        search: '',
        practitioner_id: '',
      })
    ).then((data) => {
      if (data.payload.data.success) {
        const newData = data.payload.data.data;
        setOriginalData(newData);
        setDisplayedData(newData);
      }
    });
    dispatch(BUServiceClassification());
  }, [page1, rowsPerPage1]);

  const columns = [
    {
      title: 'Code',
      hideShowValue: 'code',
      value: 'code',
    },
    {
      title: 'Nphies Code',
      hideShowValue: 'nphies_code',
      value: 'nphies_code',
    },
    {
      title: 'Description',
      hideShowValue: 'description',
      value: 'description',
    },
    {
      title: 'Service Type',
      hideShowValue: 'service_type',
      value: 'service_type',
    },
    {
      title: 'Classification',
      hideShowValue: 'classification',
      value: 'classification',
    },
    {
      title: 'Sub Classification',
      hideShowValue: 'sub_classification',
      value: 'sub_classification',
    },
    {
      title: 'Price',
      hideShowValue: 'price',
      value: 'price',
    },
    {
      title: 'Service Type',
      hideShowValue: 'service_type',
      value: 'service_type',
    },
    {
      title: 'Service Duration',
      hideShowValue: 'service_duration',
      value: 'service_duration',
    },
    {
      title: 'Max Discount',
      hideShowValue: 'max_discount',
      value: 'max_discount',
    },
    {
      title: 'Max Discount Amount',
      hideShowValue: 'max_discount_amount',
      value: 'max_discount_amount',
    },
    {
      title: 'Net amount',
      hideShowValue: 'net_amount',
      value: 'net_amount',
    },
  ];

  if (!localStorage.getItem('insuranceServiceAssignTable')) {
    const obj = {};

    columns.map(({ hideShowValue }) => {
      obj[hideShowValue] = true;
    });

    localStorage.setItem('insuranceServiceAssignTable', JSON.stringify(obj));
  }

  const isShowColumn = (val) => {
    const obj = JSON.parse(localStorage.getItem('insuranceServiceAssignTable'));
    return obj[val];
  };

  const tableColumns = [
    {
      name: 'Code',
      hideShowValue: 'code',
      sortable: false,
      omit: !isShowColumn('code'),
      cell: (row) => row?.code || '-',
      width: 20,
    },
    {
      name: 'Nphies Code',
      hideShowValue: 'nphies_code',
      sortable: false,
      omit: !isShowColumn('nphies_code'),
      cell: (row) => row?.nphies_code || '-',
    },
    {
      name: 'Description',
      hideShowValue: 'description',
      sortable: false,
      omit: !isShowColumn('description'),
      cell: (row) => row[i18next.dir() === 'ltr' ? 'english_description' : 'arabic_description'] || '-',
    },
    {
      name: 'Service Type',
      hideShowValue: 'service_type',
      sortable: false,
      omit: !isShowColumn('service_type'),
      cell: (row) => row?.service_type || '-',
    },
    {
      name: 'Classification',
      hideShowValue: 'classification',
      sortable: false,
      omit: !isShowColumn('classification'),
      cell: (row) => (row?.classification_information && row?.classification_information?.name) || '-',
    },
    {
      name: 'sub Classification',
      hideShowValue: 'sub_classification',
      sortable: false,
      omit: !isShowColumn('sub_classification'),
      cell: (row) => (row?.sub_classification_information && row?.sub_classification_information?.name) || '-',
    },
    {
      name: 'Price',
      hideShowValue: 'price',
      sortable: false,
      omit: !isShowColumn('price'),
      cell: (row) => (row?.price && row?.price?.toString()?.replace(/(?<=\d)(?=(\d{3})+(\.\d+)?$)/g, ',')) || '-',
    },
    {
      name: 'Max Discount',
      hideShowValue: 'max_discount',
      sortable: false,
      omit: !isShowColumn('max_discount'),
      cell: (row) => row?.max_discount || '0',
    },
    {
      name: 'Max Discount Amount',
      hideShowValue: 'max_discount_amount',
      sortable: false,
      omit: !isShowColumn('max_discount_amount'),
      cell: (row) => row?.max_discount_amount || '0',
    },
    {
      name: 'Net amount',
      hideShowValue: 'net_amount',
      sortable: false,
      omit: !isShowColumn('net_amount'),
      cell: (row) =>
        (row?.net_amount && row?.net_amount?.toString().replace(/(?<=\d)(?=(\d{3})+(\.\d+)?$)/g, ',')) || '-',
    },
    {
      name: 'Service Type',
      hideShowValue: 'service_type',
      sortable: false,
      omit: !isShowColumn('service_type'),
      cell: (row) => row?.service_type || '-',
    },
    {
      name: 'Service Duration',
      hideShowValue: 'service_duration',
      sortable: false,
      omit: !isShowColumn('service_duration'),
      cell: (row) => row?.service_duration || '-',
    },
    {
      name: (
        <IconButton
          onClick={() => {
            setHideShowOpen(!hideShowOpen);
            setOpenM(!hideShowOpen);

          }}
        >
          <SettingsIcon />
        </IconButton>
      ),
      cell: (row) => (
        <>
          <AddBoxIcon
            sx={SvgIconStyle}
            onClick={() => {
              handleAddFields([row]);
            }}
          />
        </>
      ),
      allowOverflow: true,
      button: true,
    },
  ];

  useEffect(() => {
    // Form a filter object based on formik.values
    const filters = {
      classification_id: formik.values.classification_id?.classification_information?.id || null,
      sub_classification_id: formik.values.sub_classification_id?.id || null,
      search: formik.values.search || '',
    };

    // Filter the originalData based on formik values
    const filteredList = originalData.filter((item) => {
      const matchClassification =
        filters?.classification_id === null || item?.classification_id === filters?.classification_id;

      const matchSubClassification =
        filters?.sub_classification_id === null ||
        (filters?.classification_id === null
          ? true // If classification is null, consider all sub-classifications
          : item?.sub_classification_id === filters?.sub_classification_id?.toString());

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

  const handleAddFields = (data = []) => {
    const rowsToAdd = [];
    // const addedServices = [...(insuranceActiveServicesList || []), ...(insuranceArchivedServicesList || [])];
    const addedServices = insuranceActiveServicesList;

    for (const item of data && data.length > 0 ? data : selectedRows) {
      const existingRow = addedServices.length > 0 && addedServices?.find((row) => row.code === item.code);

      if (existingRow) {
        toast.warning(`Selected rows with Code :- ${item.code} already exist.`);
      } else {
        const newRow = {
          id: item?.id,
          code: item.code,
          nafis_code: item?.nphies_code,
          // other_code: item?.nphies_code,
          other_code: '',
          english_description: item?.english_description,
          arabic_description: item?.arabic_description,
          service_type: item?.service_type,
          classification_id: item?.classification_information,
          sub_classification_information_id: item?.sub_classification_information,
          price: item?.price,
          discount: item?.discount,
          service_duration: item?.service_duration,
          approval_status: 'No',
          discount_amount: item?.discount_amount?.toString(),
          net_amount: item?.net_amount?.toString(),
          status: 'Active',
          max_discount: item?.max_discount,
          max_discount_amount: item?.max_discount_amount,
        };

        if (item.service_type === "Laboratory") {
          dispatch(labInvestigationServicesListBranch(item?.id))
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                const flattenedData = data?.data?.reduce((acc, labTest) => {
                  const investigations = labTest?.test_investigation.map(investigation => ({
                    ...investigation,
                    lab_test_title: labTest.title,
                    lab_test_id: labTest.lab_test_id,
                  }));
                  return [...acc, ...investigations];
                }, []);
                const newLabRow = {
                  ...newRow,
                  lab_investigation: flattenedData,
                };
                dispatch(
                  handlePayersSelectedServices({
                    check: 'add',
                    selectedItem: newLabRow,
                  })
                );
              }
            });
        } else {
          // rowsToAdd.push(item);
          dispatch(
            handlePayersSelectedServices({
              check: 'add',
              selectedItem: newRow,
            })
          );
        }

      }
    }
    // selectedRows([]);
    setClearSelectedRows(!clearSelectedRows);
  };

  const contextActions = useMemo(
    () => (
      <Button variant="outlined" onClick={handleAddFields} sx={{ textTransform: 'none', mr: '.5rem' }}>
        Assign All ({selectedRows.length || 0})
      </Button>
    ),
    [selectedRows]
  );
  const visibleColumns = tableColumns.filter((column) => !omittedColumns?.includes(column?.name));
  const handleCheckboxChange = (columnName) => {
    // Toggle the visibility of the column
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };
  return (
    <>
      <MuiSideModal title={title} open={open} close={() => close()}>
        <DataTable
          title={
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
          }
          paginationComponent={CustomTablePagination}
          pagination
          // columns={forceUpdate > 0 && tableColumns}
          columns={visibleColumns}
          data={displayedData}
          direction="auto"
          responsive
          subHeaderAlign="right"
          subHeaderWrap
          fixedHeader
          highlightOnHover
          pointerOnHover
          onSelectedRowsChange={handleRowSelected}
          selectableRows
          contextActions={contextActions}
          clearSelectedRows={clearSelectedRows}
          customStyles={customStyles}
        />
      </MuiSideModal>

      <DataTableSettingModal
        open={openM}
        close={() => setOpenM(false)}
        tableColums={tableColumns}
        omittedColumns={omittedColumns}
        preDisabled={['Code', 'Nphies Code', 'Description']}
        handleCheckboxChange={handleCheckboxChange}
      />
      {/* {open && (
        <CustomTableColumnsDialog
          {...{
            columns,
            setOpen: setHideShowOpen,
            open: hideShowOpen,
            localStorageTblName: 'insuranceServiceAssignTable',
            handleColumn: () => setForceUpdate(forceUpdate + 1),
          }}
        />
      )} */}
    </>
  );
};

export default InsuranceServicesModal;
