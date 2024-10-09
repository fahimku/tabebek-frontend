import React, { useCallback, useEffect, useState } from 'react';
import { Autocomplete, Grid, IconButton, MenuItem, TextField, Button } from '@mui/material';

import { useRef } from 'react';
import moment from 'moment';
import { t } from 'i18next';

import { useDispatch, useSelector } from 'react-redux';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import { getDateFormate } from 'src/constants/helper';
import PatientServiceOrderTable from './PatientServiceOrderTable';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { ExportServiceOrder, GetServiceOrders } from './config/PatientServiceOrderApi';
import { HeadTitle, MoreIcon, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';

import MuiTextField from 'src/components/form/MuiTextField';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
import { handlePatientSoFilter, handlePatientSoResetFilter } from './config/PatientServiceOrderSlice';
import CustomDatePicker from 'src/components/form/ReactDatePicker';

import DropDown from 'src/components/ui/DropDown';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';
import { GetBusinessUnitList } from '../appointments/config/PatientAptApi';
import { fNumber } from 'src/utils/formatNumber';
import MuiSelect from 'src/components/form/MuiSelect';

const PatientServiceOrderMain = () => {
  const dispatch = useDispatch();

  const fetchData = useRef(false);

  const { patientSoFilters, serviceOrderList } = useSelector((state) => state.PatientServiceOrderSlice);
  const { patientData } = useSelector((state) => state.PatientAuthSlice);
  const { businessUnitList } = useSelector((state) => state.PatientAptSlice);

  const [loading, setLoading] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);
  const [isShow, setIsShow] = useState(true);
  const [menu, setMenu] = useState(null);

  const body = {
    start_point: 0,
    limit: rowsPerPage,
  };

  const handleFilter = (args) => {
    dispatch(handlePatientSoFilter(args));
  };

  const fetchList = (bsUnit) => {
    setLoading(true);

    const obj = {
      start_date: patientSoFilters?.start_date ? moment(patientSoFilters?.start_date).format('DD-MM-YYYY') : '',
      end_date: patientSoFilters?.end_date ? moment(patientSoFilters?.end_date).format('DD-MM-YYYY') : '',
      patient_id: patientData?.id || '',
      business_unit_id: patientSoFilters?.business_unit_id?.id || bsUnit?.id || '',
      receipt_number: patientSoFilters?.receipt_number || '',
      order_number: patientSoFilters?.order_number || '',
      code: patientSoFilters?.code || '',
      status: patientSoFilters?.status || '',
      appointment_number: patientSoFilters?.appointment_number || '',
      search: '', // empty for the time
      staff_id: '', // need to confirm
      bill_type: 'cash', //static cash
      ...body,
    };

    dispatch(GetServiceOrders(obj))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setLoading(false);
          setTotalRows(data?.total_rows);
        }
      });
  };

  useEffect(() => {
    if (fetchData.current) return;

    fetchData.current = true;

    let bsUnit = businessUnitList?.length > 0 ? businessUnitList[0] : '';

    // Fetch business units if the list is empty
    if (!businessUnitList || businessUnitList.length === 0) {
      dispatch(GetBusinessUnitList())
        .unwrap()
        .then(({ data }) => {
          if (data?.success && data?.data?.length > 0) {
            bsUnit = data.data[0]; // Set the first business unit from the fetched list
            handleFilter({ check: 'business_unit_id', value: bsUnit });
            fetchList(bsUnit);
          }
        })
        .catch((error) => {
          console.error('Error fetching business units: ', error);
        });
    } else {
      handleFilter({ check: 'business_unit_id', value: bsUnit });
      fetchList(bsUnit);
    }
  }, []);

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

  const filters = (
    <Grid container spacing={2} marginTop>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <Autocomplete
          id="business_unit_id"
          options={businessUnitList}
          size="small"
          getOptionLabel={(option) => option?.name || businessUnitList[0]?.name || ''}
          value={patientSoFilters?.business_unit_id || null}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          onChange={(_, value) => {
            handleFilter({ check: 'business_unit_id', value });
          }}
          // disableClearable
          renderInput={(params) => (
            <TextField
              focused
              size="small"
              {...params}
              label={t('Branch')}
              variant="outlined"
              placeholder="Select Branch"
            />
          )}
        />
      </Grid>

      <Grid item xs={12} md={6} lg={3} xl={2}>
        <MuiTextField
          name="receipt_number"
          label={t('receipt_number')}
          placeholder="12345"
          required={false}
          inputValue={patientSoFilters?.receipt_number || ''}
          changehandler={(value) => handleFilter({ check: 'receipt_number', value })}
        />
      </Grid>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <MuiTextField
          name="order_number"
          label={t('order_number')}
          placeholder="12345"
          required={false}
          inputValue={patientSoFilters?.order_number || ''}
          changehandler={(value) => handleFilter({ check: 'order_number', value })}
        />
      </Grid>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <MuiTextField
          name="appointment_number"
          label={t('appointment_number')}
          placeholder="12345"
          required={false}
          inputValue={patientSoFilters?.appointment_number || ''}
          changehandler={(value) => handleFilter({ check: 'appointment_number', value })}
        />
      </Grid>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <MuiSelect
          name="status"
          label={t('status')}
          value={patientSoFilters?.status}
          changeHandler={(value) => handleFilter({ check: 'status', value })}
        >
          <MenuItem value="">Choose</MenuItem>
          {statusList.map((item) => (
            <MenuItem value={item}>{item}</MenuItem>
          ))}
        </MuiSelect>
      </Grid>

      <Grid item xs={12} md={6} lg={3} xl={2}>
        <CustomDatePicker
          label={t('start_date')}
          selected={patientSoFilters.start_date || ''}
          onChange={(value) => {
            handleFilter({ check: 'start_date', value });
          }}
        />
      </Grid>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <CustomDatePicker
          label={t('end_date')}
          selected={patientSoFilters.end_date || ''}
          onChange={(value) => {
            handleFilter({ check: 'end_date', value });
          }}
        />
      </Grid>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <MuiSubmitBtn text="filter" marginLeft="0" onClick={() => fetchList()} />
      </Grid>
    </Grid>
  );

  const clearFilters = () => {
    dispatch(handlePatientSoResetFilter());
  };

  const downloadExcel = async () => {
    dispatch(
      ExportServiceOrder({
        start_date: patientSoFilters?.start_date ? moment(patientSoFilters?.start_date).format('DD-MM-YYYY') : '',
        end_date: patientSoFilters?.end_date ? moment(patientSoFilters?.end_date).format('DD-MM-YYYY') : '',
        patient_id: patientData?.id || '',
        business_unit_id: patientSoFilters?.business_unit_id?.id || bsUnit?.id || '',
        receipt_number: patientSoFilters?.receipt_number || '',
        order_number: patientSoFilters?.order_number || '',
        code: patientSoFilters?.code || '',
        status: patientSoFilters?.status || '',
        appointment_number: patientSoFilters?.appointment_number || '',
        search: '', // empty for the time
        staff_id: '', // need to confirm
        bill_type: 'cash', //static cash
        ...body,
      })
    )
      .unwrap()
      .then(async ({ data }) => {
        // Flatten the array

        const flattenedArray =
          data?.data &&
          data?.data?.length > 0 &&
          data?.data?.reduce((result, row) => {
            result.push([
              row?.order_number ? `Order - ${row?.order_number}` : `DRFT - ${row?.draft_number}` || '-',
              row?.create_date ? moment(row?.create_date).format('DD-MM-YYYY') : '-',
              row?.appt_class_information?.appointment_id,
              row?.quantity || '-',
              `${row?.practitioners?.map((i) => i?.name)?.toString() || ''} `,
              row?.bill_type,
              row?.so_section ? row?.so_section : 'Single',
              // cell: (row) => handleStatus(row?.status) || '',
              row?.status,
            ]);

            return result;
          }, []);

        await handleDownloadXLSX(
          [
            ['No', 'Date', 'Appointment ID', 'Quantity', 'Practitioner', 'Bill Type', 'Order Type', 'Status'],
            ...(flattenedArray || []),
          ],
          'Service Order'
        );
      });
  };

  return (
    <>
      <TitleWrapper>
        <HeadTitle>{t('service_order')}</HeadTitle>
        <Wrapper>
          <IconButton
            sx={{
              backgroundColor: (t) => (isShow ? t.palette.grey[300] : ''),
              color: (t) => (isShow ? t.palette.secondary.main : ''),
            }}
            onClick={() => setIsShow(!isShow)}
          >
            <FilterAltIcon />
          </IconButton>
          <IconButton onClick={() => clearFilters()}>
            <FilterAltOffIcon />
          </IconButton>

          <IconButton>
            <MoreIcon onClick={(e) => setMenu(e.currentTarget)} />
          </IconButton>
          <DropDown ddlist={[]} ddWidth="8rem" control={menu} setcontrol={setMenu}>
            <MenuItem onClick={() => downloadExcel()}>{t('export')}</MenuItem>
          </DropDown>
        </Wrapper>
      </TitleWrapper>
      <PatientServiceOrderTable
        tableData={serviceOrderList || []}
        filters={isShow ? filters : ''}
        loading={loading}
        fetchList={fetchList}
        totalRows={totalRows}
        handlePageChange={handlePageChange}
        handlePerRowsChange={handlePerRowsChange}
      />
    </>
  );
};

export default PatientServiceOrderMain;
const statusList = ['Cancelled', 'To Deliver and Bill', 'To Deliver', 'To Bill', 'Completed', 'On Hold', 'Closed'];
