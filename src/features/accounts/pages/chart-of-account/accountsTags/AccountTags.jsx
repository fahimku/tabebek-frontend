import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useState } from 'react';
import { Box, Grid } from '@mui/material';
import { HeadTitle, TitleWrapper, Wrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import MuiTextField from 'src/components/form/MuiTextField';
import { t } from 'i18next';
import AddUpdateAccountTag from './components/AddUpdateAccountTag';
import GoBack from 'src/components/ui/GoBack';
import { GetAccTags } from '../../../config/AccountsApi';
import TagTable from './components/tag-data-table/TagTable';
import { useRef } from 'react';
import AddIcon from '@mui/icons-material/Add';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';

const AccountTags = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef();
  const { AccTagsList } = useSelector((state) => state.AccountsSlice);

  const [show, setShow] = useState(false);
  const [search, setSearch] = useState('');
  const [data, setData] = useState([]);

  useEffect(() => {
    setData(AccTagsList);
  }, [AccTagsList]);

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    dispatch(
      GetAccTags({
        name: 'Administrative',
        other_name: 'Administrative - 1',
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

    const newArr = AccTagsList?.filter((item) => {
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
      <TitleWrapper>
        <GoBack to="/accounts/chart-of-account" />
        <HeadTitle>{t('Account Tags')}</HeadTitle>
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
      <Box sx={boxWrapper}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TagTable filters={filters} tableData={data} />
          </Grid>
        </Grid>
      </Box>

      {show && <AddUpdateAccountTag open={show} close={() => setShow(false)} item={null} />}
    </>
  );
};

export default AccountTags;
// useEffect(() => {
//   if (confirm) {
//     dispatch(
//       DeleteLevel({
//         id: item?.id,
//       })
//     );
//     dispatch(
//       handleAccTagsList({
//         check: 'delete',
//         item: item,
//       })
//     );
//     setConfirm(false);
//     setOpenDelete(false);
//   }
// }, [confirm]);
