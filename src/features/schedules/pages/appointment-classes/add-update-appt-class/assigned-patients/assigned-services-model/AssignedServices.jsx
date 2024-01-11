import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Button, Grid, IconButton } from '@mui/material';
import AddBoxIcon from '@mui/icons-material/AddBox';
import { t } from 'i18next';
import DataTable from 'react-data-table-component';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
// import { ApptAssignedServices } from '../../../../config/AppointmentApi';
// import { handleBillPackageService, handleConsentApiCall } from '../../../../config/AppointmentSlice';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import { ClassAssignedServices } from '../../../config/ApptClassApi';
import { handleAddGlobalServices, handleAddPatientServices } from '../../../config/ApptClassSlice';
import { toast } from 'react-toastify';
import i18n from 'src/i18n/i18n';

const AssignedServices = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { control, setValue, watch } = useForm({
    defaultValues: {
      search: '',
    },
  });
  const { clsServicesApiCallingObj, singlePatientObj, assignPatientJson, isOpenServiceModel } = useSelector(
    ({ ApptClassSlice }) => ApptClassSlice
  );

  const [list, setList] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [selectedRows, setSelectedRows] = useState([]);

  // console.log('clsServicesApiCallingObj', clsServicesApiCallingObj);

  const body = {
    specialty_id: clsServicesApiCallingObj?.specialty_id,
    sub_specialty_id: clsServicesApiCallingObj?.sub_speciality_id,
    practitioner_id: clsServicesApiCallingObj?.practitioner_id,
    // unique_id: aptUniqueId,
  };

  const fetchList = () => {
    if (clsServicesApiCallingObj?.practitioner_id) {
      dispatch(ClassAssignedServices(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setList(data?.data);
            setFilteredData(data?.data); // Initialize filteredData with the full data
            setValue('search', '');
          }
        });
    }
  };
  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    fetchList();
  }, []);

  const handleAddData = (data = selectedRows) => {
    if (isOpenServiceModel.isForGlobal) {
      return dispatch(
        handleAddGlobalServices({
          data,
        })
      );
    }
    dispatch(
      handleAddPatientServices({
        pId: singlePatientObj?.patientData?.id,
        data,
      })
    );
  };

  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      selector: (row) => row?.code || '',
    },
    {
      name: 'Nphies Code',
      sortable: false,
      selector: (row) => row?.nphies_code || '',
    },
    {
      name: 'Description',
      sortable: false,
      selector: (row) => row[i18n.dir() === 'ltr' ? 'english_description' : 'arabic_description'] || '',
    },
    {
      name: 'Price',
      sortable: false,
      selector: (row) => row?.price || 0,
    },
    {
      name: 'Discount Amount',
      sortable: false,
      selector: (row) => row?.discount_amount || 0,
    },
    {
      name: 'Net Amount',
      sortable: false,
      selector: (row) => row?.net_amount || 0,
    },
    {
      name: 'Action',
      cell: (row, index) => (
        <IconButton onClick={() => handleAddData([row])}>
          <AddBoxIcon />
        </IconButton>
      ),
      allowOverflow: true,
      button: true,
    },
  ];

  const handleSearch = useCallback(
    (newValue) => {
      const filterList = list
        ?.filter((item) => {
          if (!newValue) {
            return item;
          } else if (
            item?.code?.toString().toLowerCase().includes(newValue.toString().toLowerCase()) ||
            item?.nphies_code?.toString().toLowerCase().includes(newValue.toString().toLowerCase()) ||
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
    [list]
  );

  const filters = (
    <Grid container spacing={2} marginTop component="form" noValidate>
      <Grid item xs={12}>
        <MuiTextField
          name="search"
          label={t('Search')}
          changehandler={(newValue) => handleSearch(newValue)}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
    </Grid>
  );

  const handleRowSelected = useCallback((state) => {
    setSelectedRows(state.selectedRows);
  }, []);

  const contextActions = useMemo(
    () => (
      <Button variant="outlined" onClick={() => handleAddData()} sx={{ textTransform: 'none', mr: '.5rem' }}>
        Assign All ({selectedRows.length || 0})
      </Button>
    ),
    [selectedRows]
  );
  return (
    <DataTable
      title={filters}
      columns={tableColums}
      data={filteredData}
      pagination
      paginationComponent={CustomTablePagination}
      direction="auto"
      responsive
      subHeaderAlign="right"
      fixedHeader
      highlightOnHover
      pointerOnHover
      customStyles={customStyles}
      selectableRows
      onSelectedRowsChange={handleRowSelected}
      contextActions={contextActions}
    />
  );
};

export default AssignedServices;
