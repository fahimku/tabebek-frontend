import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import { getAllJournals } from './config/JournalApi';
import { useDispatch } from 'react-redux';
import { boxWrapper } from 'src/services/shared/sharedStyle';
import { handleFilters } from './config/JournalSlice';
import moment from 'moment';
import JournalEntryHeader from './journal-entry-table/JournalEntryHeader';
import JournalEntryFilters from './journal-entry-table/JournalEntryFilters';
import { useForm } from 'react-hook-form';
import JournalEntryTable from './journal-entry-table';

const JournalEntryMain = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const fetchData = useRef(false);
  const [totalRows, setTotalRows] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [loading, setLoading] = useState(false);
  const [isShow, setIsShow] = useState(true);
  const { journalListFilters } = useSelector((state) => state.JournalSlice);

  const { control, watch, setValue, handleSubmit } = useForm({
    defaultValues: {
      start_date: null,
      end_date: null,
      entry_number: '',
      draft_number: '',
      business_unit_id: null,
      entry_status: 'All',
      order_by: 'posting_date',
      order_by_type: 'desc',
    },
  });

  // On component load
  useEffect(() => {
    if (journalListFilters) {
      Object.keys(journalListFilters).forEach((key) => {
        setValue(key, journalListFilters[key]);
      });
    }
  }, [journalListFilters]);

  const fetchList = (data) => {
    dispatch(handleFilters(data));
    setLoading(true);
    const body = {
      start_date: data?.start_date ? moment(data?.start_date).format('DD-MM-YYYY') : '',
      end_date: data?.end_date ? moment(data?.end_date).format('DD-MM-YYYY') : '',
      draft_number: data?.draft_number || '',
      entry_number: data?.entry_number || '',
      business_unit_id: data?.business_unit_id?.id || '',
      entry_status: data?.entry_status === 'All' ? '' : data?.entry_status,
      start_point: data?.start_point,
      limit: data?.limit,
      order_by: 'posting_date',
      order_by_type: 'desc',
    };
    dispatch(handleFilters(data));
    dispatch(getAllJournals(body))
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
    fetchList(journalListFilters);
  }, []);

  const handleJEFilters = (data) => {
    fetchList({ ...data, start_point: journalListFilters?.start_point, limit: journalListFilters?.limit });
  };

  const handleRefresh = () => {
    setIsShow(true);
    setLoading(true);
    fetchList(journalListFilters);
  };

  const handlePageChange = (page) => {
    dispatch(handleFilters({ ...journalListFilters, start_point: page - 1 }));
    fetchList({ ...journalListFilters, start_point: page - 1 });
  };

  const handlePerRowsChange = (newPerPage, page) => {
    dispatch(handleFilters({ ...journalListFilters, limit: newPerPage }));
    const refreshObj = {
      start_date: null,
      end_date: null,
      entry_number: '',
      draft_number: '',
      business_unit_id: null,
      entry_status: 'All',
      order_by: 'posting_date',
      order_by_type: 'desc',
      start_point: 0,
      limit: 10,
    };
    fetchList(refreshObj);
  };

  return (
    <>
      <JournalEntryHeader isShow={isShow} setIsShow={setIsShow} handleRefresh={handleRefresh} />
      <Box sx={boxWrapper}>
        {isShow && (
          <Grid
            container
            spacing={2}
            component="form"
            marginTop
            noValidate
            onSubmit={handleSubmit((data) => handleJEFilters(data))}
          >
            <JournalEntryFilters control={control} watch={watch} setValue={setValue} />
          </Grid>
        )}
        <Box sx={{ mt: '1rem' }}>
          <JournalEntryTable
            loading={loading}
            handleSort={({ fieldName }, sortDirection) => {
              setValue('order_by', fieldName || 'posting_date');
              setValue('order_by_type', sortDirection);
            }}
            totalRows={totalRows}
            handlePageChange={(page) => handlePageChange(page)}
            handlePerRowsChange={handlePerRowsChange}
            fetchList={fetchList}
          />
        </Box>
      </Box>
    </>
  );
};
export default JournalEntryMain;
