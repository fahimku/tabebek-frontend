import React, { useEffect, useRef, useState } from 'react';
import AddBoxIcon from '@mui/icons-material/AddBox';
import { Grid, IconButton } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import DataTable from 'react-data-table-component';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import MuiTextField from 'src/components/form/MuiTextField';
import { SingleBillingPackageServices } from 'src/features/schedules/pages/appointments/config/AppointmentApi';
import { handleServiceOrderStatus } from '../../config/ServiceOrderSlice';
import { handleCashMultiStaffServices } from '../config/CashServiceOrderSlice';
import {
  GetBranchProductCategories,
  GetBranchProductUnitTypes,
  GetBranchSingleSOProduct,
  GetBranchSOProducts,
} from '../config/CashServiceOrderApi';

const SOProducts = ({ mainArrIndex = 0 }) => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { handleSubmit, control, setValue, watch, reset } = useForm({
    defaultValues: {
      business_unit_id: '',
      search: '',
      category_id: '',
      unit_type_id: '',
    },
  });
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { soPatient } = useSelector((state) => state.ServiceOrderSlice);

  const [list, setList] = useState([]);
  const [categoryList, setCategoryList] = useState([]);
  const [unitTypeList, setUnitTypeList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [totalRows, setTotalRows] = useState(0);

  const fetchList = (page, pagePerRow) => {
    setLoading(true);
    const body = {
      business_unit_id: logedinBusinessunitList[0]?.id,
      search: watch('search') || '',
      category_id: watch('category_id')?.id || '',
      unit_type_id: watch('unit_type_id')?.id || '',
      start_point: page,
      limit: pagePerRow,
    };
    dispatch(GetBranchSOProducts(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setList(data?.data);
          setTotalRows(data?.total_rows);
          reset();
          setLoading(false);
        }
      });
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    fetchList(0, 10);
  }, []);

  const handleAdd = (item) => {
    dispatch(handleServiceOrderStatus(true));
    const body = {
      business_unit_id: logedinBusinessunitList[0]?.id,
      product_id: item?.id,
    };
    dispatch(GetBranchSingleSOProduct(body))
      .unwrap()
      .then(({ data }) => {
        if (!data?.success) console.log('something went wrong');
        else {
          dispatch(
            handleCashMultiStaffServices({
              check: 'ADD_PRODUCT',
              newValue: data?.data,
              index: mainArrIndex,
            })
          );

          dispatch(
            handleCashMultiStaffServices({
              check: 'CASH_MULTI_CALC',
              c_id: soPatient?.patient_id?.country_id,
              type: soPatient?.patient_id?.id_type,
            })
          );
        }
      });
  };

  const tableColums = [
    {
      name: t('code'),
      sortable: false,
      selector: (row) => `Item - ${row?.product_code || ''}` || '',
    },
    {
      name: t('desc'),
      sortable: false,
      cell: (row) => <CustomTableCell value={row?.product_name || ''} />,
      selector: (row) => row?.product_name || '',
    },
    {
      name: t('Category'),
      sortable: false,
      cell: (row) => {
        var str = row?.category_information?.code
          ? `${row?.category_information?.code} - ${row?.category_information?.name}`
          : '';
        return <CustomTableCell value={str || ''} />;
      },
      selector: (row) => {
        var str = row?.category_information?.code
          ? `${row?.category_information?.code} - ${row?.category_information?.name}`
          : '';
        return str || '';
      },
    },
    {
      name: t('Unit Type'),
      sortable: false,
      cell: (row) => {
        return <CustomTableCell value={row?.unit_type || ''} />;
      },
      selector: (row) => row?.unit_type || '',
    },
    {
      name: t('price'),
      sortable: false,
      cell: (row) => {
        var findOne = row?.unit_types?.find((j) => j?.unit_type === row?.unit_type);
        return <CustomTableCell value={findOne?.price || 0} />;
      },
      selector: (row) => {
        var findOne = row?.unit_types?.find((j) => j?.unit_type === row?.unit_type);
        return findOne?.price || 0;
      },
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

  const handleFilter = (data) => {
    fetchList(0, 10);
  };

  const handlePageChange = (page) => {
    fetchList(page - 1, 10);
  };

  const handlePerRowsChange = (newPerPage, page) => {
    page = 0;
    fetchList(0, newPerPage);
  };

  const filters = (
    <Grid
      container
      spacing={2}
      marginTop
      component="form"
      noValidate
      onSubmit={handleSubmit((data) => handleFilter(data))}
    >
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
          name="category_id"
          label={t('Category')}
          control={control}
          list={categoryList}
          getOptionLabel={(option) => (option?.code ? `${option?.code || ''} - ${option?.name || ''}` : '')}
          onOpen={() => {
            if (categoryList?.length === 0) {
              dispatch(GetBranchProductCategories())
                .unwrap()
                .then(({ data }) => {
                  if (data?.success) {
                    setCategoryList(data?.data);
                  }
                });
            }
          }}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={3}>
        <MuiAutoComplete
          name="unit_type_id"
          label={t('Unit Type')}
          control={control}
          list={unitTypeList}
          getOptionLabel={(option) => option?.unit_type || ''}
          onOpen={() => {
            if (unitTypeList?.length === 0) {
              dispatch(GetBranchProductUnitTypes())
                .unwrap()
                .then(({ data }) => {
                  if (data?.success) {
                    setUnitTypeList(data?.data);
                  }
                });
            }
          }}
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
        totalRows={totalRows}
        handlePageChange={handlePageChange}
        handlePerRowsChange={handlePerRowsChange}
        loading={loading}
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

export default SOProducts;
