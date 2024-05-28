import React, { useCallback, useEffect, useRef, useState } from 'react';
import AddBoxIcon from '@mui/icons-material/AddBox';
import { Grid, IconButton } from '@mui/material';
import i18next, { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import { GetAssignedPackages, GetServicesOfPackage } from 'src/features/clinical/config/ClinicalApi';
// import { handleBillPackageService, handleConsentApiCall } from '../../../../config/AppointmentSlice';
import DataTable from 'react-data-table-component';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import { GetClassification } from 'src/features/business-unit/business-unit-profile/config/BusinessUnitApi';
import { handleSelectedServicesAndPackages } from 'src/features/clinical/config/ClinicalSlice';

const AssignedPackages = ({ isAdded, setIsDraft }) => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { handleSubmit, control, setValue, watch } = useForm({
    defaultValues: {
      search: '',
    },
  });
  const { SingleAptClinicObj } = useSelector((state) => state.ClinicalSlice);
  const { userData } = useSelector((state) => state.AuthSlice);

  const [list, setList] = useState([]);
  const [displayData, setDisplayData] = useState([]);
  const [Classff, setClassff] = useState([]);
  const [subClassff, setSubClassff] = useState([]);

  const body = {
    speciality_id: SingleAptClinicObj?.speciality_id,
    gender: SingleAptClinicObj?.gender,
    sub_speciality_id: SingleAptClinicObj?.sub_speciality_id,
    practitioner_id: SingleAptClinicObj?.staff_id,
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
    dispatch(GetAssignedPackages(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setList(data?.data);
          setDisplayData(data?.data);
          setValue('search', '');
        }
      });
  }, []);

  const handleAdd = (listType, item) => {
    setIsDraft(true);
    // console.log('SingleAptClinicObj', SingleAptClinicObj?.staff_id);
    // console.log({
    //   package_id: item?.id,
    //   practitioner_id: SingleAptClinicObj?.staff_id,
    // });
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
      maxWidth: '60%',
      selector: (row) => row[i18next.dir() === 'ltr' ? 'english_description' : 'arabic_description'] || '-',
    },
    {
      name: 'Price',
      sortable: false,
      maxWidth: '10%',
      selector: (row) => row?.price || 0,
    },
    // {
    //   name: 'Net Amount',
    //   sortable: false,
    //   maxWidth: '10%',
    //   selector: (row) => row?.net_amount || 0,
    // },
    {
      name: 'Action',
      cell: (row) => (
        <IconButton onClick={() => handleAdd('AddPackage', row)}>
          <AddBoxIcon />
        </IconButton>
      ),
      maxWidth: '20%',
      allowOverflow: true,
      button: true,
    },
  ];

  const handleFilter = useCallback(
    (data = watch('search')) => {
      const newArr = list?.filter((item) => {
        return (
          !data ||
          (item[i18next.dir() === 'ltr' ? 'english_description' : 'arabic_description'] &&
            item[i18next.dir() === 'ltr' ? 'english_description' : 'arabic_description']
              .toString()
              .toLowerCase()
              .includes(data?.toString().toLowerCase())) ||
          (item?.code && item?.code.toString().toLowerCase().includes(data?.toString().toLowerCase()))
        );
      });

      setDisplayData(newArr);
    },
    [list]
  );

  useEffect(() => {
    handleFilter();
  }, [watch('search')]);

  const filters = (
    <Grid container spacing={2} marginTop component="form" noValidate onSubmit={handleSubmit(handleFilter)}>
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

export default AssignedPackages;
