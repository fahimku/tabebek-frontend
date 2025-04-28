import React, { useCallback, useEffect, useRef, useState } from 'react';
import AddBoxIcon from '@mui/icons-material/AddBox';
import { Grid, IconButton } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import DataTable from 'react-data-table-component';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { ApptAssignedPackages, SingleServiceFromPackage } from '../../config/AddUpdateApptApi';
import { handleBillPackageService } from '../../config/AddUpdateApptSlice';

const AssignedPackages = ({ isAdded, apptRelatedObj }) => {
  const dispatch = useDispatch();
  const fetchRef = useRef();
  const { control, setValue } = useForm({
    defaultValues: {
      search: '',
    },
  });
  const { selectedPatientCredit } = useSelector((state) => state.PatientSlice);
  const { billAssignPackagesList } = useSelector((state) => state.AddUpdateApptSlice);

  const [list, setList] = useState([]);

  const body = {
    gender: apptRelatedObj?.pObj?.gender || '',
    specialty_id: [apptRelatedObj?.spID],
    sub_specialty_id: [apptRelatedObj?.subSpId],
    practitioner_id: [apptRelatedObj?.staffId],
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
      practitioner_id: apptRelatedObj?.staffId,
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
            pType: apptRelatedObj?.pType,
            pIDType: apptRelatedObj?.pObj?.id_type,
            coInsMax: 0,
            coInsPatientShare: 0,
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
        paginationComponent={DataTablePagination}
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
