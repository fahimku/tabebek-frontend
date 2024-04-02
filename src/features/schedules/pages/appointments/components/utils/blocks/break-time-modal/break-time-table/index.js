import { Grid } from '@mui/material';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import BreakTimeTable from './BreakTimeTable';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import AddIcon from '@mui/icons-material/Add';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { handleDocBreakTimeList, handleUpdateDocBreakTime } from '../config/DocBreakTimeSlice';
import { GetDocBreakTime } from '../config/DocBreakTimeApi';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import { getToday } from 'src/constants/helper';
import { useForm } from 'react-hook-form';
import { t } from 'i18next';
import { AptDoctors } from 'src/features/schedules/pages/appointments/config/AppointmentApi';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import moment from 'moment';

const BreakTimeListing = ({ setIsEdit }) => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { docBreakTimeList } = useSelector((state) => state.DocBreakTimeSlice);
  // console.log(docBreakTimeList);
  const { control, watch, reset } = useForm({
    defaultValues: {
      start_date: getToday(),
      end_date: getToday(),
      staff_id: '',
    },
  });

  const [loading, setLoading] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);
  const [staffList, setStaffList] = useState([]);

  const body = {
    start_date: getToday(),
    end_date: getToday(),
    user_id: '',
    start_point: 0,
    limit: 10,
  };

  const fetchList = () => {
    body.start_date = moment(watch('start_date')).format('DD-MM-YYYY');
    body.end_date = moment(watch('end_date')).format('DD-MM-YYYY');
    body.user_id = watch('staff_id')?.id || '';
    dispatch(GetDocBreakTime(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setLoading(false);
          setTotalRows(data?.total_rows);
        }
      });
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    fetchList();
  }, []);

  const handleNewBreakTime = () => {
    dispatch(handleDocBreakTimeList());
    dispatch(handleUpdateDocBreakTime());
    setIsEdit(true);
  };

  const handleDocList = () => {
    if (staffList?.length === 0) {
      dispatch(AptDoctors())
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setStaffList(data?.data);
          }
        });
    }
  };

  const handleDoctor = (newValue) => {
    fetchList();
  };

  const handleStartDate = (newValue) => {
    fetchList();
  };

  const handleEndDate = (newValue) => {
    fetchList();
  };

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
    <>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <MuiAutoComplete
          name="staff_id"
          label="Doctors"
          list={staffList}
          onOpen={() => handleDocList()}
          getOptionLabel={(option) => option?.name || ''}
          changehandler={(newValue) => handleDoctor(newValue)}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <MuiDatePicker
          name="start_date"
          label={t('start_date')}
          inputFormat="dd-MM-yyyy"
          maxDate={watch('end_date')}
          handleChange={(newValue) => handleStartDate(newValue)}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <MuiDatePicker
          name="end_date"
          label={t('End Date')}
          inputFormat="dd-MM-yyyy"
          minDate={watch('start_date')}
          handleChange={(newValue) => handleEndDate(newValue)}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
    </>
  );

  return (
    <>
      <Grid container marginTop spacing={2}>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>Break Times</HeadTitle>
            <Wrapper>
              <MuiSubmitBtn
                text="new"
                type="button"
                width="5rem"
                height="2rem"
                textSize="16px"
                startIcon={<AddIcon />}
                onClick={() => handleNewBreakTime()}
              />
            </Wrapper>
          </TitleWrapper>
        </Grid>
        {filters}
        <Grid item xs={12}>
          <BreakTimeTable
            tableData={docBreakTimeList}
            setIsEdit={setIsEdit}
            loading={loading}
            totalRows={totalRows}
            handlePerRowsChange={handlePerRowsChange}
            handlePageChange={handlePageChange}
            fetchList={fetchList}
          />
        </Grid>
      </Grid>
    </>
  );
};

export default BreakTimeListing;
