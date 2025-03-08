import React, { useCallback, useEffect, useState } from 'react';
import { Grid, IconButton, MenuItem } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useRef } from 'react';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import AddIcon from '@mui/icons-material/Add';
import { useParams } from 'react-router-dom';
import { GetPatientComments } from 'src/features/patients/config/PatientApi';
import { handlePatientComment } from 'src/features/patients/config/PatientSlice';
import PatientCommentTable from './PatientCommentTable';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import moment from 'moment';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
import CreatedByAutoComplete from 'src/features/billing-new/components/CreatedByAutoComplete';
import MuiSelect from 'src/components/form/MuiSelect';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';

const PatientCommentList = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const fetchData = useRef(false);
  const { control, watch, setValue, reset } = useForm({
    defaultValues: {
      start_date: null,
      end_date: null,
      created_by_id: '',
      updated_by_id: '',
      status: '',
    },
  });
  const { patientCommentsList, singlePatientView } = useSelector((state) => state.PatientSlice);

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
    start_date: null,
    end_date: null,
    status: watch('status')?.value || '',
  };

  const patientCommentRef = useRef(null);

  console.log(watch('status'));

  const fetchList = () => {
    setLoading(true);
    body.updated_by_id = watch('updated_by_id') || '';
    body.created_by_id = watch('created_by_id') || '';
    body.start_date = watch('start_date') ? moment(watch('start_date')).format('DD-MM-YYYY') : null;
    body.end_date = watch('end_date') ? moment(watch('end_date')).format('DD-MM-YYYY') : null;
    body.status = watch('status')?.value || '';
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
  };

  useEffect(() => {
    if (fetchData.current) return;
    fetchData.current = true;
    fetchList();
  }, []);

  const handleCreatedByName = (newValue) => {
    setIsClear(false);
    setValue('created_by_id', newValue || '');
  };

  const handleStartDate = (newValue) => {
    setValue('start_date', newValue);
  };

  const handleEndDate = (newValue) => {
    setValue('end_date', newValue);
  };

  const handleFilter = () => {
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
    setRowsPerPage(10);
    fetchList();
  };
  useEffect(() => {
    if (!patientCommentRef.current) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Enter') {
        event.preventDefault(); // Prevent default form submission behavior
        fetchList();
      }
    };

    const inputElement = patientCommentRef.current;
    inputElement.addEventListener('keydown', handleKeyDown);

    return () => {
      inputElement.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const filters = (
    <Grid container spacing={2} component="form" noValidate ref={patientCommentRef}>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <CreatedByAutoComplete fetchData={handleCreatedByName} modName="service order" isClear={isClear} />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <CustomDatePicker
          label={t('start_date')}
          selected={watch('start_date')}
          onChange={(date) => handleStartDate(date)}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <CustomDatePicker label={t('end_date')} selected={watch('end_date')} onChange={(date) => handleEndDate(date)} />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiAutoComplete
          name="status"
          label={t('status')}
          value={watch('status') || ''}
          list={statusList}
          changeHandler={(newValue) => setValue('status', newValue)}
          getOptionLabel={(option) => option?.name || ''}
          control={control}
          isRequired={false}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiSubmitBtn type="button" text="Filter" onClick={() => handleFilter()} />
      </Grid>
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
            <HeadTitle>{t('Notes')}</HeadTitle>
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
              <IconButton onClick={() => handleReset()}>
                <FilterAltOffIcon />
              </IconButton>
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
            tableData={patientCommentsList}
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

const statusList = [
  {
    name: 'Active',
    value: true,
  },
  {
    name: 'In Active',
    value: false,
  },
];
