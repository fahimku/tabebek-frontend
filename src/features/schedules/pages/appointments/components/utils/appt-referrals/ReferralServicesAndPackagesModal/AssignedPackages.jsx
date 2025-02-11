import React, { useCallback, useEffect, useRef, useState } from 'react';
import AddBoxIcon from '@mui/icons-material/AddBox';
import { Grid, IconButton } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';

import {
  ApptAssignedPackages,
  SingleBillingPackageServices,
} from 'src/features/schedules/pages/appointments/config/AppointmentApi';
import { handleConsentApiCall } from 'src/features/schedules/pages/appointments/config/AppointmentSlice';
import DataTable from 'react-data-table-component';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import { handleReferralServicesAndPackagesApt } from 'src/features/schedules/pages/appointments/config/AppointmentSlice';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import i18n from 'src/i18n/i18n';

const AssignedPackages = ({ isAdded, watch }) => {
  const dispatch = useDispatch();
  const fetchRef = useRef();
  const { control, setValue } = useForm({
    defaultValues: {
      search: '',
    },
  });
  const { billAssignPackagesList } = useSelector((state) => state.AppointmentSlice);
  const { SingleAptClinicObj } = useSelector((state) => state.ClinicalSlice);

  const [list, setList] = useState([]);

  const body = {
    specialty_id: [watch('speciality_id')?.id] || "",
    sub_specialty_id:[ watch('sub_speciality_id')?.id] || "",
    practitioner_id: [watch('staff_id')?.id] || "",
    gender: watch('patient_id')?.gender || '',
    is_group: false,
    // unique_id: aptUniqueId,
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
    dispatch(handleConsentApiCall(false));
    isAdded(true);
    const body = {
      practitioner_id: watch('staff_id')?.id,
      package_id: item.id,
    };

    dispatch(SingleBillingPackageServices(body))
      .unwrap()
      .then((data) => {
        dispatch(
          handleReferralServicesAndPackagesApt({
            item: { type: 'Package', services: data?.data?.data || [], ...item },
            listType: 'Package',
            check: 'addPackage',
          })
        );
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
