import {
  Box,
  Collapse,
  IconButton,
  ListItemIcon,
  ListItemText,
  MenuItem,
  TableCell,
  TableRow,
  Typography,
} from '@mui/material';
import { t } from 'i18next';
import React, { useCallback, useState } from 'react';
import { useRef } from 'react';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import MuiPagination from 'src/components/form/MuiPagination';
import NoData from 'src/components/ui/NoData';
import MuiTable from 'src/components/ui/MuiTable';
import { GetCaseSummary, GetRecordSingleServiceOrderAppointment, getPrintClinicalNote, getPrintMedicalRecord } from '../../config/ClinicalApi';
import SummaryView from '../in-patient-treatment/components/blocks/SummaryView';
import MedicalRecordSkeleton from '../in-patient-treatment/skeletons/MedicalRecordSkeleton';
import LocalPrintshopTwoToneIcon from '@mui/icons-material/LocalPrintshopTwoTone';
import PrintComponent from 'src/components/ui/PrintComponent';
import InvoiceVisitSummary from '../in-patient-treatment/invoices/InvoiceVisitSummary';
import DescriptionIcon from '@mui/icons-material/Description';
import { HtmlTooltip, boxWrapper } from 'src/services/shared/sharedStyle';
import moment from 'moment';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import DataTable from 'react-data-table-component';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import SettingsIcon from '@mui/icons-material/Settings';
import CustomTablePagination from 'src/features/billing-new/invoices/invoice-table/CustomTablePagination';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { handleClinicalReset } from '../../config/ClinicalSlice';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import DropDown from 'src/components/ui/DropDown';
import EditIcon from '@mui/icons-material/Edit';
import { fTimeString } from 'src/utils/formatTime';
import MuiChip from 'src/components/form/MuiChip';
import { InvoiceToolbar } from 'src/features/patients/utils/patient-treatmentnotes/treatmentnote-print';

export const PatientApptStatus = ({ row }) => {
  return (
    <>
      {row?.appt_status_information?.id ? (
        <MuiChip
          color={row?.appt_status_information?.font_colour}
          bgColor={row?.appt_status_information?.colour}
          label={row?.appt_status_information?.name}
        />
      ) : (
        ''
      )}
    </>
  );
};

