import { Box, Grid, IconButton, MenuItem, TableCell, TableRow } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiPagination from '../../../components/form/MuiPagination';
import MuiTextField from '../../../components/form/MuiTextField';
import MuiTable from '../../../components/ui/MuiTable';
import NoData from '../../../components/ui/NoData';
import { GetReviewApr, GetUcafData, ViewReviewApr } from '../config/ApprovalApi';
import MuiDatePicker from '../../../components/form/MuiDatePicker';
import ReviewedModal from '../utils/ReviewedModal';
import UcafModal from '../utils/UcafModal';
import { debounceFunc, getDateFormate, getToday } from '../../../constants/helper';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import DropDown from '../../../components/ui/DropDown';
import SearchInvoicePatient from 'src/features/billing/blocks/invoice-blocks/invoice-table/SearchInvoicePatient';
import { handleEmptyData } from '../config/ApprovalSlice';

const ReviewedApprovals = () => {
  const dispatch = useDispatch();
  const aprlNoRef = useRef();
  const { control, watch, setValue } = useForm({
    defaultValues: {
      start_date: getToday(),
      end_date: getToday(),
      patient_id: '',
      approval_number: '',
    },
  });
  const { reviewAprList } = useSelector((state) => state.ApprovalSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { reviewed_approval } = roleHasPermissionList;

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
    end_date: getDateFormate(watch('end_date')) || getToday(getToday()),
    patient_id: watch('patient_id'),
    approval_number: watch('approval_number'),
    search: '',
  };

  useEffect(() => {
    dispatch(GetReviewApr(body));
  }, [page1, rowsPerPage1]);

  const handlePatientName = (newValue) => {
    setValue('patient_id', newValue || '');
    body.patient_id = newValue || '';
    dispatch(GetReviewApr(body));
  };

  const handleAprNo = debounceFunc((newValue) => {
    aprlNoRef.current = newValue;
    body.draft_number = aprlNoRef.current;
    return dispatch(GetReviewApr(body));
  }, 1000);

  const handleStartDate = (newValue) => {
    body.start_date = getDateFormate(newValue);
    dispatch(GetReviewApr(body));
  };

  const handleEndDate = (newValue) => {
    body.end_date = getDateFormate(newValue);
    dispatch(GetReviewApr(body));
  };

  return (
    <>
      <Grid container spacing={2} marginTop marginBottom component="form" noValidate>
        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <SearchInvoicePatient fetchData={handlePatientName} />
        </Grid>
        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <MuiTextField
            name="approval_number"
            label={t('Approval Number')}
            required={false}
            changehandler={(newValue) => handleAprNo(newValue)}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <MuiDatePicker
            name="start_date"
            label={t('start_date')}
            maxDate={watch('end_date')}
            inputFormat="dd-MM-yyyy"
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
        {reviewAprList?.total_rows !== 0 ? (
          <>
            <MuiTable headlist={tableHead}>
              {reviewAprList?.data?.map((item, index) => (
                <TableRow key={item?.id}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>{item?.appointment_date}</TableCell>
                  <TableCell>{item?.approval_number}</TableCell>
                  <TableCell>{item?.patient_name}</TableCell>
                  <TableCell>{item?.patient_mrn}</TableCell>
                  <TableCell>{item?.doctor_name}</TableCell>
                  <TableCell>{item?.insurance_company}</TableCell>
                  <TableCell>reviewed</TableCell>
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
              count={reviewAprList?.total_rows}
            />
          </>
        ) : (
          <NoData value={t('reviewed approvals')} />
        )}
      </Box>
      <DropDown ddlist={[]} control={showDropDown} setcontrol={setShowDropDown}>
        {reviewed_approval?.edit && (
          <MenuItem
            onClick={() => {
              dispatch(ViewReviewApr(selectedId?.id));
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
            dispatch(GetUcafData(selectedId?.id)).then(() => {
              setShowDropDown(null);
              setShow1(true);
            });
          }}
        >
          View Form
        </MenuItem>
        <MenuItem
          disabled={selectedId?.preauth !== null ? false : true}
          onClick={() => {
            window.open(`${selectedId?.preauth}`, '_blank');
            setShowDropDown(null);
          }}
        >
          PreAuth
        </MenuItem>
      </DropDown>
      {show && (
        <ReviewedModal
          open={show}
          close={() => {
            dispatch(handleEmptyData());
            setShow(false);
          }}
          selectedId={selectedId?.id}
        />
      )}
      {show1 && <UcafModal open={show1} close={() => setShow1(false)} />}
    </>
  );
};

export default ReviewedApprovals;

const tableHead = [
  'sr',
  'date',
  'approval number',
  'patient name',
  'patient mrn',
  'doctor name',
  'insurance company',
  'status',
  'action',
];
