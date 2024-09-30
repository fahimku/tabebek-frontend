import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Grid, IconButton } from '@mui/material';
import AddBoxIcon from '@mui/icons-material/AddBox';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
// import { handleConsentApiCall } from '../../../../config/AppointmentSlice';
import DataTable from 'react-data-table-component';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import MuiTextField from 'src/components/form/MuiTextField';
import { ApptAssignedServices } from '../../config/AddUpdateApptApi';
import { handleBillPackageService } from '../../config/AddUpdateApptSlice';

const AssignedServices = ({ isAdded, c_id }) => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { control, setValue, watch } = useForm({
    defaultValues: {
      search: '',
    },
  });
  const { selectedPatientCredit } = useSelector((state) => state.PatientSlice);
  const { billAssignServicesList, apptModalDetails } = useSelector((state) => state.AddUpdateApptSlice);

  const [list, setList] = useState([]);
  var spId = apptModalDetails?.speciality_id?.sub_specialities;

  const fetchList = () => {
    const body = {
      specialty_id: [apptModalDetails?.speciality_id?.id],
      sub_specialty_id: spId?.length > 0 ? [spId[0]?.id] : '',
      practitioner_id: [apptModalDetails?.staff_id?.id],
      unique_id: '',
      is_group: false,
    };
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
    isAdded(true);
    dispatch(
      handleBillPackageService({
        check: 'addService',
        item,
        bill_type: 'Cash',
      })
    );
    dispatch(
      handleBillPackageService({
        check: 'calc',
        c_id: c_id,
        coInsMax: selectedPatientCredit?.maximum_payable || 0,
        coInsPatientShare: selectedPatientCredit?.patient_share || 0,
      })
    );
  };

  const tableColums = [
    {
      name: t('code'),
      sortable: false,
      grow: '0',
      selector: (row) => `SER - ${row?.code}` || '',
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
