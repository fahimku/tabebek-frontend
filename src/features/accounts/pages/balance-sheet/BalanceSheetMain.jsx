import { useEffect, useRef, useState } from 'react';
import { HeadTitle, TitleWrapper, Wrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
import { t } from 'i18next';
import { Box, Grid } from '@mui/material';
import FilterGroupIcons from 'src/components/ui/FilterGroupIcons';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { GetBalanceSheetData, getReportCostCenters } from './config/BalanceSheetApi';
// import AccountCategoryListDropdown from './components/AccountCategoryListDropdown';
import BalanceSheetTable from './balance-sheet-table/BalanceSheetTable';
import BalanceSheetTableFilters from './balance-sheet-table/BalanceSheetTableFilters';
import moment from 'moment';
import { GetReportBUApi } from 'src/features/reports/config/ReportsApi';
import { getComparisonPeriods } from './balance-sheet-table/utils';

const ProfitAndLossMain = () => {
  const fetchRef = useRef();
  const dispatch = useDispatch();
  const { balanceSheetList, balanceSheetFilters } = useSelector((state) => state.BalanceSheetSlice);
  const { reportBUList } = useSelector((state) => state.ReportsSlice);
  const { userData } = useSelector((state) => state.AuthSlice);

  const [isShow, setIsShow] = useState(true);
  const [refresh, setRefresh] = useState(false);
  const [searchResults, setSearchResults] = useState([]);

  const fetchList = (key) => {
    const dates = getComparisonPeriods(
      balanceSheetFilters?.filter_date_date_type,
      balanceSheetFilters?.filter_date,
      balanceSheetFilters?.comparisonObj
    );
    //  ['11-06-2025', '11-05-2025'];
    var bArr = balanceSheetFilters?.business_unit_id?.map((item) => {
      return {
        id: item?.id,
        name: item?.name,
      };
    });

    var dArr = balanceSheetFilters?.dimensions?.map((item) => {
      return {
        id: item?.id,
        name: item?.name,
        type: balanceSheetFilters?.type,
      };
    });
    var cArr = balanceSheetFilters?.cost_center?.map((item) => {
      return {
        id: item?.id,
        name: item?.cost_center_name,
      };
    });
    const body = {
      business_unit_id: bArr || [],
      dimensions: dArr || [],
      cost_center: cArr || [],
      filter_dates: dates || [], // dates?.length > 0 ? dates : [moment().format('DD-MM-YYYY')],
      status: key ? '' : 'Approved',
    };
    dispatch(GetBalanceSheetData(body));
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    if (userData?.id && reportBUList?.length === 0) {
      dispatch(GetReportBUApi(userData?.id));
    }
    dispatch(getReportCostCenters());
    fetchList(balanceSheetFilters?.filterKeys?.includes('include_draft'));
  }, []);

  const handleFilter = () => {
    setIsShow(!isShow);
  };

  const handleRefresh = () => {
    setRefresh(true);
    fetchList(balanceSheetFilters?.filterKeys?.includes('include_draft'));
  };

  return (
    <>
      <TitleWrapper>
        <GoBack to="/accounts" />
        <HeadTitle>{t('Balance Sheet')}</HeadTitle>
        <Wrapper>
          {/* <FilterGroupIcons isShow={isShow} handleFilter={handleFilter} handleRefresh={handleRefresh} /> */}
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

export default ProfitAndLossMain;
