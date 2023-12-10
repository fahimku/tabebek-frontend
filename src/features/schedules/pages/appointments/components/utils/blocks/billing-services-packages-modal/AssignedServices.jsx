import React, { useCallback, useEffect, useRef, useState } from 'react';
import AddBoxIcon from '@mui/icons-material/AddBox';
import { Grid, TableCell, TableRow } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import NoData from '../../../../../../../../components/ui/NoData';
import MuiPagination from '../../../../../../../../components/form/MuiPagination';
import MuiTable from '../../../../../../../../components/ui/MuiTable';
import { SvgIconStyle } from '../../../../../../../../services/shared/sharedStyle';
import MuiTextField from '../../../../../../../../components/form/MuiTextField';
import { BillAssignedServicePackages } from '../../../../config/AppointmentApi';
import { handleBillPackageService, handleConsentApiCall } from '../../../../config/AppointmentSlice';
import { debounceFunc } from 'src/constants/helper';

const AssignedServices = ({ tabvalue }) => {
  const dispatch = useDispatch();
  const searchRef = useRef('');
  const fetchRef = useRef(false);
  const { control, watch } = useForm({
    defaultValues: {
      search: '',
    },
  });
  fetchRef.current = false;
  const { billServicePackagesList, appointmentData, aptUniqueId } = useSelector((state) => state.AppointmentSlice);

  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);

  const body = {
    start_point: page1,
    limit: rowsPerPage1,
    type: 'Service',
    search: watch('search'),
    patient_id: appointmentData?.patient_id,
    bill_type: appointmentData?.patient_type,
    specialty_id: appointmentData?.specialty_id,
    sub_specialty_id: appointmentData?.sub_specialty_id,
    practitioner_id: appointmentData?.staff_id?.id,
    unique_id: aptUniqueId,
  };

  const fetchList = () => {
    setPage1(0);
    setRowsPerPage1(10);
    body.start_point = 0;
    body.limit = 10;
    body.search = searchRef.current;
    dispatch(BillAssignedServicePackages(body));
  };

  useEffect(() => {
    if (tabvalue === 0) {
      if (fetchRef.current) {
        fetchRef.current = false;
        return;
      }
      fetchRef.current = true;
      fetchList();
    }
  }, []);

  const handleSearch = useCallback(
    debounceFunc((newValue) => {
      searchRef.current = newValue;
      body.search = searchRef.current;
      return fetchList();
    }, 1000),
    []
  );

  const handlePage1 = (newValue) => {
    setPage1(newValue);
    body.start_point = newValue;
    dispatch(BillAssignedServicePackages(body));
  };

  const handlerowsPerPage1 = (newValue) => {
    setRowsPerPage1(newValue);
    body.start_point = 0;
    body.limit = newValue;
    dispatch(BillAssignedServicePackages(body));
  };

  const handleAdd = (item) => {
    dispatch(handleConsentApiCall(false));
    dispatch(
      handleBillPackageService({
        check: 'add',
        item,
        listType: 'Service',
      })
    );
  };

  return (
    <Grid container spacing={2} marginTop component="form" noValidate>
      <Grid item xs={12} md={6}>
        <MuiTextField
          innerRef={searchRef}
          name="search"
          label={t('search')}
          changehandler={(newValue) => handleSearch(newValue)}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12}>
        {billServicePackagesList?.total_rows !== 0 ? (
          <>
            <MuiTable headlist={serviceTitles}>
              {billServicePackagesList?.data?.map((item) => (
                <TableRow hover key={item?.id}>
                  <TableCell>{item?.service_code}</TableCell>
                  <TableCell>{item?.service_description_english}</TableCell>
                  <TableCell>{item?.price}</TableCell>
                  <TableCell>{item?.net_amount}</TableCell>
                  <TableCell align="center">
                    <AddBoxIcon sx={SvgIconStyle} onClick={() => handleAdd(item)} />
                  </TableCell>
                </TableRow>
              ))}
            </MuiTable>

            <MuiPagination
              page={page1}
              rowsPerPage={rowsPerPage1}
              setPage={(newValue) => handlePage1(newValue)}
              setRowsPerPage={(newValue) => handlerowsPerPage1(newValue)}
              label={t('items per page')}
              count={billServicePackagesList?.total_rows}
            />
          </>
        ) : (
          <NoData value={t('services')} />
        )}
      </Grid>
    </Grid>
  );
};

export default AssignedServices;

const serviceTitles = ['code', 'description', 'price', 'net_amount', 'action'];
