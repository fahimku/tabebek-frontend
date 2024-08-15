import React, { useCallback, useEffect, useRef, useState } from 'react';
import AddBoxIcon from '@mui/icons-material/AddBox';
import { Grid, IconButton } from '@mui/material';
import i18next, { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import { GetAssignedServices } from 'src/features/clinical/config/ClinicalApi';
// import { handleBillPackageService, handleConsentApiCall } from '../../../../config/AppointmentSlice';
import DataTable from 'react-data-table-component';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { GetClassification } from 'src/features/business-unit/business-unit-profile/config/BusinessUnitApi';
import { handleSelectedServicesAndPackages } from 'src/features/clinical/config/ClinicalSlice';

const AssignedServices = ({ isAdded, setIsDraft, setModelData }) => {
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

  console.log('SingleAptClinicObj', SingleAptClinicObj);
  const body = {
    speciality_id: SingleAptClinicObj?.speciality_id,
    sub_speciality_id: [SingleAptClinicObj?.sub_specialty_id],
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
    dispatch(GetAssignedServices(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setList(data?.data);
          setDisplayData(data?.data);
          setModelData(data);
          setValue('search', '');
        }
      });
  }, []);

  const handleAdd = (listType, item) => {
    // dispatch(handleConsentApiCall(false));
    // isAdded(true);
    setIsDraft(true);
    dispatch(
      handleSelectedServicesAndPackages({
        item: { type: 'Service', ...item },
        listType,
        check: 'addService',
      })
    );
    // dispatch(
    //   handleBillPackageService({
    //     check: 'addService',
    //     item,
    //   })
    // );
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
        <IconButton onClick={() => handleAdd('Services', row)}>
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

export default AssignedServices;
