import React, { useCallback, useEffect, useRef, useState } from 'react';
import AddBoxIcon from '@mui/icons-material/AddBox';
import { Grid, IconButton } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import DataTable from 'react-data-table-component';

import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { GetClassification } from 'src/features/business-unit/business-unit-profile/config/BusinessUnitApi';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import MuiTextField from 'src/components/form/MuiTextField';
import {
  ApptPackages,
  SingleBillingPackageServices,
} from 'src/features/schedules/pages/appointments/config/AppointmentApi';
import { handleServiceOrderStatus } from '../../config/ServiceOrderSlice';
import { handleInsSOItemsWithDocs } from '../config/ServiceOrderInsuranceSlice';

const InsCashPackages = ({ doctorList, mainArrIndex = 0 }) => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { handleSubmit, control, setValue } = useForm({
    defaultValues: {
      search: '',
      classification_id: '',
      sub_classification_id: '',
    },
  });
  const { billAllPackagesList } = useSelector((state) => state.AppointmentSlice);
  const { soPatient } = useSelector((state) => state.ServiceOrderSlice);
  const { userData } = useSelector((state) => state.AuthSlice);
  const { selectedPatientInsurance } = useSelector((state) => state.PatientSlice);
  const { logedinBusinessunitList, } = useSelector((state) => state.HeaderSlice);
  // console.log(billAllPackagesList);

  const [list, setList] = useState([]);
  const [Classff, setClassff] = useState([]);
  const [subClassff, setSubClassff] = useState([]);

  const body = {
    buId: logedinBusinessunitList[0]?.id,
    obj: {
      search: '',
      classification_id: '',
      sub_classification_id: '',
      practitioner_id: doctorList?.map((i) => i?.staff_id?.id),
      gender: soPatient?.patient_id?.gender || '',
      unique_id: '',
      referred_by: soPatient?.patient_id?.referred_by

    },
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    dispatch(GetClassification(logedinBusinessunitList[0]?.id))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setValue('classification_id', null);
          setClassff(data?.data);
        }
      });
    dispatch(ApptPackages(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setList(data?.data);
          setValue('search', '');
        }
      });
  }, []);

  const isSingleSO = (item, packageServices) => {
    dispatch(handleServiceOrderStatus(true));

    dispatch(
      handleInsSOItemsWithDocs({
        check: 'ADD_PACKAGE',
        newValue: item,
        index: mainArrIndex,
        packageServices,
        bill_type: 'Cash',
        type: soPatient?.patient_id?.id_type,
      })
    );

    dispatch(
      handleInsSOItemsWithDocs({
        check: 'INS_MULTI_CALC',
        c_id: soPatient?.patient_id?.country_id,
        coInsMax: selectedPatientInsurance?.coinsurance_maximum,
        coInsPatientShare: selectedPatientInsurance?.coinsurance_patient_share,
        type: soPatient?.patient_id?.id_type
      })
    );
  };

  const isGroupSO = () => { };

  const isMultipleSO = (newValue, packageServices) => {
    // dispatch(
    //   handleCashMultiStaffServices({
    //     check: 'ADD_PACKAGE',
    //     newValue,
    //     index: mainArrIndex,
    //     packageServices,
    //   })
    // );
    // dispatch(
    //   handleCashMultiStaffServices({
    //     check: 'CASH_MULTI_CALC',
    //     c_id: soPatient?.patient_id?.country_id,
    //   })
    // );
  };

  const handleAdd = (item) => {
    dispatch(handleServiceOrderStatus(true));
    const body = {
      practitioner_id: '',
      package_id: item.id,
      referred_by: soPatient?.patient_id?.referred_by

    };
    dispatch(SingleBillingPackageServices(body))
      .unwrap()
      .then(({ data }) => {
        if (!data?.success) console.log('something went wrong');
        else {
          if (soPatient?.so_type === 'Multiple') isMultipleSO(item, data?.data);
          else isSingleSO(item, data?.data);
        }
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
      name: 'Service type',
      sortable: false,
      grow: '3',
      cell: (row) => <CustomTableCell value={row?.service_type} />,
      selector: (row) => row?.service_type || '',
    },
    {
      name: t('price'),
      sortable: false,
      selector: (row) => row?.price || 0,
    },
    // {
    //   name: 'Net Amount',
    //   sortable: false,
    //   selector: (row) => row?.price || 0,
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

  const handleFilter = useCallback(
    (data) => {
      const newArr = billAllPackagesList?.data?.filter((item) => {
        var isSearchCode = item?.code?.toString()?.toLowerCase().includes(data?.search?.toString()?.toLowerCase());
        var isSearchDesc = item?.english_description
          ?.toString()
          ?.toLowerCase()
          .includes(data?.search?.toString()?.toLowerCase());

        var isClasseff = data?.classification_id?.classification_id
          ? item?.classification_id
            ?.toString()
            ?.toLowerCase()
            .includes(data?.classification_id?.classification_id?.toString()?.toLowerCase())
          : true;

        var isSubClasseff = data?.sub_classification_id?.id
          ? item?.sub_classification_id
            ?.toString()
            ?.toLowerCase()
            .includes(data?.sub_classification_id?.id?.toString()?.toLowerCase())
          : true;

        if ((isSearchCode || isSearchDesc) && isClasseff && isSubClasseff) {
          return item;
        }
      });
      setList(newArr);
    },
    [list]
  );

  const filters = (
    <Grid container spacing={2} marginTop component="form" noValidate onSubmit={handleSubmit(handleFilter)}>
      <Grid item xs={12} md={3}>
        <MuiTextField
          name="search"
          label={t('search')}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={3}>
        <MuiAutoComplete
          name="classification_id"
          label={t('classification')}
          control={control}
          list={Classff}
          getOptionLabel={(option) => option?.classification_information?.name || ''}
          changehandler={(data) => {
            setValue('sub_classification_id', data?.sub_classification[0]);
            setSubClassff(data?.sub_classification);
          }}
          // onOpen={() => {
          //   dispatch(GetClassification(logedinBusinessunitList[0]?.id))
          //     .unwrap()
          //     .then(({ data }) => {
          //       if (data?.success) {
          //         setValue('classification_id', null);
          //         setClassff(data?.data);
          //       }
          //     });
          // }}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={3}>
        <MuiAutoComplete
          name="sub_classification_id"
          label={t('sub_classification')}
          control={control}
          list={subClassff}
          getOptionLabel={(option) => option.name || ''}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={2} textAlign="left">
        <MuiSubmitBtn variant="contained" marginLeft="0" text={t('filter')} />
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

export default InsCashPackages;
