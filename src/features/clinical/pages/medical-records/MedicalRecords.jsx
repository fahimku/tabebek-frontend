import { Box, Collapse, IconButton, TableCell, TableRow, Typography } from '@mui/material';
import { t } from 'i18next';
import React, { useState } from 'react';
import { useRef } from 'react';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import MuiPagination from 'src/components/form/MuiPagination';
import NoData from 'src/components/ui/NoData';
import MuiTable from 'src/components/ui/MuiTable';
import { GetCaseSummary, GetRecordSingleServiceOrderAppointment, getPrintClinicalNote } from '../../config/ClinicalApi';
import SummaryView from '../in-patient-treatment/components/blocks/SummaryView';
import MedicalRecordSkeleton from '../in-patient-treatment/skeletons/MedicalRecordSkeleton';
import LocalPrintshopTwoToneIcon from '@mui/icons-material/LocalPrintshopTwoTone';
import PrintComponent from 'src/components/ui/PrintComponent';
import InvoiceVisitSummary from '../in-patient-treatment/invoices/InvoiceVisitSummary';
import DescriptionIcon from '@mui/icons-material/Description';
import { HtmlTooltip, boxWrapper } from 'src/services/shared/sharedStyle';

const MedicalRecords = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const aptId = pathname?.split('/')[3];
  const patientId = pathname?.split('/')[4];
  const dataFetchedRef = useRef();
  const { caseSummaryList } = useSelector((state) => state.ClinicalSlice);
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);

  // console.log(caseSummaryList);

  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);
  const [open, setOpen] = useState(null);
  const [toggle, setToggle] = useState(false);
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [printData, setPrintData] = useState(null);
  const [servicesData, setServicesData] = useState(null);

  useEffect(() => {
    if (dataFetchedRef.current) return;
    dataFetchedRef.current = true;
    const body = {
      appointment_id: '',
      // bagicha sir removed
      // appointment_id: aptId,
      patient_id: patientId,
      start_point: 0,
      limit: 10,
    };
    setLoading(true);
    dispatch(GetCaseSummary(body)).then(() => {
      setLoading(false);
    });
  }, []);

  return (
    <>
      <Box mt={3} sx={boxWrapper}>
        {loading ? (
          <MedicalRecordSkeleton />
        ) : caseSummaryList?.data?.length !== 0 ? (
          <>
            <MuiTable headlist={tableHead}>
              {caseSummaryList?.data?.map((item) => (
                <>
                  <TableRow
                    key={item?.id}
                    sx={{
                      cursor: 'pointer',
                      ':hover': {
                        background: '#EBFFEB',
                      },
                    }}
                    onClick={() => {
                      setOpen(item?.id);
                      setToggle(!toggle);
                    }}
                  >
                    <TableCell
                      sx={{
                        display: 'flex',
                        justifyContent: 'left',
                        alignItems: 'center',
                        height: '3rem',
                      }}
                    >
                      {open === item?.id && toggle ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
                      {item?.appointment_date}
                    </TableCell>
                    <TableCell>
                      <Box sx={docStrStyle}>
                        <p>{item?.doctor_name}</p>
                        {item?.clincal_icon && (
                          <HtmlTooltip
                            title={
                              <Typography variant="caption" color="inherit">
                                There are clinical notes on this visit.
                              </Typography>
                            }
                          >
                            <DescriptionIcon />
                          </HtmlTooltip>
                        )}
                      </Box>
                    </TableCell>
                    <TableCell>{item?.chief_complaint}</TableCell>
                    <TableCell>{item?.temperature}</TableCell>
                    <TableCell>{item?.bp_sys_dia}</TableCell>
                    <TableCell>{item?.diagnosis}</TableCell>
                    <TableCell>{item?.medicine}</TableCell>
                    <TableCell>
                      <IconButton
                        onClick={() => {
                          setShow(null);
                          dispatch(getPrintClinicalNote(aptId))
                            .unwrap()
                            .then(({ data }) => {
                              if (data.success) {
                                setPrintData(data?.data);
                                console.log('item', item);
                                dispatch(
                                  GetRecordSingleServiceOrderAppointment({
                                    appointment_id: aptId,
                                    business_unit_id: userData?.default_login_business_unit_id,
                                    bill_type: item?.patient_type || 'Cash',
                                    practitioner_id: item?.staff_id,
                                    patient_id: item?.id,
                                    gender: item?.gender,
                                    type: item?.class_relation_id ? 'Service Order' : 'Appointment',
                                  })
                                )
                                  .unwrap()
                                  .then(({ data }) => {
                                    if (data.success) {
                                      setServicesData(data?.data);
                                    }
                                  });
                              }
                            });
                        }}
                      >
                        <LocalPrintshopTwoToneIcon />
                      </IconButton>
                      {printData && (
                        <PrintComponent
                          text={'Visit summary'}
                          onPrintOpen={() => setPrintData(null)}
                          child={
                            <InvoiceVisitSummary
                              roleHasPermissionList={roleHasPermissionList}
                              invoice={item}
                              printData={printData}
                              servicesData={servicesData}
                              printedName={userData?.name}
                            />
                          }
                        />
                      )}
                    </TableCell>
                    {/* <TableCell
                      align="center"
                      sx={{
                        cursor: 'pointer',
                      }}
                      onClick={() => {
                        navigate(`patient-view/${item}`);
                      }}
                    >
                      view
                    </TableCell> */}
                  </TableRow>
                  {open === item?.id && toggle && (
                    <TableRow sx={{ backgroundColor: '#fff !important' }}>
                      <TableCell
                        colSpan={8}
                        sx={{
                          padding: '0 !important',
                        }}
                      >
                        <Collapse in={open} timeout="auto" unmountOnExit sx={{ padding: '0' }}>
                          <SummaryView apptId={item?.id} />
                        </Collapse>
                      </TableCell>
                    </TableRow>
                  )}
                </>
              ))}
            </MuiTable>
            <MuiPagination
              page={page1}
              rowsPerPage={rowsPerPage1}
              setPage={setPage1}
              setRowsPerPage={setRowsPerPage1}
              label={t('Medical Records Per Page')}
              count={caseSummaryList?.data?.length}
            />
          </>
        ) : (
          <NoData value={t('case summary')} />
        )}
      </Box>
    </>
  );
};

export default MedicalRecords;
const tableHead = [
  'Date',
  'Doctor Name',
  'Chief Complaint',
  'Temperature',
  'BP sys/Dia',
  'Diagnosis',
  'Medicine',
  'Print',
];

const docStrStyle = {
  display: 'flex',
  alignItems: 'center',
  '.MuiSvgIcon-root': {
    fontSize: '1rem',
    fill: '#a4a3a3',
  },
};
