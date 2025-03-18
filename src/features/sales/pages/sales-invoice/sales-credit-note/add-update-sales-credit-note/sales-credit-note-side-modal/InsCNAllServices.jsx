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
import { GetBUInsServices } from '../../config/SalesCNApi';
import { handleSaleCNStatus, handleSalesCNTableData } from '../../config/SalesCNSlice';

const InsCNAllServices = ({ pWatch }) => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { handleSubmit, control, setValue, watch } = useForm({
    defaultValues: {
      search: '',
      classification_id: '',
      sub_classification_id: '',
    },
  });
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { buInsServices } = useSelector((state) => state.SalesCNSlice);
  const buID = logedinBusinessunitList && logedinBusinessunitList.length > 0 && logedinBusinessunitList[0]?.id;

  const [list, setList] = useState([]);
  const [Classff, setClassff] = useState([]);
  const [subClassff, setSubClassff] = useState([]);

  const body = {
    insurance_id: pWatch('customer_id')?.id,
    policy_id: '',
    class_id: '',
    // policy_id,class_id send empty -> Bagicha sir said.
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    dispatch(GetClassification(buID))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setValue('classification_id', null);
          setClassff(data?.data);
        }
      });
    dispatch(GetBUInsServices(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setList(data?.data);
          setValue('search', '');
        }
      });
  }, []);

  const handleAdd = (item) => {
    dispatch(handleSaleCNStatus(true));
    dispatch(
      handleSalesCNTableData({
        check: 'add',
        newobj: item,
      })
    );
    // dispatch(
    //   handleInsSOItemsWithDocs({
    //     check: 'INS_MULTI_CALC',
    //     c_id: soPatient?.patient_id?.country_id,
    //     coInsMax: selectedPatientInsurance?.coinsurance_maximum,
    //     coInsPatientShare: selectedPatientInsurance?.coinsurance_patient_share,
    //     type: soPatient?.patient_id?.id_type,
    //   })
    // );
  };

  const tableColums = [
    // {
    //   name: 'Code',
    //   sortable: false,
    //   grow: '0',
    //   selector: (row) => `SER - ${row?.code}` || '',
    // },
    {
      name: 'Nphies Code',
      sortable: false,
      selector: (row) => row?.nphies_code || '-',
    },
    {
      name: 'Other Code',
      sortable: false,
      selector: (row) => row?.other_code || '-',
    },
    {
      name: 'Desc.',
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
      name: 'Price',
      sortable: false,
      selector: (row) => row?.price || 0,
    },
    {
      name: 'Net Amount',
      sortable: false,
      selector: (row) => row?.net_amount || 0,
    },
    {
      name: 'Approval Status',
      sortable: false,
      selector: (row) => (row?.approval_status === 'Yes' ? 'Required' : 'Not Required'),
    },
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
      const newArr = buInsServices?.data?.filter((item) => {
        var isSearchCode = item?.code?.toString()?.toLowerCase().includes(data?.search?.toString()?.toLowerCase());
        var isSearchNphiesCode = item?.nphies_code
          ?.toString()
          ?.toLowerCase()
          .includes(data?.search?.toString()?.toLowerCase());
        var isSearchOtherCode = item?.other_code
          ?.toString()
          ?.toLowerCase()
          .includes(data?.search?.toString()?.toLowerCase());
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

        if ((isSearchCode || isSearchNphiesCode || isSearchOtherCode || isSearchDesc) && isClasseff && isSubClasseff) {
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
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          list={Classff}
          getOptionLabel={(option) => option?.classification_information?.name || ''}
          changehandler={(data) => {
            setValue('sub_classification_id', data?.sub_classification[0]);
            setSubClassff(data?.sub_classification);
          }}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={3}>
        <MuiAutoComplete
          name="sub_classification_id"
          label={t('Sub Classification')}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          list={subClassff}
          getOptionLabel={(option) => option.name || ''}
          control={control}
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
  );
};

export default InsCNAllServices;
