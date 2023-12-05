import React, { useEffect, useRef } from 'react';
import { useDispatch } from 'react-redux';
import { useState } from 'react';
import { Box, Grid } from '@mui/material';
import { HeadTitle, TitleWrapper, Wrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { t } from 'i18next';
import GoBack from 'src/components/ui/GoBack';
import CostCenterTable from './components/CostCenterTable';
import AddIcon from '@mui/icons-material/Add';
import { GetAllCostCenter } from '../../config/AccountsApi';
import AddUpdateCostCenter from './components/AddUpdateCostCenter';

const AccountCostCenter = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);

  const [show, setShow] = useState(false);

  const body = {
    start_point: 0,
    limit: 10,
    search: '',
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    dispatch(GetAllCostCenter(body));
  }, []);

  return (
    <>
      <Box sx={boxWrapper}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TitleWrapper>
              {/* <GoBack to="/accounts" /> */}
              <HeadTitle>{t('Cost Center')}</HeadTitle>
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
              </Wrapper>
            </TitleWrapper>
          </Grid>
          <CostCenterTable />
        </Grid>
      </Box>

      {show && <AddUpdateCostCenter open={show} close={() => setShow(false)} mode="Add" item={null} />}
    </>
  );
};

export default AccountCostCenter;
