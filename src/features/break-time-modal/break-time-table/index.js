import { Autocomplete, Grid, TextField } from '@mui/material';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import BreakTimeTable from './BreakTimeTable';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import AddIcon from '@mui/icons-material/Add';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { handleBreakTimeFilter, handleDocBreakTimeList, handleUpdateDocBreakTime } from '../config/BreakTimeSlice';
import { userBreaks } from '../config/BreakTimeApi';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import { getToday } from 'src/constants/helper';
import { useForm } from 'react-hook-form';
import { t } from 'i18next';
import { AptDoctors } from 'src/features/schedules/pages/appointments/config/AppointmentApi';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import moment from 'moment';
import DatePicker from 'react-datepicker';
import CustomDatePicker from 'src/components/form/ReactDatePicker';

const BreakTimeListing = ({ setIsEdit }) => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { docBreakTimeList } = useSelector((state) => state.DocBreakTimeSlice);
  const { breakTimeFilter } = useSelector((state) => state.BreakTimeSlice);
  // console.log(docBreakTimeList);

  const [loading, setLoading] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);
  const [staffList, setStaffList] = useState([]);

  const body = {
    start_date: breakTimeFilter.start_date || '',
    end_date: breakTimeFilter.end_date || '',
    staff_id: breakTimeFilter.staff_id || '',
    start_point: 0,
    limit: 10,
  };

  const fetchList = () => {
    body.start_date = breakTimeFilter.start_date ? moment(breakTimeFilter.start_date).format('DD-MM-YYYY') : '';
    body.end_date = breakTimeFilter.end_date ? moment(breakTimeFilter.end_date).format('DD-MM-YYYY') : '';
    body.staff_id = breakTimeFilter.staff_id?.id || '';

    dispatch(userBreaks(body))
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

  const handleFilter = () => {
    fetchList();
  };

  const handleDocOpen = () => {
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

  const handleNewBreakTime = () => {
    dispatch(handleDocBreakTimeList());
    dispatch(handleUpdateDocBreakTime());
    setIsEdit(true);
  };

  const filters = (
    <>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <Autocomplete
          name="staff_id"
          options={staffList}
          onOpen={() => handleDocOpen()}
          value={breakTimeFilter.staff_id || ''}
          getOptionLabel={(option) => option?.name || ''}
          onChange={(_, newValue) => {
            dispatch(handleBreakTimeFilter({ check: 'staff_id', value: newValue }));
          }}
          renderInput={(params) => (
            <TextField
              {...params}
              label={t('Doctors')}
              variant="outlined"
              fullWidth
              size="small"
              InputLabelProps={{ shrink: true }}
            />
          )}
        />
      </Grid>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <CustomDatePicker label={t('Start Date')}>
          <DatePicker
            selected={breakTimeFilter?.start_date}
            // maxDate={searchApptFilterObj?.end_date}
            onChange={(date) => {
              dispatch(handleBreakTimeFilter({ check: 'start_date', value: date }));
            }}
            dateFormat="dd/MM/yyyy"
            placeholderText="DD/MM/YYYY"
            isClearable
            // className="my-datepicker"
          />
        </CustomDatePicker>
      </Grid>

      <Grid item xs={12} md={6} lg={3} xl={2}>
        <CustomDatePicker label={t('End Date')}>
          <DatePicker
            selected={breakTimeFilter?.end_date}
            // minDate={searchApptFilterObj?.start_date}
            onChange={(date) => {
              dispatch(handleBreakTimeFilter({ check: 'end_date', value: date }));
            }}
            dateFormat="dd/MM/yyyy"
            placeholderText="DD/MM/YYYY"
            isClearable
          />
        </CustomDatePicker>
      </Grid>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <MuiSubmitBtn type="button" text="Filter" marginLeft="0px" onClick={() => handleFilter()} />
      </Grid>
      {/* width="6rem" height="2.2rem" */}
    </>
  );

  return (
    <>
      <Grid container marginTop="0px" spacing={2}>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle></HeadTitle>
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
            // tableData={docBreakTimeList}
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
{
  /* <Grid item xs={12} md={6} lg={3} xl={2}>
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
      </Grid> */
}
