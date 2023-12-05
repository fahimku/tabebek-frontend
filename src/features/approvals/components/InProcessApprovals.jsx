import { Box, Grid, IconButton, MenuItem, TableCell, TableRow } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiPagination from '../../../components/form/MuiPagination';
import MuiTable from '../../../components/ui/MuiTable';
import NoData from '../../../components/ui/NoData';
import { GetInprocessApprovalUcaf, GetInprocessApr, ViewInprocessApr } from '../config/ApprovalApi';
import MuiDatePicker from '../../../components/form/MuiDatePicker';
import InprocessModal from '../utils/InprocessModal';
import { getDateFormate, getToday } from '../../../constants/helper';
import UcafModal from '../utils/UcafModal';
import { handleInprogressTable } from '../config/ApprovalSlice';
import DropDown from '../../../components/ui/DropDown';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import SearchInvoicePatient from 'src/features/billing/blocks/invoice-blocks/invoice-table/SearchInvoicePatient';

const InProcessApprovals = () => {
  const dispatch = useDispatch();
  const { control, watch, setValue } = useForm({
    defaultValues: {
      start_date: getToday(),
      end_date: getToday(),
      patient_id: '',
    },
  });
  const { inProgressAprList } = useSelector((state) => state.ApprovalSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { in_process_approval } = roleHasPermissionList;

  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);
  const [show, setShow] = useState(false);
  const [show1, setShow1] = useState(false);
  const [showDropDown, setShowDropDown] = useState(null);
  const [selectedId, setSelectedId] = useState(null);

  const body = {
    start_point: page1,
    limit: rowsPerPage1,
    start_date: getDateFormate(watch('start_date')),
    end_date: getDateFormate(watch('end_date')),
    patient_id: watch('patient_id'),
  };

  useEffect(() => {
    dispatch(GetInprocessApr(body));
  }, [page1, rowsPerPage1]);

  const handlePatientName = (newValue) => {
    setValue('patient_id', newValue || '');
    body.patient_id = newValue || '';
    dispatch(GetInprocessApr(body));
  };

  const handleStartDate = (newValue) => {
    body.start_date = getDateFormate(newValue);
    dispatch(GetInprocessApr(body));
  };

  const handleEndDate = (newValue) => {
    body.end_date = getDateFormate(newValue);
    dispatch(GetInprocessApr(body));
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
            maxDate={watch('end_date')}
            handleChange={(newValue) => handleStartDate(newValue)}
            inputFormat="dd-MM-yyyy"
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
            minDate={watch('start_date')}
            handleChange={(newValue) => handleEndDate(newValue)}
            inputFormat="dd-MM-yyyy"
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
      </Grid>
      <Box mt={3}>
        {inProgressAprList?.total_rows !== 0 ? (
          <>
            <MuiTable headlist={tableHead}>
              {inProgressAprList?.data?.map((item, index) => (
                <TableRow key={item?.id}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>{item?.appointment_date}</TableCell>
                  <TableCell>{item?.patient_name}</TableCell>
                  <TableCell>{item?.patient_mrn}</TableCell>
                  <TableCell>{item?.doctor_name}</TableCell>
                  <TableCell>{item?.insurance_company}</TableCell>
                  <TableCell>inProcess</TableCell>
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
              label={t('in process per page')}
              count={inProgressAprList?.total_rows}
            />
          </>
        ) : (
          <NoData value={t('in-process approvals')} />
        )}
      </Box>
      <DropDown ddlist={[]} control={showDropDown} setcontrol={setShowDropDown}>
        {in_process_approval?.edit && (
          <MenuItem
            onClick={() => {
              dispatch(ViewInprocessApr(selectedId?.id)).then(() => {
                dispatch(
                  handleInprogressTable({
                    check: 'checkedArr',
                  })
                );
                setShowDropDown(null);
                setShow(true);
              });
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
            dispatch(GetInprocessApprovalUcaf(selectedId?.id)).then(() => {
              setShowDropDown(null);
              setShow1(true);
            });
          }}
        >
          View Form
        </MenuItem>
      </DropDown>
      {show && <InprocessModal open={show} close={() => setShow(false)} selectedId={selectedId?.id} />}
      {show1 && <UcafModal open={show1} close={() => setShow1(false)} />}
    </>
  );
};

export default InProcessApprovals;

const tableHead = ['sr', 'date', 'patient name', 'patient mrn', 'doctor name', 'insurance company', 'status', 'action'];
