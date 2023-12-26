import { Grid, Typography } from '@mui/material';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import BreakTimeTable from './BreakTimeTable';
import { HeadTitle, TitleWrapper, Wrapper, backIconStyle } from 'src/services/shared/sharedStyle';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import AddIcon from '@mui/icons-material/Add';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { handleDocBreakTimeList, handleUpdateDocBreakTime } from '../config/DocBreakTimeSlice';
import { GetDocBreakTime } from '../config/DocBreakTimeApi';

const BreakTimeListing = ({ setIsEdit }) => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { docBreakTimeList } = useSelector((state) => state.DocBreakTimeSlice);
  // console.log(docBreakTimeList);

  const [loading, setLoading] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);

  const body = {
    start_date: '',
    end_date: '',
    user_id: '',
    start_point: 0,
    limit: 10,
  };

  const fetchList = () => {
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

  const filters = (
    <Grid container spacing={2} marginTop marginBottom component="form" noValidate>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        {/* <SearchInvoicePatient fetchData={handlePatientName} /> */}
      </Grid>
    </Grid>
  );

  const handlePageChange = useCallback((page) => {
    body.start_point = page - 1;
    // fetchList();
  }, []);

  const handlePerRowsChange = useCallback((newPerPage, page) => {
    body.start_point = 0;
    body.limit = newPerPage;
    // fetchList();
    setRowsPerPage(newPerPage);
  }, []);

  const handleNewBreakTime = () => {
    dispatch(handleDocBreakTimeList());
    dispatch(handleUpdateDocBreakTime());
    setIsEdit(true);
  };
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
        <Grid item xs={12}>
          <BreakTimeTable
            filters={filters}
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