const MedicalRecords = ({ close }) => {
  const dispatch = useDispatch();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  // const aptId = pathname?.split('/')[3];
  const patientId = pathname?.split('/')[4];
  const dataFetchedRef = useRef();
  const { caseSummaryList } = useSelector((state) => state.ClinicalSlice);
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const { logedinBusinessunitList, } = useSelector((state) => state.HeaderSlice);

  const [page, setPage] = useState(0);
  // const [rowsPerPage1, setRowsPerPage1] = useState(10);
  const [open, setOpen] = useState(null);
  const [toggle, setToggle] = useState(false);
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [printData, setPrintData] = useState(null);
  const [servicesData, setServicesData] = useState(null);
  const [totalRows, setTotalRows] = useState(10);
  const [anchorEl, setAnchorEl] = useState(null);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const [omittedColumns, setOmittedColumns] = useState([]);
  const [openM, setOpenM] = useState(false);

  let body = {
    appointment_id: '',
    // bagicha sir removed
    // appointment_id: aptId,
    patient_id: patientId,
    start_point: page,
    limit: rowsPerPage,
    start_date: "",
    end_date: "",
    staff_id: [],
    sub_speciality_id: "",
    appointment_status: "",
    appointment_number: "",
    added_note : ""
  };
  const fetchList = () => {
    setLoading(true);
    dispatch(GetCaseSummary(body)).then((res) => {
      setLoading(false);
      setTotalRows(res?.payload?.data?.total_rows);
    });
  };
  useEffect(() => {
    if (dataFetchedRef.current) return;
    dataFetchedRef.current = true;
    fetchList();
  }, []);

  const handlePreviousVisitPrint = (item) => {
    setOpen(item?.id);
    setShow(null);
    // dispatch(getPrintClinicalNote(item?.id))
    dispatch(getPrintMedicalRecord(item?.id))
      .unwrap()
      .then(({ data }) => {
        if (data.success) {
          setPrintData(data?.data);
          // console.log('item', item);
          dispatch(
            GetRecordSingleServiceOrderAppointment({
              appointment_id: item?.id,
              business_unit_id: logedinBusinessunitList[0]?.id,
              bill_type: item?.patient_type || 'Cash',
              practitioner_id: item?.staff_id,
              patient_id: item?.patient_id,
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
  };

  const handleOpenMedicalRecord = (row) => {
    dispatch(handleClinicalReset());
    navigate(`/clinical/patient-view/${row?.id}/${row?.patient_id}#invest-proced`, {
      state: {
        fromPrevRecords: true,
      },
    });
    close();
  };

  const handleOpen = (event, row) => {
    setOpen(row?.id);
    setAnchorEl(event.currentTarget);
  };

  const tableColums = [
    {
      name: 'Date',
      sortable: false,
      omit: false,
      cell: (row) => (
        <CustomTableCell value={row?.appointment_date ? moment(row?.appointment_date).format('DD-MM-YYYY') : '-'} />
      ),
      selector: (row) => (row?.appointment_date ? moment(row?.appointment_date).format('DD-MM-YYYY') : '-'),
    },
    // {
    //   name: 'Appt. ID',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => <CustomTableCell value={row?.appointment_id || '-'} />,
    //   cell: (row) => <CustomTableCell value={row?.appointment_id || '-'} />,
    // },
    {
      name: 'Appt. ID',
      sortable: false,
      omit: false,
      cell: (row) => (
        <Box sx={docStrStyle}>
          <p style={{marginRight:"4px"}}>{row?.appointment_id}</p>
          {row?.clincal_icon && (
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
      ),
      selector: (row) => <CustomTableCell value={row?.appointment_id || '-'} />,
    },
    {
      name: 'Practitioner',
      sortable: false,
      omit: false,
      selector: (row) => <CustomTableCell value={row?.staff_information.name || '-'} />,
      cell: (row) => <CustomTableCell value={row?.staff_information.name || '-'} />,
    },
    {
      name: t('speciality'),
      sortable: false,
      omit: false,
      // grow: 2,
      cell: (row) => <CustomTableCell value={row?.speciality_information?.speciality} />,
      selector: (row) => row?.speciality_information?.speciality || '-',
    },
    {
      name: t('time'),
      sortable: false,
      omit: false,
      // grow: 3,
      cell: (row) => (
        <CustomTableCell value={`${fTimeString(row?.start_time) || ''} - ${fTimeString(row?.end_time) || ''}`} />
      ),
      selector: (row) => `${row?.start_time || ''} - ${row?.end_time || ''}`,
    },
    {
      name: t('status'),
      sortable: false,
      omit: false,
      selector: (row) => row?.appt_status_information?.name || '-',
      cell: (row) => <PatientApptStatus row={row} />,
    },
    
    // {
    //   name: 'Specialist / Doctor Name',
    //   sortable: false,
    //   omit: false,
    //   cell: (row) => (
    //     <Box sx={docStrStyle}>
    //       <p>{row?.doctor_name}</p>
    //       {row?.clincal_icon && (
    //         <HtmlTooltip
    //           title={
    //             <Typography variant="caption" color="inherit">
    //               There are clinical notes on this visit.
    //             </Typography>
    //           }
    //         >
    //           <DescriptionIcon />
    //         </HtmlTooltip>
    //       )}
    //     </Box>
    //   ),
    //   selector: (row) => (
    //     <CustomTableCell
    //       value={row?.speciality_information?.speciality_name || '-' + ' / ' + row?.staff_information?.name || '-'}
    //     />
    //   ),
    // },
    // {
    //   name: 'Chief Complaint',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => <CustomTableCell value={row?.chief_complaint || '-'} />,
    //   cell: (row) => <CustomTableCell value={row?.chief_complaint || '-'} />,
    // },
    // {
    //   name: 'Temperature',
    //   sortable: false,
    //   omit: false,
    //   cell: (row) => <CustomTableCell value={row?.temperature || '-'} />,
    //   selector: (row) => <CustomTableCell value={row?.temperature || '-'} />,
    // },
    // {
    //   name: 'BP sys/Dia',
    //   sortable: false,
    //   omit: false,
    //   cell: (row) => <CustomTableCell value={row?.bp_sys_dia || '-'} />,
    //   selector: (row) => <CustomTableCell value={row?.bp_sys_dia || '-'} />,
    // },
    // {
    //   name: 'Diagnosis',
    //   sortable: false,
    //   omit: false,
    //   cell: (row) => <CustomTableCell value={row?.diagnosis || '-'} />,
    //   selector: (row) => <CustomTableCell value={row?.diagnosis || '-'} />,
    // },
    // {
    //   name: 'Medicine',
    //   sortable: false,
    //   omit: false,
    //   cell: (row) => <CustomTableCell value={row?.medicine || '-'} />,
    //   selector: (row) => <CustomTableCell value={row?.medicine || '-'} />,
    // },
    {
      name: (
        <>
          <IconButton
            onClick={() => {
              setOpenM(!openM);
            }}
          >
            <SettingsIcon />
          </IconButton>
        </>
      ),
      cell: (row, index) => {
              return (
                <>
                  {/* {printData && (
                    <PrintComponent
                      text={'Visit summary'}
                      onPrintOpen={() => setPrintData(null)}
                      child={
                        <InvoiceVisitSummary
                          roleHasPermissionList={roleHasPermissionList}
                          invoice={row}
                          printData={printData}
                          servicesData={servicesData}
                        />
                      }
                    />
                  )} */}
                  <InvoiceToolbar
                    handleOpen={() => {
                      setShow(null);
                      dispatch(getPrintMedicalRecord(row.id))
                        .unwrap()
                        .then(({ data }) => {
                          if (data.success) {
                            setPrintData(data?.data);
                            // dispatch(
                            //   GetRecordSingleServiceOrderAppointment({
                            //     appointment_id: row.id || '',
                            //     patient_id: patientId,
                            //     business_unit_id: logedinBusinessunitList[0]?.id,
                            //     gender: singlePatientView.gender,
                            //     bill_type: singlePatientView.bill_type,
                            //     type: row?.class_relation_id ? 'Class' : 'Appointment',
                            //     practitioner_id: row?.staff_id,
                            //   })
                            // )
                            //   .unwrap()
                            //   .then(({ data }) => {
                            //     if (data.success) {
                            //       setServicesData(data?.data);
                            //     }
                            //   });
                          }
                        });
                    }}
                  >
                    {printData && (
                      <InvoiceVisitSummary
                        roleHasPermissionList={roleHasPermissionList}
                        invoice={printData}
                        printData={printData}
                        servicesData={servicesData}
                        printedName={userData?.name}
                      />
                    )}
                  </InvoiceToolbar>
                </>
              );
            },
      // cell: (row) => {
      //   return (
      //     <>
      //       <IconButton onClick={() => handlePreviousVisitPrint(row)}>
      //         <LocalPrintshopTwoToneIcon />
      //       </IconButton>
      //       <IconButton onClick={(event) => handleOpen(event, row)}>
      //         <MoreVertIcon />
      //       </IconButton>
      //       {printData && open === row?.id && (
      //         <PrintComponent
      //           text={'Visit summary'}
      //           onPrintOpen={() => setPrintData(null)}
      //           child={
      //             <InvoiceVisitSummary
      //               roleHasPermissionList={roleHasPermissionList}
      //               invoice={row}
      //               printData={printData}
      //               servicesData={servicesData}
      //               printedName={userData?.name}
      //             />
      //           }
      //         />
      //       )}
      //       {anchorEl && open === row?.id && (
      //         <DropDown ddlist={[]} control={anchorEl} setcontrol={setAnchorEl}>
      //           <MenuItem onClick={() => handleOpenMedicalRecord(row)}>
      //             <ListItemIcon>
      //               <EditIcon fontSize="small" />
      //             </ListItemIcon>
      //             <ListItemText>{t('Edit')}</ListItemText>
      //           </MenuItem>
      //         </DropDown>
      //       )}
      //     </>
      //   );
      // },
      allowOverflow: true,
      button: true,
    },
  ];

  const ExpandedComponent = useCallback(({ data }) => <SummaryView apptId={data?.id || ''} />, []);

  const handleCheckboxChange = (columnName) => {
    // Toggle the visibility of the column
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };

   const handlePageChange = useCallback((page) => {
      body.start_point = page - 1;
      fetchList();
    }, []);
  
    const handlePerRowsChange = useCallback((newPerPage, page) => {
      page = 0;
      body.start_point = 0;
      body.limit = newPerPage;
      setRowsPerPage(newPerPage);
      fetchList();
    }, []);

  const visibleColumns = tableColums.filter((column) => !omittedColumns?.includes(column?.name));
  return (
    <>
      {!1 && (
        <Box>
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
                      // onClick={() => {
                      //   setOpen(item?.id);
                      //   setToggle(!toggle);
                      // }}
                    >
                      <TableCell
                        sx={{
                          display: 'flex',
                          justifyContent: 'left',
                          alignItems: 'center',
                          height: '3rem',
                        }}
                      >
                        <IconButton
                          onClick={() => {
                            setOpen(item?.id);
                            setToggle(!toggle);
                          }}
                        >
                          {open === item?.id && toggle ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
                        </IconButton>
                        {item?.appointment_date ? moment(item?.appointment_date).format('DD-MM-YYYY') : '-'}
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
                      <TableCell>{item?.chief_complaint || '-'}</TableCell>
                      <TableCell>{item?.temperature || '-'}</TableCell>
                      <TableCell>{item?.bp_sys_dia || '-'}</TableCell>
                      <TableCell>{item?.diagnosis || '-'}</TableCell>
                      <TableCell>{item?.medicine || '-'}</TableCell>
                      <TableCell>
                        <IconButton onClick={() => handlePreviousVisitPrint(item)}>
                          <LocalPrintshopTwoToneIcon />
                        </IconButton>
                        {printData && open === item?.id && (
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
              {/* <MuiPagination
                page={page1}
                rowsPerPage={rowsPerPage1}
                setPage={setPage1}
                setRowsPerPage1={setRowsPerPage1}
                label={t('Medical Records Per Page')}
                count={caseSummaryList?.data?.length}
              /> */}
            </>
          ) : (
            <NoData value={t('case summary')} />
          )}
        </Box>
      )}
      <Box>
        <DataTable
          title={''}
          columns={visibleColumns}
          data={caseSummaryList?.data || []}
          pagination
          paginationServer
          paginationTotalRows={totalRows}
          progressPending={loading}
          progressComponent={<LinearIndeterminate />}
          direction="auto"
          fixedHeaderScrollHeight="75vh"
          responsive
          subHeaderAlign="right"
          subHeaderWrap
          fixedHeader
          highlightOnHover
          pointerOnHover
          expandableRows
          expandableRowsComponent={ExpandedComponent}
          paginationComponent={DataTablePagination}
          onChangeRowsPerPage={handlePerRowsChange}
          onChangePage={handlePageChange}
          customStyles={customStyles}
        />

        <DataTableSettingModal
          open={openM}
          close={() => setOpenM(false)}
          tableColums={tableColums}
          omittedColumns={omittedColumns}
          preDisabled={[t('date')]}
          handleCheckboxChange={handleCheckboxChange}
        />
      </Box>
    </>
  );
};

export default MedicalRecords;
const tableHead = [
  'Date',
  'Specialist / Doctor Name',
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
