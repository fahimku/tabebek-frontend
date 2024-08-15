import React, { useCallback, useEffect, useRef, useState } from 'react';
import AddBoxIcon from '@mui/icons-material/AddBox';
import { Grid, IconButton } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiTextField from '../../../../../../../../components/form/MuiTextField';
import {
  ApptAssignedPackages,
  SingleBillingPackageServices,
} from 'src/features/schedules/pages/appointments/config/AppointmentApi';
import {
  handleBillPackageService,
  handleConsentApiCall,
} from 'src/features/schedules/pages/appointments/config/AppointmentSlice';
import DataTable from 'react-data-table-component';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import {
  handleSelectedServicesAndPackages,
  handleTreatmentSelectedServicesAndPackages,
} from 'src/features/clinical/config/ClinicalSlice';

const AssignedPackages = ({ isAdded }) => {
  const dispatch = useDispatch();
  const fetchRef = useRef();
  const { control, setValue } = useForm({
    defaultValues: {
      search: '',
    },
  });
  const { billAssignPackagesList, aptUniqueId } = useSelector((state) => state.AppointmentSlice);
  const { SingleAptClinicObj } = useSelector((state) => state.ClinicalSlice);

  // console.log(billAssignPackagesList);

  const [list, setList] = useState([]);

  // const body = {
  //   specialty_id: SingleAptClinicObj?.specialty_id,
  //   sub_specialty_id: SingleAptClinicObj?.sub_specialty_id,
  //   practitioner_id: SingleAptClinicObj?.staff_id,
  //   unique_id: aptUniqueId,
  // };

  const body = {
    gender: SingleAptClinicObj?.gender || '',
    specialty_id: SingleAptClinicObj?.specialty_id,
    sub_specialty_id: [SingleAptClinicObj?.sub_specialty_id],
    practitioner_id: [SingleAptClinicObj?.staff_id],
    unique_id: aptUniqueId,
    is_group: false,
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
      // patient_id: SingleAptClinicObj?.patient_id,
      // bill_type: SingleAptClinicObj?.patient_type,
      practitioner_id: SingleAptClinicObj?.staff_id,
      package_id: item.id,
    };
    dispatch(SingleBillingPackageServices(body))
      .unwrap()
      .then((data) => {
        dispatch(
          handleTreatmentSelectedServicesAndPackages({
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
