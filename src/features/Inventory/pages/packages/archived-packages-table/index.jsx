import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useForm } from 'react-hook-form';
import { Box, Grid, IconButton } from '@mui/material';
import MuiTextField from 'src/components/form/MuiTextField';
import { useSelector } from 'react-redux';
import { t } from 'i18next';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
import { boxWrapper } from 'src/services/shared/sharedStyle';
import ArchivedPackagesTable from './ArchivedPackagesTable';
import { GetPackages } from '../config/PackagesApi';
import { BUServiceClassification, ServiceType } from '../../services/config/ServicesApi';

const ArchivedPackages = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { packagesList } = useSelector((state) => state.PackagesSlice);
  const { control, watch, handleSubmit, setValue, reset } = useForm({
    defaultValues: {
      search: '',
      classification_id: '',
      sub_classification_id: '',
      service_type: '',
      created_by_id: '',
    },
  });

  const [loading, setLoading] = useState(false);
  const [isShowFilter, setIsShowFilter] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);
  const [serviceTypeList, setServiceTypeList] = useState([]);
  const [classficList, setClassficList] = useState([]);
  const [subClassificationList, setSubClassificationList] = useState([]);

  const body = {
    start_point: 0,
    limit: 10,
    type: 'Archived',
    search: '',
    classification_id: '',
    sub_classification_id: '',
    service_type: '',
    created_by_id: '',
  };

  const fetchList = () => {
    setLoading(true);
    dispatch(GetPackages(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setTotalRows(data?.total_rows);
          setLoading(false);
        }
      });
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;

    dispatch(BUServiceClassification())
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setClassficList(data?.data);
        }
      });

    dispatch(ServiceType())
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setServiceTypeList(data?.data);
        }
      });
    fetchList();
  }, []);

  const handleFilters = (data) => {
    setLoading(true);
    body.search = data?.search || '';
    body.classification_id = data?.classification_id?.id || '';
    body.sub_classification_id = data?.sub_classification_id?.id || '';
    body.service_type = data?.service_type?.title || '';
    body.created_by_id = data?.created_by_id || '';

    dispatch(GetPackages(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setTotalRows(data?.total_rows);
          setLoading(false);
        }
      });
  };

  const handlePageChange = useCallback((page) => {
    body.start_point = page - 1;
    fetchList();
  }, []);

  const handlePerRowsChange = useCallback((newPerPage, page) => {
    page = 0;
    body.start_point = 0;
    body.limit = newPerPage;
    fetchList();
    setRowsPerPage(newPerPage);
  }, []);

  const filters = isShowFilter ? (
    <Grid
      container
      spacing={2}
      marginTop
      marginBottom
      component="form"
      noValidate
      onSubmit={handleSubmit((data) => handleFilters(data))}
    >
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiTextField
          name="search"
          label={t('Search')}
          required={false}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiAutoComplete
          name="classification_id"
          label={t('Classification')}
          list={classficList}
          getOptionLabel={(option) => option?.name || ''}
          changehandler={(data) => {
            setValue('sub_classification_id', null);
            setSubClassificationList(data?.sub_classification);
          }}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiAutoComplete
          name="sub_classification_id"
          label={t('Sub Classification')}
          list={subClassificationList}
          getOptionLabel={(option) => option?.name || ''}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiAutoComplete
          name="service_type"
          label="Service Type"
          list={serviceTypeList}
          getOptionLabel={(option) => option?.title || ''}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiSubmitBtn text="Filter" marginLeft="0px" />
      </Grid>
    </Grid>
  ) : (
    ''
  );

  return (
    <>
      <Box sx={boxWrapper}>
        <Box sx={{ display: 'flex', justifyContent: 'end', mb: isShowFilter ? 0 : 2 }}>
          <IconButton
            sx={{
              mt: '0.5625rem',
              p: '.45rem',
              ml: '0.3125rem',
              ':hover': {
                backgroundColor: (t) => t.palette.primary.main,
                color: (t) => t.palette.common.white,
              },
            }}
            onClick={() => setIsShowFilter((o) => !o)}
          >
            <FilterAltIcon />
          </IconButton>
          <IconButton
            sx={{
              mt: '0.5625rem',
              p: '.45rem',
              ml: '0.3125rem',
              ':hover': {
                backgroundColor: (t) => t.palette.primary.main,
                color: (t) => t.palette.common.white,
              },
            }}
            onClick={() => {
              if (
                watch('search') !== '' ||
                watch('sub_classification_id') !== '' ||
                watch('service_type') !== '' ||
                watch('classification_id') !== ''
              ) {
                reset();
                handleFilters();
              }
            }}
          >
            <FilterAltOffIcon />
          </IconButton>
        </Box>
        <ArchivedPackagesTable
          tableData={packagesList?.data}
          filters={filters}
          loading={loading}
          fetchList={fetchList}
          totalRows={totalRows}
          handlePerRowsChange={handlePerRowsChange}
          handlePageChange={handlePageChange}
        />
      </Box>
    </>
  );
};

export default ArchivedPackages;
