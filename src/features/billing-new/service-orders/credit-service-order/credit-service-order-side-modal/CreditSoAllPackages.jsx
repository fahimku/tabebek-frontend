import React, { useCallback, useEffect, useRef, useState } from 'react';
import AddBoxIcon from '@mui/icons-material/AddBox';
import { Grid, IconButton } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import DataTable from 'react-data-table-component';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { GetClassification } from 'src/features/business-unit/business-unit-profile/config/BusinessUnitApi';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import MuiTextField from 'src/components/form/MuiTextField';
import {
  ApptPackages,
  SingleBillingPackageServices,
} from 'src/features/schedules/pages/appointments/config/AppointmentApi';
import { handleServiceOrderStatus } from 'src/features/billing-new/service-orders/config/ServiceOrderSlice';
// import { BranchCreditPackages, branchInsurancePackagesServices } from '../../../config/CreditServiceOrderApi';
import { BranchCreditPackages, branchInsurancePackagesServices } from '../config/CreditServiceOrderApi';
import { handleCreditSOSelectedItems } from '../config/CreditServiceOrderSlice';

const CreditSoAllPackages = ({ mainArrIndex }) => {
  const dispatch = useDispatch();
  const { soPatient } = useSelector((state) => state?.ServiceOrderSlice);

  const fetchRef = useRef(false);
  const { handleSubmit, control, setValue } = useForm({
    defaultValues: {
      search: '',
      classification_id: '',
      sub_classification_id: '',
    },
  });
  const { billAllPackagesList } = useSelector((state) => state.AppointmentSlice);
  const { fetchObj } = useSelector((state) => state.ServiceOrderSlice);
  const { practitionerList } = useSelector((state) => state.CreditServiceOrderSlice);
  const { userData } = useSelector((state) => state.AuthSlice);
  const { selectedPatientCredit } = useSelector((state) => state.PatientSlice);
  // console.log(billAllPackagesList);

  const [list, setList] = useState([]);
  const [Classff, setClassff] = useState([]);
  const [subClassff, setSubClassff] = useState([]);

  const body = {
    business_unit_id: userData?.default_login_business_unit_id,
    credit_id: selectedPatientCredit?.credit_id,
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    dispatch(GetClassification(userData?.default_login_business_unit_id))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setValue('classification_id', null);
          setClassff(data?.data);
        }
      });
    dispatch(BranchCreditPackages(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setList(data?.data);
          setValue('search', '');
        }
      });
  }, []);

  const handleAdd = (item) => {
    dispatch(handleServiceOrderStatus(true));
    const body = {
      approval_status: item.approval_status,
      package_id: item.id,
    };
    dispatch(branchInsurancePackagesServices(body))
      .unwrap()
      .then(({ data }) => {
        if (!data?.success) console.log('something went wrong');
        else {
          // dispatch(
          //   handleCreditMultiDocServices({
          //     check: 'ADD',
          //     newValue: item,
          //     index: mainArrIndex,
          //   })
          // );
          dispatch(
            handleCreditSOSelectedItems({
              check: 'addPackage',
              item,
              docId:
                practitionerList &&
                practitionerList.length > 0 &&
                practitionerList.map((item) => item?.staff_id?.id).toString(),
              packageServices: data?.data,
            })
          );

          dispatch(
            handleCreditSOSelectedItems({
              check: 'calc',
              c_id: soPatient?.patient_id?.country_id,
              coInsPatientShare: soPatient?.patient_share,
              coInsMax: soPatient?.maximum_payable,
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
    //   selector: (row) => row?.price || 0,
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
          label={t('Search')}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={3}>
        <MuiAutoComplete
          name="classification_id"
          label={t('Classification')}
          control={control}
          list={Classff}
          getOptionLabel={(option) => option?.classification_information?.name || ''}
          changehandler={(data) => {
            setValue('sub_classification_id', data?.sub_classification[0]);
            setSubClassff(data?.sub_classification);
          }}
          // onOpen={() => {
          //   dispatch(GetClassification(userData?.default_login_business_unit_id))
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
          label={t('Sub Classification')}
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

export default CreditSoAllPackages;
