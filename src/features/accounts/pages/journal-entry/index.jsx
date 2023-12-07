import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { t } from 'i18next';
import Box from '@mui/material/Box';

import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import EntryListTable from './pages/EntryListTable';
import { getAllJournals } from './config/JournalApi';
import { useDispatch } from 'react-redux';
// import DraggableTable from './pages/DraggableTable';
const JournalEntryMain = () => {
  const [totalRows, setTotalRows] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  let body = {
    // draft_number: watch('draft_number'),
    // entry_number: watch('entry_number'),
    // business_unit_id: watch('business_unit_id'),
    // entry_status: watch('entry_status'),
    start_date: null,
    end_date: null,
    start_point: 0,
    limit: rowsPerPage,
  };

  const handlePageChange = useCallback((page) => {
    body.start_point = page - 1;
    dispatch(getAllJournals(body));
  }, []);

  const fetchList = () => {
    setLoading(true);
    body.draft_number = null;
    body.entry_number = null;
    body.business_unit_id = null;
    body.entry_status = null;
    body.start_date = null;
    body.end_date = null;
    // body.draft_number = watch('draft_number') || null;
    // body.entry_number = watch('entry_number') || null;
    // body.business_unit_id = watch('business_unit_id')?.id || null;
    // body.entry_status = watch('entry_status') || null;
    // body.start_date = watch('start_date') ? getDateFormate(watch('start_date')) : null;
    // body.end_date = watch('end_date') ? getDateFormate(watch('end_date')) : null;
    dispatch(getAllJournals(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setLoading(false);
          setTotalRows(data?.total_rows);
        }
      });
  };
  const handlePerRowsChange = useCallback((newPerPage, page) => {
    body.start_point = 0;
    body.limit = newPerPage;
    dispatch(getAllJournals(body));
    setRowsPerPage(newPerPage);
  }, []);

  useEffect(() => {
    // if (ref.current) return;
    // ref.current = true;
    fetchList();
  }, []);
  // const handleBillType = (newValue) => {
  //   body.entry_status = newValue;
  //   fetchList();
  // };
  // const handleEndDate = (newValue) => {
  //   body.end_date = getDateFormate(newValue);
  //   fetchList();
  // };
  // const BuHandleChange = (newValue) => {
  //   body.business_unit_id = newValue?.id;
  //   fetchList();
  // };

  // const handleDraftChange = useCallback(
  //   debounceFunc((newValue) => {
  //     draft_numberRef.current = newValue;
  //     body.draft_number = draft_numberRef.current;
  //     return fetchList();
  //   }, 1000),
  //   []
  // );

  return (
    <>
      <TitleWrapper>
        <HeadTitle>{t('Journal Entry')}</HeadTitle>
        <Wrapper>
          <MuiSubmitBtn
            variant="contained"
            text={t('Create Journal')}
            onClick={() => {
              navigate('/accounts/journal-entry/add');
            }}
          />
        </Wrapper>
      </TitleWrapper>
      <Box sx={{ mt: '1.5rem' }}>
        <EntryListTable
          totalRows={totalRows}
          setRowsPerPage={setRowsPerPage}
          handlePageChange={handlePageChange}
          handlePerRowsChange={handlePerRowsChange}
          fetchList={fetchList}
        />
      </Box>
    </>
  );
};
export default JournalEntryMain;
