import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useState } from 'react';
import { Box, Grid } from '@mui/material';
import { HeadTitle, TitleWrapper, Wrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import MuiTextField from 'src/components/form/MuiTextField';
import { t } from 'i18next';
import AddUpdateAccountLevel from './components/AddUpdateAccountLevel';
import GoBack from 'src/components/ui/GoBack';
import { GetAllLevels } from '../../../config/AccountsApi';
import LevelTable from './components/level-data-table/LevelTable';
import { useRef } from 'react';
import AddIcon from '@mui/icons-material/Add';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import NoData from 'src/components/ui/NoData';

const AccountLevels = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef();
  const { levelList } = useSelector((state) => state.AccountsSlice);

  const [show, setShow] = useState(false);
  const [search, setSearch] = useState('');
  const [data, setData] = useState([]);

  useEffect(() => {
    setData(levelList);
  }, [levelList]);

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    dispatch(
      GetAllLevels({
        search: '',
      })
    )
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setData(data?.data);
        }
      });
  }, []);

  const handleSearch = (newValue) => {
    setSearch(newValue);

    const newArr = levelList?.filter((item) => {
      if (newValue === '') {
        return item;
      } else if (item.level_number?.toString()?.toLowerCase().includes(newValue?.toLowerCase())) {
        return item;
      } else if (item.level?.toLowerCase().includes(newValue?.toLowerCase())) {
        return item;
      } else if (item.arabic_level?.toLowerCase().includes(newValue?.toLowerCase())) {
        return item;
      } else if (item.length?.toString()?.toLowerCase().includes(newValue?.toLowerCase())) {
        return item;
      }
    });
    setData(newArr);
    console.log('newArr', newArr);
  };

  const filters = (
    <Grid container marginTop spacing={2}>
      <Grid item xs={6}>
        <MuiTextField
          name="search"
          label={t('Search')}
          inputValue={search}
          changehandler={(newValue) => handleSearch(newValue)}
        />
      </Grid>
    </Grid>
  );

  return (
    <>
      <Box sx={boxWrapper}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TitleWrapper>
              <GoBack to="/accounts" />
              <HeadTitle>{t('Account Levels')}</HeadTitle>
              <Wrapper>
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
              </Wrapper>
            </TitleWrapper>
            <Grid item xs={12}>
              {data?.length !== 0 ? <LevelTable filters={filters} tableData={data} /> : ''}
            </Grid>
          </Grid>
        </Grid>
      </Box>

      {show && <AddUpdateAccountLevel open={show} close={() => setShow(false)} item={null} />}
    </>
  );
};

export default AccountLevels;
// useEffect(() => {
//   if (confirm) {
//     dispatch(
//       DeleteLevel({
//         id: item?.id,
//       })
//     );
//     dispatch(
//       handleLevelList({
//         check: 'delete',
//         item: item,
//       })
//     );
//     setConfirm(false);
//     setOpenDelete(false);
//   }
// }, [confirm]);
