import { Grid, Typography } from '@mui/material';
import React, { useCallback, useState } from 'react';
import BreakTimeTable from './BreakTimeTable';
import { HeadTitle, TitleWrapper, Wrapper, backIconStyle } from 'src/services/shared/sharedStyle';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import AddIcon from '@mui/icons-material/Add';
import { useDispatch } from 'react-redux';
import { GetDocBreakTime } from 'src/features/schedules/pages/appointments/config/AppointmentApi';

const BreakTimeListing = ({ setIsEdit }) => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);

  const fetchList = () => {
    dispatch(GetDocBreakTime());
  };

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
    setIsEdit(true);
  };
  return (
    <>
      <TitleWrapper>
        <HeadTitle>{/* Break Times */}</HeadTitle>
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
      <BreakTimeTable
        tableData={[1, 2, 3]}
        filters={filters}
        loading={loading}
        totalRows={totalRows}
        handlePerRowsChange={handlePerRowsChange}
        handlePageChange={handlePageChange}
        // fetchList={fetchList}
      />
    </>
  );
};

export default BreakTimeListing;
