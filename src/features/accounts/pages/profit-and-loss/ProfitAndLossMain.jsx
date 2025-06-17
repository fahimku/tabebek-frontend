import { useEffect, useRef, useState } from 'react';
import { HeadTitle, TitleWrapper, Wrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
import { t } from 'i18next';
import { Box, Grid } from '@mui/material';
import FilterGroupIcons from 'src/components/ui/FilterGroupIcons';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { GetprofitLossData } from './config/ProfitLossApi';
// import AccountCategoryListDropdown from './components/AccountCategoryListDropdown';
import ProfitLossTable from './profit-loss-sheet-table/ProfitLossTable';
import ProfitLossTableFilters from './profit-loss-sheet-table/ProfitLossTableFilters';
import { getComparisonPeriods } from './profit-loss-sheet-table/utils';
import { GetReportBUApi } from 'src/features/reports/config/ReportsApi';
import { getReportCostCenters } from '../balance-sheet/config/BalanceSheetApi';

const ProfitAndLossMain = () => {
  const fetchRef = useRef();
  const dispatch = useDispatch();
  const { profitLossList, profitLossFilters } = useSelector((state) => state.ProfitAndLossSlice);
  const { reportBUList } = useSelector((state) => state.ReportsSlice);
  const { userData } = useSelector((state) => state.AuthSlice);

  const [isShow, setIsShow] = useState(true);
  const [refresh, setRefresh] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  console.log('profitLossFilters', profitLossFilters);

  const fetchList = () => {
    const dates = getComparisonPeriods(
      profitLossFilters?.filter_date_date_type,
      profitLossFilters?.comparisonObj,
      profitLossFilters?.filter_date
    );
    // console.log({ dates });
    // return;
    var bArr = profitLossFilters?.business_unit_id?.map((item) => {
      return {
        id: item?.id,
        name: item?.name,
      };
    });

    var dArr = profitLossFilters?.dimensions?.map((item) => {
      return {
        id: item?.id,
        name: item?.name,
        type: profitLossFilters?.type,
      };
    });
    var cArr = profitLossFilters?.cost_center?.map((item) => {
      return {
        id: item?.id,
        name: item?.cost_center_name,
      };
    });
    const body = {
      business_unit_id: bArr || [],
      dimensions: dArr || [],
      cost_center: cArr || [],
      filter_dates: dates,
      // [
      //   {
      //     start_date: '11-06-2025',
      //     end_date: '11-06-2025',
      //   },
      //   {
      //     start_date: '01-05-2025',
      //     end_date: '31-05-2025',
      //   },
      // ],
      status: 'Approved',
    };
    dispatch(GetprofitLossData(body));
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    if (userData?.id && reportBUList?.length === 0) {
      dispatch(GetReportBUApi(userData?.id));
    }
    dispatch(getReportCostCenters());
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
        <HeadTitle>{t('Profit & Loss')}</HeadTitle>
        <Wrapper>
          {/* <FilterGroupIcons isShow={isShow} handleFilter={handleFilter} handleRefresh={handleRefresh} /> */}
          {/* <AccountCategoryListDropdown displayData={displayData} /> */}
        </Wrapper>
      </TitleWrapper>
      <Box sx={boxWrapper}>
        <Grid container spacing={2} marginTop>
          <Grid item xs={12}>
            <ProfitLossTableFilters fetchList={fetchList} />
          </Grid>
          <Grid item xs={12}>
            <ProfitLossTable tableData={profitLossList} />
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default ProfitAndLossMain;
