import React, { useCallback, useEffect, useRef, useState } from 'react';
import ActiveServicesTable from './ActiveServicesTable';
import { GetServices } from '../config/ServicesApi';
import { useDispatch } from 'react-redux';
import { useForm } from 'react-hook-form';
import { Grid } from '@mui/material';
import MuiTextField from 'src/components/form/MuiTextField';
import { useSelector } from 'react-redux';
import { t } from 'i18next';

const ActiveServices = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef();
  const { servicesList } = useSelector((state) => state.ServiceSlice);
  const { control, watch, setValue } = useForm({
    defaultValues: {
      search: '',
      classification_id: '',
      sub_classification_id: '',
      service_type: '',
      created_by_id: '',
    },
  });

  const [loading, setLoading] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);
  const [isShow, setIsShow] = useState(false);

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
    dispatch(GetServices(body))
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
    fetchList();
  }, []);

  const filters = (
    <Grid container spacing={2} marginTop marginBottom component="form" noValidate>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiTextField
          // innerRef={invNoRef}
          name="invoice_number"
          label={t('Invoice No.')}
          required={false}
          // changehandler={(newValue) => handleInvChange(newValue)}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      {/* <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
            <MuiTextField
              innerRef={draftNoRef}
              name="draft_number"
              label={t('Draft No.')}
              required={false}
              changehandler={(newValue) => handleDraftChange(newValue)}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
            <MuiSelect
              name="invoice_status"
              label="Status"
              changeHandler={(newValue) => handleInvStatus(newValue)}
              control={control}
              rules={{
                required: false,
              }}
            >
              <MenuItem value="">All</MenuItem>
              {invoiceTypeList.map((item) => (
                <MenuItem key={item} value={item}>
                  {item}
                </MenuItem>
              ))}
            </MuiSelect>
          </Grid>
          <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
            <MuiSelect
              name="bill_type"
              label="Bill Type"
              changeHandler={(newValue) => handleBillType(newValue)}
              control={control}
              rules={{
                required: false,
              }}
            >
              <MenuItem value="">All</MenuItem>
              {billTypeList.map((item) => (
                <MenuItem key={item} value={item}>
                  {item}
                </MenuItem>
              ))}
            </MuiSelect>
          </Grid>
          <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
            <SearchCreatedBy fetchData={handleCreatedByName} modName="invoice" />
          </Grid>
          <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
            <SearchApprovedBy fetchData={handleApprovedByName} modName="invoice" />
          </Grid>
          <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
            <MuiDatePicker
              name="start_date"
              label={t('start_date')}
              maxDate={watch('end_date')}
              inputFormat="dd-MM-yyyy"
              handleChange={(newValue) => handleStartDate(newValue)}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
            <MuiDatePicker
              name="end_date"
              label={t('end_date')}
              minDate={watch('start_date')}
              isfuture={true}
              inputFormat="dd-MM-yyyy"
              handleChange={(newValue) => handleEndDate(newValue)}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid> */}
    </Grid>
  );

  const handlePageChange = useCallback((page) => {
    body.start_point = page - 1;
    fetchList();
  }, []);

  const handlePerRowsChange = useCallback((newPerPage, page) => {
    body.start_point = 0;
    body.limit = newPerPage;
    fetchList();
    setRowsPerPage(newPerPage);
  }, []);

  return (
    <>
      <ActiveServicesTable
        tableData={servicesList?.data}
        filters={filters}
        loading={loading}
        totalRows={totalRows}
        handlePerRowsChange={handlePerRowsChange}
        handlePageChange={handlePageChange}
      />
    </>
  );
};

export default ActiveServices;
