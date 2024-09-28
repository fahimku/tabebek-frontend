import React, { useCallback, useEffect, useRef, useState } from 'react';
import AddBoxIcon from '@mui/icons-material/AddBox';
import { Grid, IconButton } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import DataTable from 'react-data-table-component';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { ApptPackages, GetClassifications, SingleServiceFromPackage } from '../../config/AddUpdateApptApi';
import { handleBillPackageService } from '../../config/AddUpdateApptSlice';

const AllPackages = ({ isAdded, c_id }) => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { handleSubmit, control, setValue } = useForm({
    defaultValues: {
      search: '',
      classification_id: '',
      sub_classification_id: '',
    },
  });
  const { selectedPatientCredit } = useSelector((state) => state.PatientSlice);
  const { apptModalDetails, billAllPackagesList, classificationList } = useSelector(
    (state) => state.AddUpdateApptSlice
  );
  const { userData } = useSelector((state) => state.AuthSlice);
  // console.log(billAllPackagesList);

  const [list, setList] = useState([]);
  const [Classff, setClassff] = useState([]);
  const [subClassff, setSubClassff] = useState([]);

  const body = {
    buId: userData?.default_login_business_unit_id,
    obj: {
      search: '',
      classification_id: '',
      sub_classification_id: '',
      practitioner_id: [apptModalDetails?.staff_id?.id],
      unique_id: '',
      gender: apptModalDetails?.patient_id?.gender || '',
      is_group: false,
    },
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    if (classificationList?.length !== 0) {
      dispatch(GetClassifications(userData?.default_login_business_unit_id))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setValue('classification_id', null);
            setClassff(data?.data);
          }
        });
    }
    dispatch(ApptPackages(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setList(data?.data);
          setValue('search', '');
        }
      });
  }, []);

  const handleAdd = (item) => {
    isAdded(true);
    const body = {
      practitioner_id: apptModalDetails?.staff_id?.id,
      package_id: item.id,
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

export default AllPackages;
