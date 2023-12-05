import { Box, Grid, IconButton, MenuItem, TableCell, TableRow } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiPagination from '../../../components/form/MuiPagination';
import MuiTable from '../../../components/ui/MuiTable';
import NoData from '../../../components/ui/NoData';
import { GetPendingApprovalUcaf, GetPendingApr, ViewPendingApr } from '../config/ApprovalApi';
import MuiDatePicker from '../../../components/form/MuiDatePicker';
import PendingModal from '../utils/PendingModal';
import { getDateFormate, getToday } from '../../../constants/helper';
import DropDown from '../../../components/ui/DropDown';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import UcafModal from '../utils/UcafModal';
import SearchInvoicePatient from 'src/features/billing/blocks/invoice-blocks/invoice-table/SearchInvoicePatient';

const PendingApprovals = () => {
  const dispatch = useDispatch();
  const { control, watch, setValue } = useForm({
    defaultValues: {
      start_date: getToday(),
      end_date: getToday(),
      patient_id: '',
    },
  });
  const { pendingAprList } = useSelector((state) => state.ApprovalSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { pending_approval } = roleHasPermissionList;

  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);
  const [show, setShow] = useState(false);
  const [show1, setShow1] = useState(false);
  const [showDropDown, setShowDropDown] = useState(null);
  const [selectedId, setSelectedId] = useState(null);

  const body = {
    start_point: page1,
    limit: rowsPerPage1,
    start_date: getDateFormate(watch('start_date')) || getDateFormate(getToday()),
    end_date: getDateFormate(watch('end_date')) || getDateFormate(getToday()),
    patient_id: watch('patient_id'),
  };

  useEffect(() => {
    dispatch(GetPendingApr(body));
  }, [page1, rowsPerPage1]);

  const handlePatientName = (newValue) => {
    setValue('patient_id', newValue || '');
    body.patient_id = newValue || '';
    dispatch(GetPendingApr(body));
  };

  const handleStartDate = (newValue) => {
    body.start_date = getDateFormate(newValue);
    dispatch(GetPendingApr(body));
  };

  const handleEndDate = (newValue) => {
    body.end_date = getDateFormate(newValue);
    dispatch(GetPendingApr(body));
  };

  return (
    <>
      <Grid container spacing={2} marginTop marginBottom component="form" noValidate>
        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <SearchInvoicePatient fetchData={handlePatientName} />
        </Grid>
        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <MuiDatePicker
            name="start_date"
            label={t('start_date')}
            inputFormat="dd-MM-yyyy"
            maxDate={watch('end_date')}
            handleChange={(newValue) => handleStartDate(newValue)}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <MuiDatePicker
            name="end_date"
            label={t('End Date')}
            inputFormat="dd-MM-yyyy"
            minDate={watch('start_date')}
            handleChange={(newValue) => handleEndDate(newValue)}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
      </Grid>
      <Box mt={3}>
        {pendingAprList?.total_rows !== 0 ? (
          <>
            <MuiTable headlist={pendingTableHead}>
              {pendingAprList?.data?.map((item, index) => (
                <TableRow key={item?.id}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>{item?.appointment_date}</TableCell>
                  <TableCell>{item?.patient_name}</TableCell>
                  <TableCell>{item?.patient_mrn}</TableCell>
                  <TableCell>{item?.doctor_name}</TableCell>
                  <TableCell>{item?.insurance_company}</TableCell>
                  <TableCell>pending</TableCell>
                  <TableCell align="center">
                    <IconButton
                      onClick={(event) => {
                        setShowDropDown(event.currentTarget);
                        setSelectedId(item);
                      }}
                    >
                      <MoreVertIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </MuiTable>
            <MuiPagination
              page={page1}
              rowsPerPage={rowsPerPage1}
              setPage={setPage1}
              setRowsPerPage={setRowsPerPage1}
              label={t('pending approvals per page')}
              count={pendingAprList?.total_rows}
            />
          </>
        ) : (
          <NoData value={t('pending approvals')} />
        )}
      </Box>
      <DropDown ddlist={[]} control={showDropDown} setcontrol={setShowDropDown}>
        {pending_approval?.edit && (
          <MenuItem
            onClick={() => {
              dispatch(ViewPendingApr(selectedId?.id));
              setShow(true);
              setShowDropDown(null);
            }}
          >
            Edit
          </MenuItem>
        )}
        <MenuItem
          onClick={() => {
            setShowDropDown(null);
            window.open(`/clinical/patient-view/${selectedId?.id}/${selectedId?.patient_id}#vital-signs/`, '_blank');
          }}
        >
          Clinical
        </MenuItem>
        <MenuItem
          onClick={() => {
            dispatch(GetPendingApprovalUcaf(selectedId?.id)).then(() => {
              setShowDropDown(null);
              setShow1(true);
            });
          }}
        >
          View Form
        </MenuItem>
      </DropDown>
      {show && <PendingModal open={show} close={() => setShow(false)} id={selectedId?.id} />}
      {show1 && <UcafModal open={show1} close={() => setShow1(false)} />}
    </>
  );
};

export default PendingApprovals;

const pendingTableHead = [
  'sr',
  'date',
  'patient name',
  'patient mrn',
  'doctor name',
  'insurance company',
  'status',
  'action',
];
