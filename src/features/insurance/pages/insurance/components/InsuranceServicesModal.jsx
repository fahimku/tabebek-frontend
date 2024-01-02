import React, { useCallback, useEffect, useMemo, useState } from 'react';
import i18next, { t } from 'i18next';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import MuiSideModal from '../../../../../components/ui/MuiSideModal';
import AddBoxIcon from '@mui/icons-material/AddBox';
import { Autocomplete, Box, Button, Grid, TextField } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import {
  BUServiceClassification,
  BUServiceSubClassification,
  SharedServiceTable,
} from '../../../../Inventory/pages/services/config/ServicesApi';
import { SvgIconStyle } from '../../../../../services/shared/sharedStyle';
import { handlePackageSingleServices } from '../../../../Inventory/pages/packages/config/PackagesSlice';
import { HandleInsuranceActiveServicesList } from '../config/InsuranceSlice';
import { SharedServiceTableBU } from '../config/InsuranceApi';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import { StyledDataTable } from 'src/services/shared/sharedStyle';
import DataTable from 'react-data-table-component';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';

const InsuranceServicesModal = ({ type, title, open, close }) => {
  const dispatch = useDispatch();
  const { serviceClassificationList, serviceSubClassificationList } = useSelector(
    (state) => state.ServiceSlice //sharedServiceTableList
  );
  const { default_login_business_unit_id } = useSelector(
    (state) => state.AuthSlice.userData //sharedServiceTableList
  );

  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);
  const [originalData, setOriginalData] = useState([]);
  const [displayedData, setDisplayedData] = useState([]);

  const [selectedRows, setSelectedRows] = useState([]);

  const validationSchema = Yup.object().shape({
    search: Yup.string().optional(),
    classification_id: Yup.object().optional(),
    sub_classification_id: Yup.object().optional(),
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

  const resetFilters = () => {
    formik.setValues({
      search: '',
      classification_id: null,
      sub_classification_id: null,
    });
  };

  const handleRowSelected = useCallback((state) => {
    setSelectedRows(state.selectedRows);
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

  const tableColumns = [
    {
      name: 'Code',
      sortable: false,
      cell: (row) => row?.code || '-',
    },
    {
      name: 'Nphies Code',
      sortable: false,
      cell: (row) => row?.nphies_code || '-',
    },
    {
      name: 'Description',
      sortable: false,
      cell: (row) => row[i18next.dir() === 'ltr' ? 'english_description' : 'arabic_description'] || '-',
    },
    {
      name: 'Classification',
      sortable: false,
      cell: (row) => (row?.classification_information && row?.classification_information?.name) || '-',
    },
    {
      name: 'Price',
      sortable: false,
      cell: (row) => (row?.price && row?.price?.toString()?.replace(/(?<=\d)(?=(\d{3})+(\.\d+)?$)/g, ',')) || '-',
    },
    {
      name: 'Net amount',
      sortable: false,
      cell: (row) =>
        (row?.net_amount && row?.net_amount?.toString().replace(/(?<=\d)(?=(\d{3})+(\.\d+)?$)/g, ',')) || '-',
    },
    {
      name: 'Action',
      cell: (row, index) => (
        <>
          <AddBoxIcon
            sx={SvgIconStyle}
            onClick={() => {
              if (type === 'service') {
                dispatch(
                  HandleInsuranceActiveServicesList({
                    check: 'add',
                    item,
                  })
                );
              } else if (type === 'package') {
                dispatch(
                  handlePackageSingleServices({
                    check: 'add',
                    item,
                  })
                );
              }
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
      classification_id: formik.values.classification_id?.id || null,
      sub_classification_id: formik.values.sub_classification_id?.id || null,
      search: formik.values.search || '',
    };

    // Filter the originalData based on formik values
    const filteredList = originalData.filter((item) => {
      const matchClassification =
        filters?.classification_id === null || item?.classification_id === filters?.classification_id;
      const matchSubClassification =
        filters?.sub_classification_id === null || item?.sub_classification_id === filters?.sub_classification_id;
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

  const contextActions = useMemo(
    () => (
      <Box sx={{ width: '10rem' }}>
        <Button variant="outlined" onClick={() => console.log('helo working ')}>
          Assign All
        </Button>
      </Box>
    ),
    []
  );
  return (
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
                getOptionLabel={(option) => option.name || ''}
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
                options={serviceSubClassificationList}
                getOptionLabel={(option) => option.name || ''}
                size="small"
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
        columns={tableColumns}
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

export default InsuranceServicesModal;
