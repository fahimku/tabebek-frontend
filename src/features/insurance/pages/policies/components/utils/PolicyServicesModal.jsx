import React, { useCallback, useEffect, useMemo, useState } from 'react';
import MuiSideModal from '../../../../../../components/ui/MuiSideModal';
import AddBoxIcon from '@mui/icons-material/AddBox';
import { Grid, TableCell, TableRow } from '@mui/material';
import i18next, { t } from 'i18next';
import MuiTextField from '../../../../../../components/form/MuiTextField';
import MuiAutoComplete from '../../../../../../components/form/MuiAutoComplete';
import { useDispatch, useSelector } from 'react-redux';
import { BUServiceSubClassification } from '../../../../../Inventory/pages/services/config/ServicesApi';
import MuiSubmitBtn from '../../../../../../components/form/MuiSubmitBtn';
import NoData from '../../../../../../components/ui/NoData';
import MuiPagination from '../../../../../../components/form/MuiPagination';
import MuiTable from '../../../../../../components/ui/MuiTable';
import { SvgIconStyle } from '../../../../../../services/shared/sharedStyle';
import { HandlePolicyServices } from '../../config/PolicySlice';
import { useParams } from 'react-router-dom';
import { PolicyAllServices, PolicyAllServicesSelect } from '../../config/PolicyApi';
import CustomTablePagination from 'src/features/billing-new/invoices/invoice-table/CustomTablePagination';

import DataTable from 'react-data-table-component';
import { Autocomplete, Button, TextField, IconButton } from '@mui/material';
import { toast } from 'react-toastify';
import { useFormik } from 'formik';
import * as Yup from 'yup';
// import AddBoxIcon from '@mui/icons-material/AddBox';
// import { BUServiceClassification } from '../../../../Inventory/pages/services/config/ServicesApi';
// import { SvgIconStyle } from '../../../../../services/shared/sharedStyle';
// import { SharedServiceTableBU, GetClassificationList } from '../config/InsuranceApi';
// import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
// import MuiSideModal from '../../../../../components/ui/MuiSideModal';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import CustomTableColumnsDialog, { useForceUpdate } from 'src/components/ui/CustomTableColumnsDialog';
import SettingsIcon from '@mui/icons-material/Settings';
import { GetClassificationList } from '../../../insurance/config/InsuranceApi';

const PolicyServicesModal = ({ title, open, close }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  // const { serviceClassificationList, serviceSubClassificationList } = useSelector((state) => state.ServiceSlice);
  const { allServicesList, singlePolicy } = useSelector((state) => state.PolicySlice);
  // console.log(allServicesList);

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [forceUpdate, setForceUpdate] = useState(1);
  const [hideShowOpen, setHideShowOpen] = useState(false);
  const [originalData, setOriginalData] = useState([]);
  const [displayedData, setDisplayedData] = useState([]);
  const [selectedRows, setSelectedRows] = useState([]);
  const [search, setSearch] = useState();
  const [classification, setClassification] = useState({});
  const [subClassification, setsubClassification] = useState({});
  const [classificationName, setClassificationName] = useState('');
  const [subClassificationName, setsubClassificationName] = useState('');
  const [serviceClassificationList, setServiceClassificationList] = useState([]);

  const { default_login_business_unit_id } = useSelector((state) => state.AuthSlice.userData);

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
              dispatch(HandlePolicyServices({ check: 'add', item: row }));
            }}
          />
        </>
      ),
      allowOverflow: true,
      button: true,
    },
  ];

  const body = {
    id: id || singlePolicy?.id,
    obj: {
      classification_id: classification,
      sub_classification_id: subClassification,
      search: search,
      start_point: page,
      limit: rowsPerPage,
      service_type_id: {},
    },
  };

  useEffect(() => {
    if (open) {
      dispatch(PolicyAllServicesSelect(singlePolicy?.data?.insurance_company_id)).then((data) => {
        if (data.payload.data.success) {
          const newData = data.payload.data.data;
          setOriginalData(newData);
          setDisplayedData(newData);
        }
      });
    }
  }, [open]);

  const contextActions = useMemo(
    () => (
      <Button
        variant="outlined"
        onClick={() => {
          const arr = selectedRows;
          arr.map((row) => {
            dispatch(HandlePolicyServices({ check: 'add', item: row }));
          });
          setSelectedRows([]);
        }}
        sx={{ textTransform: 'none', mr: '.5rem' }}
      >
        Assign All ({selectedRows.length || 0})
      </Button>
    ),
    [selectedRows]
  );

  useEffect(() => {
    dispatch(GetClassificationList(default_login_business_unit_id)).then((data) => {
      if (data.payload.data.success) {
        setServiceClassificationList(data.payload.data.data);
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

  return (
    <MuiSideModal title={title} open={open} close={close}>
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
        columns={forceUpdate > 0 && tableColumns}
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
        customStyles={customStyles}
      />
    </MuiSideModal>
  );
};

export default PolicyServicesModal;

const Titles = ['service_code', 'service_description', 'service_type', 'net_price', 'action'];
