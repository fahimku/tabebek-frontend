import React, { useCallback, useEffect, useRef, useState } from 'react';
import ActiveServicesTable from './ActiveServicesTable';
import { GetServices } from '../config/ServicesApi';
import { useDispatch } from 'react-redux';
import { useForm } from 'react-hook-form';
import { Box, Grid, IconButton } from '@mui/material';
import MuiTextField from 'src/components/form/MuiTextField';
import { useSelector } from 'react-redux';
import { t } from 'i18next';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { boxWrapper } from 'src/services/shared/sharedStyle';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
import { handleActiveSFilter } from '../config/ServiceSlice';

const ActiveServices = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { servicesList, servicetypeList, serviceClassificationList } = useSelector((state) => state.ServiceSlice);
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
  const [page1, setpage1] = useState(0);
  const [isShowFilter, setIsShowFilter] = useState(true);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);
  const [subClassificationList, setSubClassificationList] = useState([]);
  const activeServiceRef = useRef(null);

  const body = {
    start_point: page1,
    limit: rowsPerPage,
    type: 'Active',
    search: '',
    classification_id: '',
    sub_classification_id: '',
    service_type: '',
    created_by_id: '',
  };

  const fetchList = (body) => {
    setLoading(true);

    dispatch(GetServices(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setTotalRows(data?.total_rows);
          setLoading(false);
          // dispatch(handleActiveSFilter(body));
        }
      });
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    body.start_point = page1;
    body.limit = rowsPerPage;
    body.type = 'Active';
    body.search = '';
    body.classification_id = '';
    body.sub_classification_id = '';
    body.service_type = '';
    body.created_by_id = '';
    fetchList(body);
  }, [page1, rowsPerPage]);

  const handleFilters = (data) => {
    setLoading(true);
    body.search = data?.search || '';
    body.classification_id = data?.classification_id?.id || '';
    body.sub_classification_id = data?.sub_classification_id?.id || '';
    body.service_type = data?.service_type?.title || '';
    body.created_by_id = data?.created_by_id || '';

    dispatch(handleActiveSFilter(body));
    dispatch(GetServices(body))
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
    // dispatch(handleActiveSFilter(body));
    fetchList(body);
  }, []);

  const handlePerRowsChange = useCallback((newPerPage, page) => {
    page = 0;
    body.start_point = 0;
    body.limit = newPerPage;
    setRowsPerPage(newPerPage);
    // dispatch(handleActiveSFilter(body));
    fetchList(body);
  }, []);

  useEffect(() => {
    if (!activeServiceRef.current) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Enter') {
        event.preventDefault(); // Prevent default form submission behavior
        fetchList(body);
      }
    };

    const inputElement = activeServiceRef.current;
    inputElement.addEventListener('keydown', handleKeyDown);

    return () => {
      inputElement.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const filters = (
    <Grid
      container
      spacing={2}
      component="form"
      noValidate
      ref={activeServiceRef}
      onSubmit={handleSubmit((data) => handleFilters(data))}
    >
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiTextField
          name="search"
          label={t('search')}
          placeholder={t('search')}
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
          label={t('classification')}
          list={serviceClassificationList}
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
          label={t('sub_classification')}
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
          label={t('service_type')}
          list={servicetypeList}
          getOptionLabel={(option) => option?.title || ''}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      {/* <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <SearchCreatedBy fetchData={handleCreatedByName} modName="invoice" />
      </Grid> */}
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiSubmitBtn text={t('filter')} marginLeft="0px" />
      </Grid>
    </Grid>
  );

  return (
    <>
      <Box sx={boxWrapper}>
        <Box sx={{ display: 'flex', justifyContent: 'end', mb: '0.25rem' }}>
          <IconButton
            sx={{
              backgroundColor: (t) => (isShowFilter ? t.palette.grey[300] : ''),
              color: (t) => (isShowFilter ? t.palette.secondary.main : ''),
            }}
            onClick={() => setIsShowFilter((o) => !o)}
          >
            <FilterAltIcon />
          </IconButton>
          <IconButton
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
        <ActiveServicesTable
          tableData={servicesList?.data}
          filters={isShowFilter ? filters : <></>}
          loading={loading}
          totalRows={totalRows}
          handlePerRowsChange={handlePerRowsChange}
          handlePageChange={handlePageChange}
        />
      </Box>
    </>
  );
};

export default ActiveServices;
