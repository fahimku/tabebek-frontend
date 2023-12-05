import { Box, Grid, IconButton, MenuItem, TableCell, TableRow } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiPagination from '../../../components/form/MuiPagination';
import MuiTextField from '../../../components/form/MuiTextField';
import MuiTable from '../../../components/ui/MuiTable';
import NoData from '../../../components/ui/NoData';
import { GetCompletedApprovalUcaf, GetCompletedApr, ViewCompletedApr } from '../config/ApprovalApi';
import MuiDatePicker from '../../../components/form/MuiDatePicker';
import CompletedModal from '../utils/CompletedModal';
import { debounceFunc, getDateFormate, getToday } from '../../../constants/helper';
import UcafModal from '../utils/UcafModal';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import DropDown from '../../../components/ui/DropDown';
import { InvoiceToolbar } from 'src/features/patients/utils/patient-treatmentnotes/treatmentnote-print';
import PerformaPrint from 'src/features/billing/blocks/invoicesPrintFormates/PerformaPrint';
import { GenerateInvoicePdf } from 'src/features/billing/config/BillingApi';
import SearchInvoicePatient from 'src/features/billing/blocks/invoice-blocks/invoice-table/SearchInvoicePatient';

const CompleteApprovals = () => {
  const dispatch = useDispatch();
  const aprlNoRef = useRef();
  const { control, watch, setValue } = useForm({
    defaultValues: {
      start_date: getToday(),
      end_date: getToday(),
      approval_number: '',
      search: '',
      patient_id: '',
    },
  });
  const { completedAprList, completedApprovalUcafList } = useSelector((state) => state.ApprovalSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { complete_approval } = roleHasPermissionList;

  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);
  const [show, setShow] = useState(false);
  const [show1, setShow1] = useState(false);
  const [completedId, setCompletedId] = useState(null);
  const [showDropDown, setShowDropDown] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  const [printAbleInvoice, setPrintAbleInvoice] = useState({});

  const body = {
    start_point: page1,
    limit: rowsPerPage1,
    start_date: getDateFormate(watch('start_date')) || getDateFormate(getToday()),
    end_date: getDateFormate(watch('end_date')) || getDateFormate(getToday()),
    search: watch('search') || '',
    patient_id: watch('patient_id'),
    approval_number: '',
  };

  useEffect(() => {
    dispatch(GetCompletedApr(body));
  }, [page1, rowsPerPage1]);

  const handlePatientName = (newValue) => {
    setValue('patient_id', newValue || '');
    body.patient_id = newValue || '';
    dispatch(GetCompletedApr(body));
  };

  const handleAprNo = debounceFunc((newValue) => {
    aprlNoRef.current = newValue;
    body.approval_number = aprlNoRef.current;
    return dispatch(GetCompletedApr(body));
  }, 1000);

  const handleStartDate = (newValue) => {
    body.start_date = getDateFormate(newValue);
    dispatch(GetCompletedApr(body));
  };

  const handleEndDate = (newValue) => {
    body.end_date = getDateFormate(newValue);
    dispatch(GetCompletedApr(body));
  };

  const handleOpenPreview = (selectedId) => {
    const body = {
      invoiceid: selectedId,
      apiType: 'print-branch-invoice',
    };
    dispatch(GenerateInvoicePdf(body))
      .unwrap()
      .then(({ data: { data } }) => {
        // console.log(data);
        setPrintAbleInvoice(data);
      });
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
            changehandler={(newValue) => handleAprNo(newValue)}
            required={false}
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
            inputFormat="dd-MM-yyyy"
            handleChange={(newValue) => handleEndDate(newValue)}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
      </Grid>
      <Box mt={3}>
        {completedAprList?.total_rows !== 0 ? (
          <>
            <MuiTable headlist={tableHead}>
              {completedAprList?.data?.map((item, index) => (
                <TableRow key={item?.id}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>{item?.appointment_date}</TableCell>
                  <TableCell>{item?.approval_number}</TableCell>
                  <TableCell>{item?.invoice_information?.invoice_number || '-'}</TableCell>
                  <TableCell>{item?.patient_name}</TableCell>
                  <TableCell>{item?.patient_mrn}</TableCell>
                  <TableCell>{item?.doctor_name}</TableCell>
                  <TableCell>{item?.insurance_company}</TableCell>
                  <TableCell>Completed</TableCell>
                  <TableCell align="center">
                    <IconButton
                      onClick={(event) => {
                        setShowDropDown(event.currentTarget);
                        setSelectedId(item);
                        setCompletedId(item);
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
              label={t('completed per page')}
              count={completedAprList?.total_rows}
            />
          </>
        ) : (
          <NoData value={t('completed approvals')} />
        )}
      </Box>
      <DropDown ddlist={[]} control={showDropDown} setcontrol={setShowDropDown}>
        {complete_approval?.edit && (
          <MenuItem
            onClick={() => {
              dispatch(ViewCompletedApr(selectedId?.id));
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
            window.open(
              `/clinical/patient-view/${completedId?.appt_id}/${completedId?.patient_id}#vital-signs/`,
              '_blank'
            );
          }}
        >
          Clinical
        </MenuItem>
        <MenuItem
          onClick={() => {
            setShowDropDown(null);
            dispatch(GetCompletedApprovalUcaf(selectedId?.id)).then(() => {
              setShow1(true);
            });
            // window.open(`/view-ucaf/${selectedId}`, '_blank');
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
        <MenuItem disabled={selectedId?.invoice_information?.id ? false : true}>
          <InvoiceToolbar handleOpen={() => handleOpenPreview(selectedId?.invoice_information?.id)}>
            <PerformaPrint invoice={printAbleInvoice} />
          </InvoiceToolbar>
          Invoice
        </MenuItem>
      </DropDown>
      {show && <CompletedModal open={show} close={() => setShow(false)} singleCompletedId={completedId?.id} />}
      {show1 && <UcafModal open={show1} close={() => setShow1(false)} />}
    </>
  );
};

export default CompleteApprovals;

const tableHead = [
  'sr',
  'date',
  'approval no.',
  'Invoice No.',
  'patient name',
  'patient mrn',
  'doctor name',
  'insurance company',
  'status',
  'action',
];
