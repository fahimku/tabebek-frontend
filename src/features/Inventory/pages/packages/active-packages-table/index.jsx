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
import ActivePackagesTable from './ActivePackagesTable';
import { ExportInventoryPackages, GetPackages } from '../config/PackagesApi';
import { BUServiceClassification, ServiceType } from '../../services/config/ServicesApi';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';

const ActivePackages = ({ setIsImportActivePackages, isImportActivePackages }) => {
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
    type: 'Active',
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
    if (isImportActivePackages) {
      const { start_point, limit, ...rest } = body;
      dispatch(
        ExportInventoryPackages({
          type: 'Active', // Archived // Expire // Active
          search: watch('search') || '',
          classification_id: watch('classification_id')?.id || '',
          sub_classification_id: watch('sub_classification_id')?.id || '',
          created_by_id: watch('created_by_id') || '',
        })
      )
        .unwrap()
        .then(async ({ data }) => {
          if (data.success) {
            const flattenedArray =
              data.data &&
              data.data.length > 0 &&
              data.data.reduce((result, item) => {
                result.push([
                  item.code,
                  item.nphies_code,
                  item.english_description,
                  item.arabic_description,
                  item.classification_information?.name,
                  item.sub_classification_information?.name,
                  item.price,
                  item.low_price,
                  item.note,
                  item.start_date,
                  item.end_date,
                  item.gender,
                  item.created_information?.name,
                  item.status ? 'Enable' : 'Disabled', 
                ]);

                return result;
              }, []);
            await handleDownloadXLSX(
              [
                [
                  'Code',
                  'Nphies Code',
                  'English Description',
                  'Arabic Description',
                  'Classification',
                  'Sub Classification',
                  'Price',
                  'Low Price',
                  'Note',
                  'Start Date',
                  'End Date',
                  'Gender',
                  'Created Information',
                  'Status',
                ],
                ...(flattenedArray || []),
              ],
              'PackagesList'
            );
            setIsImportActivePackages(false);
          }
        });
    }
  }, [isImportActivePackages]);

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
      component="form"
      mt={0}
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
        <Box sx={{ display: 'flex', justifyContent: 'end' }}>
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
        <ActivePackagesTable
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

export default ActivePackages;
