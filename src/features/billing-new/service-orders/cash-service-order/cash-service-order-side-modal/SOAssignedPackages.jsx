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
import { handleServiceOrderStatus } from '../../config/ServiceOrderSlice';
import { handleCashMultiStaffServices, handleSOSelectedItems } from '../config/CashServiceOrderSlice';

const AssignedPackages = ({ doctorList, mainArrIndex = 0 }) => {
  const dispatch = useDispatch();
  const fetchRef = useRef();
  const { control, setValue } = useForm({
    defaultValues: {
      search: '',
    },
  });
  const { billAssignPackagesList } = useSelector((state) => state.AppointmentSlice);
  const { soPatient } = useSelector((state) => state.ServiceOrderSlice);

  const [list, setList] = useState([]);

  const fetchList = () => {
    var spArr = [];
    var subSpArr = [];
    var docArr = [];

    doctorList?.map((i) => {
      docArr.push(i?.staff_id?.id);
      spArr.push(i?.specialty_id?.id);
      subSpArr.push(i?.sub_specialty_id?.id);
    });

    const body = {
      gender: soPatient?.patient_id?.gender || '',
      specialty_id: spArr,
      sub_specialty_id: subSpArr,
      practitioner_id: docArr,
      unique_id: '',
      is_group: soPatient?.is_group,
    };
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

  const isSingleSO = (item, packageServices) => {
    dispatch(
      handleSOSelectedItems({
        check: 'addPackage',
        item,
        packageServices,
      })
    );

    dispatch(
      handleSOSelectedItems({
        check: 'calc',
        c_id: soPatient?.patient_id?.country_id,
      })
    );
  };

  const isGroupSO = () => {};

  const isMultipleSO = (newValue, packageServices) => {
    dispatch(
      handleCashMultiStaffServices({
        check: 'ADD_PACKAGE',
        newValue,
        index: mainArrIndex,
        packageServices,
      })
    );
    dispatch(
      handleCashMultiStaffServices({
        check: 'CASH_MULTI_CALC',
        c_id: soPatient?.patient_id?.country_id,
        isDamt: false,
      })
    );
  };

  const handleAdd = (item) => {
    dispatch(handleServiceOrderStatus(true));
    const body = {
      practitioner_id: item?.user_id,
      package_id: item.id,
    };
    dispatch(SingleBillingPackageServices(body))
      .unwrap()
      .then(({ data }) => {
        if (!data?.success) console.log('something went wrong');
        else {
          // if (soPatient?.is_group) isGroupSO(item);
          if (soPatient?.is_multiple) isMultipleSO(item, data?.data);
          else isSingleSO(item, data?.data);
        }
      });
  };

  const tableColums = [
    {
      name: t('code'),
      sortable: false,
      grow: '0',
      selector: (row) => `${t('pkg')} - ${row?.code}` || '',
    },
    {
      name: t('desc'),
      sortable: false,
      grow: '3',
      cell: (row) => <CustomTableCell value={row?.english_description || ''} />,
      selector: (row) => row?.english_description || '',
    },
    {
      name: t('practitioner'),
      sortable: false,
      cell: (row) => <CustomTableCell value={row?.doctor_name} />,
      selector: (row) => row?.doctor_name || '',
    },
    {
      name: t('price'),
      sortable: false,
      selector: (row) => row?.price || 0,
    },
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
