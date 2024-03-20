import React, { useCallback, useEffect, useRef, useState } from 'react';
import AddBoxIcon from '@mui/icons-material/AddBox';
import { Grid, IconButton } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import DataTable from 'react-data-table-component';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import MuiTextField from 'src/components/form/MuiTextField';
import {
  ApptAssignedPackages,
  SingleBillingPackageServices,
} from 'src/features/schedules/pages/appointments/config/AppointmentApi';
import { handleSOSelectedItems, handleServiceOrderStatus } from '../../config/ServiceOrderSlice';

const AssignedPackages = ({ c_id }) => {
  const dispatch = useDispatch();
  const fetchRef = useRef();
  const { control, setValue } = useForm({
    defaultValues: {
      search: '',
    },
  });
  const { billAssignPackagesList } = useSelector((state) => state.AppointmentSlice);
  const { fetchObj } = useSelector((state) => state.ServiceOrderSlice);

  const [list, setList] = useState([]);

  const body = {
    gender: fetchObj?.patient_id?.gender || '',
    specialty_id: fetchObj?.specialty_id,
    sub_specialty_id: fetchObj?.sub_specialty_id,
    practitioner_id: fetchObj?.staff_id?.id,
    unique_id: '',
  };

  const fetchList = () => {
    dispatch(ApptAssignedPackages(body))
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
    dispatch(handleServiceOrderStatus(true));
    const body = {
      // patient_id: fetchObj?.patient_id,
      // bill_type: fetchObj?.patient_type,
      practitioner_id: fetchObj?.staff_id?.id,
      package_id: item.id,
    };
    dispatch(SingleBillingPackageServices(body))
      .unwrap()
      .then(({ data }) => {
        if (!data?.success) console.log('something went wrong');
        else {
          dispatch(
            handleSOSelectedItems({
              check: 'addPackage',
              item,
              packageServices: data?.data,
            })
          );

          dispatch(
            handleSOSelectedItems({
              check: 'calc',
              c_id,
            })
          );
        }
      });
  };

  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      grow: '0',
      selector: (row) => `PKG - ${row?.code}` || '',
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
    // {
    //   name: 'Net Amount',
    //   sortable: false,
    //   selector: (row) => row?.net_amount || 0,
    // },
    {
      name: 'Action',
      cell: (row) => (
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
      var filterList = billAssignPackagesList?.data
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
    <>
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
    </>
  );
};

export default AssignedPackages;
