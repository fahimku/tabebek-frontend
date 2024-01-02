import React, { useEffect, useRef } from 'react';
import AddBoxIcon from '@mui/icons-material/AddBox';
import { Grid, IconButton } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiTextField from '../../../../../../../../components/form/MuiTextField';
import { ApptPackages, SingleBillingPackageServices } from '../../../../config/AppointmentApi';
import { handleBillPackageService, handleConsentApiCall } from '../../../../config/AppointmentSlice';
import DataTable from 'react-data-table-component';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';

const AllPackages = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { control, watch } = useForm({
    defaultValues: {
      search: '',
    },
  });
  const { billServicePackagesList, appointmentData, aptUniqueId } = useSelector((state) => state.AppointmentSlice);
  const { userData } = useSelector((state) => state.AuthSlice);
  // console.log(billServicePackagesList);

  const body = {
    buId: userData?.default_login_business_unit_id,
    obj: {
      search: '',
      classification_id: '',
      sub_classification_id: '',
      practitioner_id: appointmentData?.staff_id?.id,
      unique_id: aptUniqueId,
      gender: appointmentData?.patient_id?.gender || '',
    },
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    dispatch(ApptPackages(body));
  }, []);

  const handleAdd = (item) => {
    dispatch(handleConsentApiCall(false));
    const body = {
      practitioner_id: appointmentData?.staff_id?.id,
      package_id: item.id,
    };
    dispatch(SingleBillingPackageServices(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          dispatch(
            handleBillPackageService({
              check: 'addPackage',
              item,
            })
          );
        }
      });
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
      cell: (row) => (
        <IconButton onClick={() => handleAdd(row)}>
          <AddBoxIcon />
        </IconButton>
      ),
      allowOverflow: true,
      button: true,
    },
  ];

  const filters = (
    <Grid container spacing={2} marginTop>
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
    <>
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
    </>
  );
};

export default AllPackages;
