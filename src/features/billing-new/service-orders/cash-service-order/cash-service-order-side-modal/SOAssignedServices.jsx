import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Grid, IconButton } from '@mui/material';
import AddBoxIcon from '@mui/icons-material/AddBox';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import DataTable from 'react-data-table-component';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { handleSOSelectedItems, handleServiceOrderStatus } from '../../config/ServiceOrderSlice';
import MuiTextField from 'src/components/form/MuiTextField';
import { ApptAssignedServices } from 'src/features/schedules/pages/appointments/config/AppointmentApi';

const AssignedServices = ({ valueChange }) => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { control, setValue, watch } = useForm({
    defaultValues: {
      search: '',
    },
  });
  const { billAssignServicesList } = useSelector((state) => state.AppointmentSlice);
  const { fetchObj } = useSelector((state) => state.ServiceOrderSlice);

  const [list, setList] = useState([]);
  // console.log(fetchObj);

  const body = {
    specialty_id: fetchObj?.specialty_id?.id,
    sub_specialty_id: fetchObj?.sub_specialty_id?.id,
    practitioner_id: fetchObj?.staff_id?.id,
    unique_id: '',
  };

  const fetchList = () => {
    dispatch(ApptAssignedServices(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setList(data?.data);
          setValue('search', '');
          // if (data?.allow_service && data?.allow_package) {
          //   valueChange(2);
          // }
        }
      });
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    fetchList();
  }, []);

  const handleAdd = (item) => {
    dispatch(handleServiceOrderStatus(true));
    dispatch(
      handleSOSelectedItems({
        check: 'addService',
        item,
      })
    );
    dispatch(
      handleSOSelectedItems({
        check: 'calc',
        c_id: fetchObj?.patient_id?.country_id,
      })
    );
  };

  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      grow: '0',
      selector: (row) => `SER - ${row?.code}` || '',
    },
    {
      name: 'Desc.',
      sortable: false,
      grow: '3',
      cell: (row) => <CustomTableCell value={row?.english_description} />,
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
