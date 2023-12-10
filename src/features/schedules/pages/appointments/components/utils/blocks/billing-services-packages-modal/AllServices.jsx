import React, { useEffect, useRef, useState } from 'react';
import AddBoxIcon from '@mui/icons-material/AddBox';
import { Grid, TableCell, TableRow } from '@mui/material';
import { t } from 'i18next';
import MuiAutoComplete from '../../../../../../../../components/form/MuiAutoComplete';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiSubmitBtn from '../../../../../../../../components/form/MuiSubmitBtn';
import NoData from '../../../../../../../../components/ui/NoData';
import MuiPagination from '../../../../../../../../components/form/MuiPagination';
import MuiTable from '../../../../../../../../components/ui/MuiTable';
import { SvgIconStyle } from '../../../../../../../../services/shared/sharedStyle';
import MuiTextField from '../../../../../../../../components/form/MuiTextField';
import { BillServicePackages } from '../../../../config/AppointmentApi';
import { handleBillPackageService, handleConsentApiCall } from '../../../../config/AppointmentSlice';
import {
  BUServiceClassification,
  BUServiceSubClassification,
} from '../../../../../../../Inventory/pages/services/config/ServicesApi';

const AllServices = ({ tabvalue }) => {
  const dispatch = useDispatch();
  const fetchRef = useRef();
  const { handleSubmit, control, reset, setValue, watch } = useForm({
    defaultValues: {
      search: '',
      classification_id: '',
      sub_classification_id: '',
    },
  });
  const { serviceClassificationList, serviceSubClassificationList } = useSelector((state) => state.ServiceSlice);
  const { billServicePackagesList, appointmentData, aptUniqueId } = useSelector((state) => state.AppointmentSlice);
  // console.log(billServicePackagesList);

  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);

  const body = {
    start_point: page1,
    limit: rowsPerPage1,
    type: 'Service',
    search: watch('search'),
    classification_id: watch('classification_id'),
    sub_classification_id: watch('sub_classification_id'),
    patient_id: appointmentData?.patient_id,
    bill_type: appointmentData?.patient_type,
    service_type_id: {},
    sub_specialty_id: {},
    practitioner_id: appointmentData?.staff_id?.id,
    unique_id: aptUniqueId,
  };

  const handleFilter = (data) => {
    setPage1(0);
    setRowsPerPage1(10);
    const body = {
      patient_id: appointmentData?.patient_id,
      bill_type: appointmentData?.patient_type,
      start_point: 0,
      limit: 10,
      type: 'Service',
      search: data?.search,
      classification_id: data?.classification_id,
      sub_classification_id: data?.sub_classification_id,
      service_type_id: {},
      sub_specialty_id: {},
      practitioner_id: appointmentData?.staff_id?.id,
      unique_id: aptUniqueId,
    };
    dispatch(BillServicePackages(body));
  };

  useEffect(() => {
    if (tabvalue === 2) {
      if (fetchRef.current) return;
      fetchRef.current = true;
      setPage1(0);
      setRowsPerPage1(10);
      const body = {
        patient_id: appointmentData?.patient_id,
        bill_type: appointmentData?.patient_type,
        start_point: 0,
        limit: 10,
        type: 'Service',
        search: '',
        classification_id: '',
        sub_classification_id: '',
        service_type_id: {},
        sub_specialty_id: {},
        practitioner_id: appointmentData?.staff_id?.id,
        unique_id: aptUniqueId,
      };
      dispatch(BillServicePackages(body));
    }
  }, []);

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

  const handlePage1 = (newValue) => {
    setPage1(newValue);
    body.start_point = newValue;
    dispatch(BillServicePackages(body));
  };

  const handlerowsPerPage1 = (newValue) => {
    setRowsPerPage1(newValue);
    body.start_point = 0;
    body.limit = newValue;
    dispatch(BillServicePackages(body));
  };

  return (
    <Grid container spacing={2} marginTop component="form" noValidate onSubmit={handleSubmit(handleFilter)}>
      <Grid item xs={12} md={3}>
        <MuiTextField
          name="search"
          label={t('search')}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={3}>
        <MuiAutoComplete
          name="classification_id"
          label={t('classification')}
          control={control}
          list={serviceClassificationList}
          getOptionLabel={(option) => option.name || ''}
          changehandler={(data) => {
            setValue('sub_classification_id', {});
            dispatch(BUServiceSubClassification(data?.id));
          }}
          onOpen={() => {
            dispatch(BUServiceClassification());
          }}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={3}>
        <MuiAutoComplete
          name="sub_classification_id"
          label={t('sub_classification')}
          control={control}
          list={serviceSubClassificationList}
          getOptionLabel={(option) => option.name || ''}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={3}>
        <MuiSubmitBtn text={t('filters')} />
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

export default AllServices;

const serviceTitles = ['code', 'description', 'price', 'net_amount', 'action'];
