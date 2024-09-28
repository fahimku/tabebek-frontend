import React, { useCallback, useEffect, useRef, useState } from 'react';
import AddBoxIcon from '@mui/icons-material/AddBox';
import { Grid, IconButton } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
// import {  handleConsentApiCall } from '../../../../config/AppointmentSlice';
import DataTable from 'react-data-table-component';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { ApptAssignedPackages, SingleServiceFromPackage } from '../../config/AddUpdateApptApi';
import { handleBillPackageService } from '../../config/AddUpdateApptSlice';

const AssignedPackages = ({ isAdded, c_id }) => {
  const dispatch = useDispatch();
  const fetchRef = useRef();
  const { control, setValue } = useForm({
    defaultValues: {
      search: '',
    },
  });
  const { selectedPatientCredit } = useSelector((state) => state.PatientSlice);
  const { apptModalDetails, billAssignPackagesList } = useSelector((state) => state.AddUpdateApptSlice);
  var spId = apptModalDetails?.speciality_id?.sub_specialities;
  // console.log(billAssignPackagesList);

  const [list, setList] = useState([]);

  const body = {
    gender: apptModalDetails?.patient_id?.gender || '',
    specialty_id: [apptModalDetails?.speciality_id?.id],
    sub_specialty_id: spId?.length > 0 ? [spId[0]?.id] : '',
    practitioner_id: [apptModalDetails?.staff_id?.id],
    unique_id: '',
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
    // dispatch(handleConsentApiCall(false));
    isAdded(true);
    const body = {
      practitioner_id: apptModalDetails?.staff_id?.id,
      package_id: item?.id,
    };
    dispatch(SingleServiceFromPackage(body))
      .unwrap()
      .then(({ data }) => {
        dispatch(
          handleBillPackageService({
            check: 'addPackage',
            item,
            packageServices: data?.data,
            bill_type: 'Cash',
          })
        );
        dispatch(
          handleBillPackageService({
            check: 'calc',
            c_id: c_id,
            coInsMax: selectedPatientCredit?.maximum_payable,
            coInsPatientShare: selectedPatientCredit?.patient_share,
          })
        );
      });
  };

  const tableColums = [
    {
      name: t('code'),
      sortable: false,
      grow: '0',
      selector: (row) => `PKG - ${row?.code}` || '',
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
    // {
    //   name: 'Net Amount',
    //   sortable: false,
    //   selector: (row) => row?.net_amount || 0,
    // },
    {
      name: t('action'),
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
