import { useEffect, useRef, useState } from 'react';
import { HeadTitle, TitleWrapper, Wrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import AddUpdateAccountCategory from './components/AddUpdateAccountCategory';
import GoBack from 'src/components/ui/GoBack';
import { t } from 'i18next';
import AddIcon from '@mui/icons-material/Add';
import { Box, Grid } from '@mui/material';
import CategoryTreeTable from './components/category-data-table/CategoryTreeTable';
import FilterGroupIcons from 'src/components/ui/FilterGroupIcons';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { GetAccountTypesTree } from '../../../config/AccountsApi';
import AccountCategoryListDropdown from './components/AccountCategoryListDropdown';

function AccountsCategory() {
  const fetchRef = useRef();
  const dispatch = useDispatch();
  const { categoryTreeList } = useSelector((state) => state.AccountsSlice);

  const [show, setShow] = useState(false);
  const [isShow, setIsShow] = useState(true);
  const [refresh, setRefresh] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const displayData = searchResults.length > 0 ? searchResults : categoryTreeList;

  const fetchList = () => {
    dispatch(GetAccountTypesTree());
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
        <GoBack to="/accounts/chart-of-account" />
        <HeadTitle>{t('Account Types')}</HeadTitle>
        <Wrapper>
          <FilterGroupIcons isShow={isShow} handleFilter={handleFilter} handleRefresh={handleRefresh} />
          <MuiSubmitBtn
            text="new"
            type="button"
            width="5rem"
            height="2rem"
            textSize="16px"
            startIcon={<AddIcon />}
            onClick={() => {
              setShow(true);
            }}
          />
          <AccountCategoryListDropdown displayData={displayData} />
        </Wrapper>
      </TitleWrapper>
      <Box sx={boxWrapper}>
        <Grid container spacing={2} marginTop>
          <CategoryTreeTable
            tableData={displayData}
            isShow={isShow}
            refresh={refresh}
            setSearchResults={setSearchResults}
          />
        </Grid>
      </Box>

      {show && <AddUpdateAccountCategory open={show} close={() => setShow(false)} mode="Add" item={null} />}
    </>
  );
}

export default AccountsCategory;
