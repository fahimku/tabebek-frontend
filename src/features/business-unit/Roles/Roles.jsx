import { Box, Grid } from '@mui/material';
import React, { useState } from 'react';
import AddIcon from '@mui/icons-material/Add';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { GetRolesList } from './config/RolesApi';
import { HeadTitle, TitleWrapper, boxWrapper } from '../../../services/shared/sharedStyle';
import GoBack from '../../../components/ui/GoBack';
import { t } from 'i18next';
import MuiSubmitBtn from '../../../components/form/MuiSubmitBtn';
import ManageRoleTable from './components/ManageRoleTable';

const Roles = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { rolesList } = useSelector((state) => state.RolesSlice);

  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);
  const [loading, setLoading] = useState(false);
  const [totalRows, setTotalRows] = useState(0);

  const body = {
    start_point: page1,
    limit: rowsPerPage1,
  };

  useEffect(() => {
    setLoading(true);
    dispatch(GetRolesList(body)).then(({ data }) => {
      if (data) {
        setTotalRows(data?.total_rows);
      }
      setLoading(false);
    });
  }, [page1, rowsPerPage1]);

  return (
    <>
      <Box sx={boxWrapper}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TitleWrapper>
              <HeadTitle>
                <GoBack to="/settings" />
                {t('manage roles')}
              </HeadTitle>
              <MuiSubmitBtn
                text={t('new')}
                width="5rem"
                height="2rem"
                type="button"
                onClick={() => navigate('/users/roles/create')}
                startIcon={<AddIcon />}
              />
            </TitleWrapper>
          </Grid>
          <Grid item xs={12}>
            <ManageRoleTable tableData={rolesList?.data} body={body} loading={loading} totalRows={totalRows} />
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default Roles;
