import React, { useCallback, useEffect, useRef, useState } from 'react';
import AddBoxIcon from '@mui/icons-material/AddBox';
import { Grid, IconButton } from '@mui/material';
import i18next, { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import { GetAllPackages, GetServicesOfPackage } from 'src/features/clinical/config/ClinicalApi';
// import { handleBillPackageService, handleConsentApiCall } from '../../../../config/AppointmentSlice';
import DataTable from 'react-data-table-component';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { GetClassification } from 'src/features/business-unit/business-unit-profile/config/BusinessUnitApi';
import {
  handleSelectedServicesAndPackages,
  handleServicePackageList,
} from 'src/features/clinical/config/ClinicalSlice';

const AllPackages = ({ setIsDraft }) => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { handleSubmit, control, setValue } = useForm({
    defaultValues: {
      search: '',
      classification_id: '',
      sub_classification_id: '',
    },
  });
  const { SingleAptClinicObj } = useSelector((state) => state.ClinicalSlice);
  const { userData } = useSelector((state) => state.AuthSlice);

  const [list, setList] = useState([]);
  const [displayData, setDisplayData] = useState([]);
  const [Classff, setClassff] = useState([]);
  const [subClassff, setSubClassff] = useState([]);

  const body = {
    buId: userData?.default_login_business_unit_id,
    obj: {
      search: '',
      classification_id: '',
      sub_classification_id: '',
      practitioner_id: SingleAptClinicObj?.id,
      gender: SingleAptClinicObj?.gender,
    },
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
    dispatch(GetAllPackages(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setList(data?.data);
          setDisplayData(data?.data);
          setValue('search', '');
        }
      });
  }, []);

  // const handleAdd = (item) => {
  //   // dispatch(handleConsentApiCall(false));
  //   isAdded(true);
  //   // dispatch(
  //   //   handleBillPackageService({
  //   //     check: 'addService',
  //   //     item,
  //   //   })
  //   // )
  // };

  const handleAdd = (listType, item) => {
    setIsDraft(true);
    dispatch(
      GetServicesOfPackage({
        package_id: item?.id,
        practitioner_id: SingleAptClinicObj?.staff_id,
      })
    )
      .unwrap()
      .then((data) => {
        if (data?.data?.success) {
          dispatch(
            dispatch(
              handleSelectedServicesAndPackages({
                item: { type: 'Package', services: data?.data?.data || [], ...item },
                listType,
                check: 'addPackage',
              })
            )
            // handleServicePackageList({
            //   type: 'add',
            //   selectedItem: { type: 'Package', services: data?.data?.data || [], ...item },
            //   listType,
            // })
          );
        }
      });
  };

  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      maxWidth: '10%',
      selector: (row) => row?.code || '',
    },
    {
      name: 'Desc.',
      sortable: false,
      maxWidth: '50%',
      selector: (row) => row[i18next.dir() === 'ltr' ? 'english_description' : 'arabic_description'] || '-',
    },
    {
      name: 'Price',
      sortable: false,
      maxWidth: '10%',
      selector: (row) => row?.price || 0,
    },
    {
      name: 'Net Amount',
      sortable: false,
      maxWidth: '10%',
      selector: (row) => row?.net_amount || 0,
    },
    {
      name: 'Action',
      cell: (row) => (
        <IconButton onClick={() => handleAdd('Package', row)}>
          <AddBoxIcon />
        </IconButton>
      ),
      maxWidth: '20%',
      allowOverflow: true,
      button: true,
    },
  ];

  const handleFilter = useCallback(
    (data) => {
      const newArr = list?.filter((item) => {
        const isSearchDesc =
          !data?.search ||
          (item[i18next.dir() === 'ltr' ? 'english_description' : 'arabic_description'] &&
            item[i18next.dir() === 'ltr' ? 'english_description' : 'arabic_description']
              .toString()
              .toLowerCase()
              .includes(data?.search.toString().toLowerCase())) ||
          (item?.code && item?.code.toString().toLowerCase().includes(data?.search.toString().toLowerCase()));

        const isClasseff =
          !data?.classification_id?.classification_id ||
          (item?.classification_id &&
            item?.classification_id.toString().toLowerCase() ===
              data?.classification_id?.classification_id.toString().toLowerCase());

        const isSubClasseff =
          !data?.sub_classification_id?.id ||
          (item?.sub_classification_id &&
            item?.sub_classification_id.toString().toLowerCase() ===
              data?.sub_classification_id?.id.toString().toLowerCase());

        return isSearchDesc && isClasseff && isSubClasseff;
      });

      setDisplayData(newArr);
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
    <DataTable
      title={filters}
      columns={tableColums}
      data={displayData}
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

export default AllPackages;
