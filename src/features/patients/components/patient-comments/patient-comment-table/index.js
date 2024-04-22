import React, { useCallback, useEffect, useState } from 'react';
import { Box, Grid, IconButton, MenuItem } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import MuiSelect from 'src/components/form/MuiSelect';
import { useRef } from 'react';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import { HeadTitle, TitleWrapper, Wrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import { debounceFunc, getDateFormate } from 'src/constants/helper';
// import SearchInvoicePatient from '../components/SearchInvoicePatient';
// import CreatedByAutoComplete from '../components/CreatedByAutoComplete';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
import AddIcon from '@mui/icons-material/Add';
import { useNavigate, useParams } from 'react-router-dom';
import { handleAppointmentData } from 'src/features/schedules/pages/appointments/config/AppointmentSlice';
import { GetPatientComments } from 'src/features/patients/config/PatientApi';
import { handlePatientComment } from 'src/features/patients/config/PatientSlice';
import PatientCommentTable from './PatientCommentTable';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import moment from 'moment';

const today = moment(new Date()).format('DD-MM-YYYY');

const PatientCommentList = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const aptId = useRef();
  const fetchData = useRef(false);
  const { control, watch, setValue, reset } = useForm({
    defaultValues: {
      start_date: new Date(),
      end_date: new Date(),
      created_by_id: '',
      updated_by_id: '',
    },
  });
  const { patientCommentsList, singlePatientView } = useSelector((state) => state.PatientSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { billing_service_orders } = roleHasPermissionList;

  const [loading, setLoading] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);
  const [isShow, setIsShow] = useState(true);
  const [isClear, setIsClear] = useState(false);

  const body = {
    start_point: 0,
    limit: rowsPerPage,
    patient_id: singlePatientView?.id || id,
    updated_by_id: watch('updated_by_id'),
    created_by_id: watch('created_by_id'),
    start_date: new Date(),
    end_date: new Date(),
  };

  const fetchList = useCallback(() => {
    setLoading(true);
    body.updated_by_id = watch('updated_by_id') || '';
    body.created_by_id = watch('created_by_id') || '';
    body.start_date = watch('start_date') ? moment(watch('start_date')).format('DD-MM-YYYY') : today;
    body.end_date = watch('end_date') ? moment(watch('end_date')).format('DD-MM-YYYY') : today;
    dispatch(GetPatientComments(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setLoading(false);
          setTotalRows(data?.total_rows);
        } else {
          setLoading(false);
        }
      });
  }, []);

  useEffect(() => {
    if (fetchData.current) return;
    fetchData.current = true;
    fetchList();
  }, []);

  const handleCreatedByName = (newValue) => {
    setIsClear(false);
    setValue('created_by_id', newValue || '');
    body.created_by_id = newValue || '';
    fetchList();
  };

  const handleStartDate = (newValue) => {
    body.start_date = getDateFormate(newValue);
    fetchList();
  };

  const handleEndDate = (newValue) => {
    body.end_date = getDateFormate(newValue);
    fetchList();
  };

  const handlePageChange = useCallback((page) => {
    // console.log(body);
    body.start_point = page - 1;
    fetchList();
  }, []);

  const handlePerRowsChange = useCallback((newPerPage, page) => {
    // console.log(body);
    page = 0;
    body.start_point = 0;
    body.limit = newPerPage;
    fetchList();
    setRowsPerPage(newPerPage);
  }, []);

  const handleReset = () => {
    reset();
    setIsShow(true);
    setIsClear(true);
    fetchList();
  };

  const filters = (
    <Grid container spacing={2} component="form" noValidate>
      {/* 
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <CreatedByAutoComplete fetchData={handleCreatedByName} modName="service order" isClear={isClear} />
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
          label={t('End Date')}
          minDate={watch('start_date')}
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

  const handleAddComment = () => {
    dispatch(
      handlePatientComment({
        check: 'isAdd',
        newValue: true,
      })
    );
  };

  return (
    <>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('Patient Comments')}</HeadTitle>
            <Wrapper>
              {/* <IconButton
                sx={{
                  backgroundColor: (t) => (isShow ? t.palette.gray.lighter : ''),
                  color: (t) => (isShow ? t.palette.secondary.main : ''),
                }}
                onClick={() => setIsShow(!isShow)}
              >
                <FilterAltIcon />
              </IconButton>
              <IconButton onClick={() => handleReset()}>
                <FilterAltOffIcon />
              </IconButton> */}
              <MuiSubmitBtn
                text="new"
                type="button"
                width="5rem"
                height="2rem"
                textSize="16px"
                startIcon={<AddIcon />}
                onClick={() => handleAddComment()}
              />
            </Wrapper>
          </TitleWrapper>
        </Grid>
        <Grid item xs={12}>
          {isShow ? filters : ''}
        </Grid>
        <Grid item xs={12}>
          <PatientCommentTable
            tableData={patientCommentsList?.data}
            filters=""
            loading={loading}
            totalRows={totalRows}
            body={body}
            fetchList={fetchList}
            setRowsPerPage={setRowsPerPage}
            handlePageChange={handlePageChange}
            handlePerRowsChange={handlePerRowsChange}
          />
        </Grid>
      </Grid>
    </>
  );
};

export default PatientCommentList;
