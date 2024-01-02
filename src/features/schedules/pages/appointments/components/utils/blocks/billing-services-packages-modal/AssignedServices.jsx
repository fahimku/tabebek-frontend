import React, { useEffect, useRef } from 'react';
import { Grid, IconButton } from '@mui/material';
import AddBoxIcon from '@mui/icons-material/AddBox';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiTextField from '../../../../../../../../components/form/MuiTextField';
import { ApptAssignedServices } from '../../../../config/AppointmentApi';
import { handleBillPackageService, handleConsentApiCall } from '../../../../config/AppointmentSlice';
import DataTable from 'react-data-table-component';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';

const AssignedServices = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { control, watch } = useForm({
    defaultValues: {
      search: '',
    },
  });
  const { billServicePackagesList, appointmentData, aptUniqueId } = useSelector((state) => state.AppointmentSlice);

  const body = {
    specialty_id: appointmentData?.specialty_id,
    sub_specialty_id: appointmentData?.sub_specialty_id,
    practitioner_id: appointmentData?.staff_id?.id,
    unique_id: aptUniqueId,
  };

  const fetchList = () => {
    dispatch(ApptAssignedServices(body));
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    fetchList();
  }, []);

  const handleAdd = (item) => {
    dispatch(handleConsentApiCall(false));
    dispatch(
      handleBillPackageService({
        check: 'addService',
        item,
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
      name: 'Description',
      sortable: false,
      selector: (row) => row?.english_description || '',
    },
    {
      name: 'Price',
      sortable: false,
      selector: (row) => row?.price || 0,
    },
    {
      name: 'Net Amount',
      sortable: false,
      selector: (row) => row?.net_amount || 0,
    },
    {
      name: 'Action',
      cell: (row, index) => (
        <IconButton onClick={() => handleAdd(row)}>
          <AddBoxIcon />
        </IconButton>
      ),
      allowOverflow: true,
      button: true,
    },
  ];

  const filters = (
    <Grid container spacing={2} marginTop component="form" noValidate>
      <Grid item xs={12}>
        <MuiTextField
          name="search"
          label={t('Search')}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
    </Grid>
  );

  var filterList = billServicePackagesList?.data
    ?.filter((item) => {
      if (watch('search') === '') {
        return item;
      } else if (item?.code?.toString()?.toLowerCase().includes(watch('search')?.toString()?.toLowerCase())) {
        return item;
      }
    })
    .map((i) => i);

  return (
    <DataTable
      title={filters}
      columns={tableColums}
      data={filterList}
      pagination
      paginationComponent={CustomTablePagination}
      direction="auto"
      responsive
      subHeaderAlign="right"
      fixedHeader
      highlightOnHover
      pointerOnHover
      customStyles={customStyles}
    />
  );
};

export default AssignedServices;
