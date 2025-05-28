import React, { useEffect, useRef, useState } from 'react';
import { Box, Grid } from '@mui/material';
import { t } from 'i18next';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import AddIcon from '@mui/icons-material/Add';
import { HeadTitle, TitleWrapper, Wrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import ChartOfAccountsTable from './components/ChartOfAccountsTable';
import AddUpdateChartOfAccount from './components/AddUpdateChartOfAccount';
import GoBack from 'src/components/ui/GoBack';
import FilterGroupIcons from 'src/components/ui/FilterGroupIcons';
import { GetAllAccountsTree } from '../../config/AccountsApi';
import { useDispatch } from 'react-redux';
import ChartOfAccountsListDropdown from './components/ChartOfAccountsListDropdown';
import { useSelector } from 'react-redux';

const ChartOfAccount = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { accountsTreeList } = useSelector((state) => state.AccountsSlice);

  const [show, setShow] = useState(false);
  const [isShow, setIsShow] = useState(true);
  const [refresh, setRefresh] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const displayData = searchResults.length > 0 ? searchResults : accountsTreeList;

  const fetchList = () => {
    dispatch(GetAllAccountsTree());
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    fetchList();
  }, []);

  const handleFilter = () => {
    setIsShow(!isShow);
  };

  const handleRefresh = () => {
    setRefresh(true);
    fetchList();
  };

  return (
    <>
      <TitleWrapper>
        <GoBack to="/accounts" />
        <HeadTitle>{t('Chart Of Account')}</HeadTitle>
        <Wrapper>
          <FilterGroupIcons isShow={isShow} handleFilter={handleFilter} handleRefresh={handleRefresh} />
          <MuiSubmitBtn
            text="new"
            type="button"
            width="5rem"
            height="2rem"
            textSize="16px"
            startIcon={<AddIcon />}
            onClick={() => setShow(true)}
          />
          <ChartOfAccountsListDropdown displayData={displayData} />
        </Wrapper>
      </TitleWrapper>
      <Box sx={boxWrapper}>
        <Grid container spacing={2} marginTop>
          <ChartOfAccountsTable
            tableData={displayData}
            isShow={isShow}
            refresh={refresh}
            setSearchResults={setSearchResults}
          />
        </Grid>
      </Box>
      {show && <AddUpdateChartOfAccount open={show} close={() => setShow(false)} mode="Add" item={null} />}
    </>
  );
};

export default ChartOfAccount;
