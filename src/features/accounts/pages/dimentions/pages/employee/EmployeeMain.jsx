import React, { useState, useRef, useCallback } from 'react';
import { t } from 'i18next';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { HeadTitle, TitleWrapper, Wrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import EmployeeTable from './components/EmployeeTable';
import { Box, Grid, IconButton, MenuItem } from '@mui/material';
import AddUpdateEmployee from './components/AddUpdateEmployee';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { GetAllEmployee } from '../../config/DimentionsApi';
import ImportFromUsers from './components/ImportFromUsers';
import AddIcon from '@mui/icons-material/Add';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import DropDown from 'src/components/ui/DropDown';
import GoBack from 'src/components/ui/GoBack';

const EmployeeMain = () => {
  const dataRef = useRef(false);
  const dispatch = useDispatch();
  const { EmployeeList } = useSelector((state) => state.DimentionsSlice);

  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [totalRows, setTotalRows] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);
  const [menu1, setMenu1] = useState(null);

  const body = {
    start_point: 0,
    limit: rowsPerPage1,
  };

  const fetchList = () => {
    setLoading(true);
    dispatch(GetAllEmployee(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setLoading(false);
          setTotalRows(data?.total_rows);
        }
      });
  };

  useEffect(() => {
    if (dataRef.current) return;
    dataRef.current = true;
    fetchList();
  }, []);

  const handlePageChange = useCallback((page) => {
    body.start_point = page - 1;
    fetchList();
  }, []);

  const handlePerRowsChange = useCallback((newPerPage, page) => {
    body.start_point = 0;
    body.limit = newPerPage;
    fetchList();
    setRowsPerPage1(newPerPage);
  }, []);

  return (
    <>
      <Box sx={boxWrapper}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TitleWrapper>
              <GoBack to="/accounts" />
              <HeadTitle>{t('Employee')}</HeadTitle>
              <Wrapper>
                <MuiSubmitBtn
                  text="new"
                  type="button"
                  width="5rem"
                  height="2rem"
                  textSize="16px"
                  startIcon={<AddIcon />}
                  onClick={() => setShow(true)}
                />
                <IconButton onClick={(e) => setMenu1(e.currentTarget)}>
                  <MoreVertIcon />
                </IconButton>
                <DropDown ddlist={[]} ddWidth="9rem" control={menu1} setcontrol={setMenu1}>
                  <ImportFromUsers setMenu1={setMenu1} fetchList={fetchList} />
                </DropDown>
              </Wrapper>
            </TitleWrapper>
          </Grid>
          <Grid item xs={12}>
            <EmployeeTable
              tableData={EmployeeList}
              loading={loading}
              totalRows={totalRows}
              handlePerRowsChange={handlePerRowsChange}
              handlePageChange={handlePageChange}
            />
          </Grid>
        </Grid>
      </Box>

      {show && <AddUpdateEmployee open={show} close={() => setShow(false)} mode="Add" />}
    </>
  );
};

export default EmployeeMain;
