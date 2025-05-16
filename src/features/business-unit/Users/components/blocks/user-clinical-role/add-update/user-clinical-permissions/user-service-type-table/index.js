import React from 'react';
import UserServiceTypeTable from './UserServiceTypeTable';
import { Button, Grid } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { useDispatch } from 'react-redux';
import { handleSTServicesTable } from 'src/features/business-unit/Users/config/UsersSlice';
import { check } from 'prettier';
import { useSelector } from 'react-redux';

const UserServiceTypeTab = () => {
  const dispatch = useDispatch();
  const { serviceTypeServicesList } = useSelector((state) => state.UsersSlice);
  const handleAddRow = () => {
    dispatch(
      handleSTServicesTable({
        check: 'ADD_ROW',
      })
    );
  };

  return (
    <>
      <Grid container my={2} spacing={2}>
        <Grid item xs={12}>
          <UserServiceTypeTable dataTable={serviceTypeServicesList} />
        </Grid>
        <Grid item xs={12}>
          <Button
            type="button"
            variant="outlined"
            color="primary"
            onClick={handleAddRow}
            size="small"
            startIcon={<AddIcon sx={{ fontSize: '1.25rem' }} />}
          >
            Row
          </Button>
        </Grid>
      </Grid>
    </>
  );
};

export default UserServiceTypeTab;
