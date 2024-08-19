import React, { useCallback, useEffect, useRef, useState } from 'react';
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
import { CustomTableCell } from 'src/components/ui/DataTablePagination';

const AssignedServices = ({ isAdded }) => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { control, setValue, watch } = useForm({
    defaultValues: {
      search: '',
    },
  });
  const { billAssignServicesList, appointmentData, aptUniqueId } = useSelector((state) => state.AppointmentSlice);

  const [list, setList] = useState([]);

  const body = {
    specialty_id: appointmentData?.specialty_id,
    sub_specialty_id: appointmentData?.sub_specialty_id,
    practitioner_id: appointmentData?.staff_id?.id,
    unique_id: aptUniqueId,
  };

  const fetchList = () => {
    dispatch(ApptAssignedServices(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setList(data?.data);
          setValue('search', '');
        }
      });
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    fetchList();
  }, []);

  const handleAdd = (item) => {
    dispatch(handleConsentApiCall(false));
    isAdded(true);
    dispatch(
      handleBillPackageService({
        check: 'addService',
        item,
      })
    );
  };

  const tableColums = [
    {
      name: t('code'),
      sortable: false,
      grow: '0',
      selector: (row) => `${t('ser')} - ${row?.code}` || '',
    },
    {
      name: t('desc'),
      sortable: false,
      grow: '3',
      cell: (row) => <CustomTableCell value={row?.english_description} />,
      selector: (row) => row?.english_description || '',
    },
    {
      name: t('price'),
      sortable: false,
      selector: (row) => row?.price || 0,
    },
    {
      name: t('net_amt'),
      sortable: false,
      selector: (row) => row?.net_amount || 0,
    },
    {
      name: t('action'),
      cell: (row, index) => (
        <IconButton onClick={() => handleAdd(row)}>
          <AddBoxIcon />
        </IconButton>
      ),
      allowOverflow: true,
      button: true,
    },
  ];

  const handleSearch = useCallback(
    (newValue) => {
      var filterList = billAssignServicesList?.data
        ?.filter((item) => {
          if (newValue === '') {
            return item;
          } else if (item?.code?.toString()?.toLowerCase().includes(newValue?.toString()?.toLowerCase())) {
            return item;
          }
        })
        .map((i) => i);
      setList(filterList);
    },
    [list]
  );

  const filters = (
    <Grid container spacing={2} marginTop component="form" noValidate>
      <Grid item xs={12}>
        <MuiTextField
          name="search"
          label={t('search')}
          changehandler={(newValue) => handleSearch(newValue)}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
    </Grid>
  );

  return (
    <DataTable
      title={filters}
      columns={tableColums}
      data={list}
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
