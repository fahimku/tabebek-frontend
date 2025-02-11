import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Grid, IconButton } from '@mui/material';
import AddBoxIcon from '@mui/icons-material/AddBox';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';

import { ApptAssignedServices } from 'src/features/schedules/pages/appointments/config/AppointmentApi';
import DataTable from 'react-data-table-component';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import { handleReferralServicesAndPackagesApt } from 'src/features/schedules/pages/appointments/config/AppointmentSlice';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import i18n from 'src/i18n/i18n';

const AssignedServices = ({ setModelData, watch }) => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { control, setValue } = useForm({
    defaultValues: {
      search: '',
    },
  });
  const { billAssignServicesList, aptUniqueId } = useSelector((state) => state.AppointmentSlice);

  const [list, setList] = useState([]);

  const body = {
    specialty_id: [watch('speciality_id')?.id] || "",
    sub_specialty_id: [watch('sub_speciality_id')?.id] || "",
    practitioner_id: [watch('staff_id')?.id] || "",
    is_group: false,
    // unique_id: aptUniqueId,
  };

  const fetchList = () => {
    dispatch(ApptAssignedServices(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setList(data?.data);
          setModelData(data);
          setValue('search', '');
        }
      });
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    fetchList();
  }, []);

  const handleAdd = (listType, item) => {
    dispatch(
      handleReferralServicesAndPackagesApt({
        check: 'addService',
        item: { type: 'Service', ...item },
        listType,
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
      selector: (row) => row[i18n.dir() === 'ltr' ? 'english_description' : 'arabic_description'] || '-',
      cell: (row) => (
        <CustomTableCell value={row[i18n.dir() === 'ltr' ? 'english_description' : 'arabic_description'] || '-'} />
      ),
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
        <IconButton onClick={() => handleAdd('Service', row)}>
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
