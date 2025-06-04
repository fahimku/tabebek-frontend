import { useEffect, useRef, useState } from 'react';
import { HeadTitle, TitleWrapper, Wrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
import { t } from 'i18next';
import { Box, Grid } from '@mui/material';
import FilterGroupIcons from 'src/components/ui/FilterGroupIcons';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { GetBalanceSheetData } from './config/BalanceSheetApi';
// import AccountCategoryListDropdown from './components/AccountCategoryListDropdown';
import BalanceSheetTable from './balance-sheet-table/BalanceSheetTable';
import BalanceSheetTableFilters from './balance-sheet-table/BalanceSheetTableFilters';
import moment from 'moment';
import { getComparisonPeriods } from './balance-sheet-table/utils';

const BalanceSheetMain = () => {
  const fetchRef = useRef();
  const dispatch = useDispatch();
  const { balanceSheetList, balanceSheetFilters } = useSelector((state) => state.BalanceSheetSlice);

  const [isShow, setIsShow] = useState(true);
  const [refresh, setRefresh] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  // console.log('balanceSheetFilters', balanceSheetFilters);

  const fetchList = () => {
    const dates = getComparisonPeriods(
      balanceSheetFilters?.filter_date_date_type,
      balanceSheetFilters?.comparisonObj?.comparison,
      balanceSheetFilters?.comparisonObj?.amount
    );
    console.log(dates);
    return;
    var dArr = [];
    //  balanceSheetFilters?.filter_date?.map((item) => {
    //   return moment(item).format('DD-MM-YYYY');
    // });
    var bArr = balanceSheetFilters?.business_unit_id?.map((item) => {
      return item?.id;
    });
    const body = {
      business_unit_id: bArr || [],
      filter_dates: dArr?.length > 0 ? dArr : [moment().format('DD-MM-YYYY')],
      status: 'Approved',
    };
    dispatch(GetBalanceSheetData(body));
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
        <HeadTitle>{t('Balance Sheet')}</HeadTitle>
        <Wrapper>
          <FilterGroupIcons isShow={isShow} handleFilter={handleFilter} handleRefresh={handleRefresh} />
          {/* <AccountCategoryListDropdown displayData={displayData} /> */}
        </Wrapper>
      </TitleWrapper>
      <Box sx={boxWrapper}>
        <Grid container spacing={2} marginTop>
          <Grid item xs={12}>
            <BalanceSheetTableFilters fetchList={fetchList} />
          </Grid>
          <Grid item xs={12}>
            <BalanceSheetTable tableData={balanceSheetList} />
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default BalanceSheetMain;
