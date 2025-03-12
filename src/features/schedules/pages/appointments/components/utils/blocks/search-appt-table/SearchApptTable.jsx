import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import DataTable from 'react-data-table-component';
import SearchAppTableAction from './SearchAppTableAction';
import {
  Box,
  Button,
  Checkbox,
  IconButton,
  ListItem,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  Tooltip,
  Typography,
} from '@mui/material';
import SettingsIcon from '@mui/icons-material/Settings';
import MuiSelect from 'src/components/form/MuiSelect';
import { AppointmentStatus, MultiApptStatus, printPatientAppointment } from '../../../../config/AppointmentApi';
import ServicesDetailsTable from '../appt-list-view/ServicesDetailsTable';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import DropDown from 'src/components/ui/DropDown';
import AddUpdateAppointment from '../../../AddUpdateAppointment';
import moment from 'moment';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import GroupsIcon from '@mui/icons-material/Groups';
import PersonIcon from '@mui/icons-material/Person';
import Groups2Icon from '@mui/icons-material/Groups2';
import Person2Icon from '@mui/icons-material/Person2';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import MessageIcon from '@mui/icons-material/Message';
import Fade from '@mui/material/Fade';
import { fTimeString } from 'src/utils/formatTime';
import { handleApptList } from '../../../../config/AppointmentSlice';
import { HtmlTooltip, UlDot } from 'src/services/shared/sharedStyle';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import NotSubmittedDataModel from './NotSubmittedDataModel';
import MultipleApptPrint from '../print-appt/MultipleApptPrint';
import PrintComponent from 'src/components/ui/PrintComponent';
import { getDateFormate } from 'src/constants/helper';
import NotesIcon from '@mui/icons-material/Notes';
import ShortTextIcon from '@mui/icons-material/ShortText';
import { ClassPatientConfirmed } from 'src/features/schedules/pages/appointment-classes/config/ApptClassApi';
import { toast } from 'react-toastify';
import { handleSOFilters } from 'src/features/billing-new/service-orders/config/ServiceOrderSlice';
import { t } from 'i18next';
import { handleIsReschModal } from 'src/features/schedules/re-schedule-appt/config/RescheduleApptSlice';
import { ViewApptInReSchdle } from 'src/features/schedules/re-schedule-appt/config/RescheduleApptApi';
import {
  handleAptFrom,
  handleCalSlot,
  setApptModal,
} from 'src/features/schedules/add-update-appt/config/AddUpdateApptSlice';
import { StarRate } from '@mui/icons-material';

const TableApptStatus = ({ selectedItem, index }) => {
  const dispatch = useDispatch();
  const { apptStatusList } = useSelector((state) => state.AddUpdateApptSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const apptStatus = roleHasPermissionList?.appointment_status || null;
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);

  const idsStatusArray = logedinBusinessunitList[0].allow_appointment_status?.split(',')?.map(Number);
  const filteredStatusArray = apptStatusList.filter((item) => idsStatusArray?.includes(item?.id));

  const [show1, setShow1] = useState(null);

  const isDisabled = selectedItem?.appt_status_information?.no_edit || !apptStatus?.view;

  const handleStatus = (item) => {
    setShow1(null);
    if (item?.is_reschedule) {
      if (selectedItem?.id) dispatch(ViewApptInReSchdle(selectedItem?.id));
      dispatch(handleIsReschModal(true));
    } else {
      const body1 = {
        id: selectedItem?.id,
        appointment_status: item?.id,
      };
      dispatch(AppointmentStatus(body1))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(handleApptList({ check: 'apptFilter', index, value: item }));
          }
        });
    }
  };

  const handlePatientConfirm = (newValue) => {
    dispatch(
      ClassPatientConfirmed({
        appointment_id: selectedItem?.appointment_information?.appointment_id || selectedItem?.id,
        patient_confirmed: newValue,
      })
    )
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          dispatch(handleApptList({ check: 'apptConfirm', index, newValue }));
        }
      });
  };

  return (
    <>
      <Button
        variant="outlined"
        disabled={isDisabled}
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          width: '11rem',
          height: '27px',
          fontSize: '11px',
          textTransform: 'capitalize',
          color: `${selectedItem?.appt_status_information?.colour} !important`,
          border: `1px solid ${selectedItem?.appt_status_information?.colour} !important`,
          '&:hover': {
            border: `1px solid ${selectedItem?.appt_status_information?.colour} !important`,
          },

          '& .MuiButton-endIcon>*:nth-of-type(1)': {
            fontSize: '11px',
          },
        }}
        onClick={(event) => {
          setShow1(event.currentTarget);
        }}
        endIcon={<KeyboardArrowDownIcon />}
      >
        {selectedItem?.appt_status_information?.name}
      </Button>
      <DropDown control={show1} ddWidth="11rem" setcontrol={setShow1} mtop="1.7rem">
        {apptStatusList?.map((item) => {
          const isEnabled = filteredStatusArray.some((status) => status?.id === item?.id); // Check if the item is in filteredStatusArray
          return (
            <MenuItem
              key={item?.id} // Add a unique key for each item
              sx={{
                fontSize: '14px !important',
                width: '11rem',
                color:
                  selectedItem?.appt_status_information?.id === item?.id
                    ? selectedItem?.appt_status_information?.font_colour
                    : '#000',
                backgroundColor:
                  selectedItem?.appt_status_information?.id === item?.id
                    ? selectedItem?.appt_status_information?.colour
                    : '',
                '&:hover': {
                  backgroundColor:
                    selectedItem?.appt_status_information?.id === item?.id
                      ? selectedItem?.appt_status_information?.colour
                      : '',
                  color:
                    selectedItem?.appt_status_information?.id === item?.id
                      ? selectedItem?.appt_status_information?.font_colour
                      : '#000',
                },
              }}
              disabled={!isEnabled} // Disable the MenuItem if it's not in filteredStatusArray
              onClick={() => isEnabled && handleStatus(item)} // Only trigger onClick if the item is enabled
            >
              {item?.name}
            </MenuItem>
          );
        })}
      </DropDown>
      <HtmlTooltip
        title={
          <Typography variant="caption" color="inherit">
            {selectedItem?.appointment_information?.patient_confirmed ? t('patient_confirmed') : t('confirm_patient')}
          </Typography>
        }
      >
        <Checkbox
          size="small"
          disabled={isDisabled}
          checked={selectedItem?.appointment_information?.patient_confirmed}
          onChange={(e) => handlePatientConfirm(e.target.checked)}
        />
      </HtmlTooltip>
    </>
  );
};

const TableApptType = ({ row }) => {
  const dispatch = useDispatch();
  const handleViewAppt = () => {
    dispatch(setApptModal(true));
    dispatch(handleAptFrom('apptList'));
    dispatch(
      handleCalSlot({
        check: 'event',
        sObj: row,
      })
    );
  };

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Box className="styledLink" onClick={() => handleViewAppt()}>
        {row?.appointment_id}
      </Box>
      {row?.is_recurring_appt && (
        <HtmlTooltip
          title={
            <Typography color="inherit" variant="caption">
              Recurring Appointment
            </Typography>
          }
        >
          <IconButton size="small">
            ®
          </IconButton>
        </HtmlTooltip>
      )}
      <HtmlTooltip
        title={
          <Typography variant="caption" color="inherit">
            {row?.patient_information?.gender}
          </Typography>
        }
      >
        {row?.class_relation_id ? (
          row?.patient_information?.gender === 'Male' ? (
            <GroupsIcon sx={{ ...genderIconStyle, color: '#49d364 !important' }} />
          ) : (
            <Groups2Icon sx={{ ...genderIconStyle, color: '#f33cc7 !important' }} />
          )
        ) : row?.patient_information?.gender === 'Male' ? (
          <PersonIcon sx={{ ...genderIconStyle, color: '#49d364 !important' }} />
        ) : (
          <Person2Icon sx={{ ...genderIconStyle, color: '#f33cc7 !important' }} />
        )}
      </HtmlTooltip>
    </Box>
  );
};

const SearchApptTable = ({ tableData, fetchList, watch }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { apptStatusList } = useSelector((state) => state.AddUpdateApptSlice);
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const { searchApptFilterObj } = useSelector((state) => state.AppointmentSlice);

  const { billing_service_order } = roleHasPermissionList;
  const apptStatus = roleHasPermissionList?.appointment_status || null;
  const apptPrints = roleHasPermissionList?.appointment_print || null;
  const apptSendWhatsapp = roleHasPermissionList?.appointment_send_whatsapp || null;

  const [selectedRows, setSelectedRows] = useState([]);
  const [status, setStatus] = useState('');
  const [open, setOpen] = useState('');
  const [omittedColumns, setOmittedColumns] = useState([]);
  const [isTempPatient, setIsTempPatient] = useState(false);
  const [isShow, setIsShow] = useState(false);
  const [tempAptData, setTempAptData] = useState(null);
  const [returnedData, setReturnedData] = useState([]);
  const [invoiceData, setInvoiceData] = useState(null);

  const [toggledClearRows, setToggleClearRows] = React.useState(false);

  const ShowSvrc = ({ row }) => {
    const [anchorEl, setAnchorEl] = useState(null);
    const grandAmt = row?.so_receipt_information?.net_amount;

    var receiptAmt =
      (row?.so_receipt_information?.receipt_amount || 0) + (row?.inv_receipt_information?.receipt_amount || 0);
    var paidAmt =
      (row?.so_receipt_information?.credit_applied || 0) + (row?.inv_receipt_information?.credit_applied || 0);

    var sumTotal = paidAmt + receiptAmt;

    var newStatus =
      sumTotal === 0 ? 'Unpaid' : sumTotal < grandAmt ? 'Partially Paid' : sumTotal >= grandAmt ? 'Paid' : '';
    var qty1 = 0;
    var qty2 = 0;
    var prevId = '';

    row?.services?.forEach((item) => {
      if (item?.id !== prevId) {
        qty1 += parseFloat(item?.actual_quantity || 0);
        qty2 += parseFloat(item?.consume_qty || 0) - parseFloat(item?.credit_note_qty || 0);
      }

      prevId = item?.id;
    });

    const handleNavigate = () => {
      dispatch(
        handleSOFilters({
          check: 'changeValue',
          name: 'appointment_number',
          value: row?.appointment_id,
        })
      );
      navigate(`/billing/service-orders`, {
        state: {
          appointment_id: row?.appointment_id,
        },
      });
    };

    const upperQty = qty1 - qty2;
    const sBox = (
      <Box
        sx={{
          display: 'flex',
        }}
      >
        <div>{row?.service_type_information?.name}</div>
        &nbsp;{' '}
        <div style={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          {` ${row?.duration}m`}

          {row?.services && row?.services?.length > 0 && (
            <Tooltip title="Consumed Session" arrow>
              <Box
                sx={{
                  width: 20,
                  height: 20,
                  borderRadius: '50%',
                  backgroundColor: (t) => t.palette.primary.main, // MUI primary blue
                  color: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 12,
                  fontWeight: 'bold',
                  ml: 0.5,
                  cursor: 'pointer',
                  '&:hover': {
                    backgroundColor: (t) => t.palette.primary.dark, // Darker blue on hover
                  },
                }}
              >
                {row?.services.reduce((sum, service) => {
                  return sum + (service.inv_qty || 0);
                }, 0)}
              </Box>
            </Tooltip>
          )}
        </div>
      </Box>
    );
    const handleNotesShow = (event) => {
      setAnchorEl(event.currentTarget);
    };
    return (
      <>
        <Box
          className="styledLink"
          sx={{
            color: newStatus === 'Paid' ? 'green !important' : 'orange !important',
            display: row?.services?.length > 0 ? 'block' : 'none',
            width: '30%',
          }}
          onClick={() => handleNavigate(row)}
        >
          {`${upperQty < 0 ? 0 : upperQty} / ${qty1} `}
        </Box>
        {/* <CustomTableCell
          value={`${row?.services.length > 0 ? fi?.english_description : row?.service_type || ''} ${row?.duration}m`}
        /> */}
        <CustomTableCell value={sBox} />
        {/* {row?.notes?.length > 0 && (
          <HtmlTooltip
            title={
              <Typography variant="caption" color="inherit">
                {row?.comment}
              </Typography>
            }
          >
            <IconButton>
              <MessageIcon />
            </IconButton>
          </HtmlTooltip>
        )} */}

        {row?.notes?.length > 0 && (
          // <IconButton onClick={(event) => handleNotesShow(event)}>
          //   <NotesIcon
          //     sx={{
          //       fontSize: '14px',
          //     }}
          //   />
          // </IconButton>
          <IconButton onClick={(event) => handleNotesShow(event)}>
            <MessageIcon />
          </IconButton>
        )}
        {anchorEl && (
          <Menu
            id="menu-appbar"
            anchorEl={anchorEl}
            setcontrol={setAnchorEl}
            open={Boolean(anchorEl)}
            onClose={() => setAnchorEl(null)}
            PaperProps={menuPaperStyle}
            transformOrigin={{ horizontal: 'right', vertical: 'top' }}
            anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
            sx={{
              '.MuiMenu-list': {
                overflow: 'scroll',
              },
              '.MuiListItem-root': {
                paddingTop: '0px',
                paddingBottom: '0px',
              },
              '.MuiListItemIcon-root': {
                minWidth: '25px',
              },
            }}
          >
            {row?.notes?.map((cmm) => (
              <ListItem>
                {/* <ListItemIcon> */}
                <UlDot />
                {/* </ListItemIcon> */}
                <ListItemText>{cmm?.note || ''}</ListItemText>
              </ListItem>
            ))}
          </Menu>
        )}
      </>
    );
  };

  const PractitionerCell = ({ row }) => {
    const docComment = row?.doctor_comment?.map((i) => i?.comment);
    return (
      <>
        <CustomTableCell value={row?.staff_information?.name} />

        {docComment?.toString() && (
          <Tooltip
            arrow
            TransitionComponent={Fade}
            enterDelay={500}
            leaveDelay={200}
            title={docComment?.toString() || ''}
          >
            <IconButton>
              <MessageIcon />
            </IconButton>
          </Tooltip>
        )}
      </>
    );
  };

  const PatientCell = ({ row }) => {
    const [anchorEl, setAnchorEl] = useState(null);
    const iValue = (
      <Box
        className="styledLink"
        onClick={() => {
          navigate(`/patient/update/${row?.patient_id}`);
        }}
      >
        {`${row?.patient_information?.patient_mrn > 0 ? row?.patient_information?.patient_mrn : row?.patient_information?.patient_temp_mrn || ''} - ${row?.patient_information?.first_name || ''} ${
          row?.patient_information?.middle_name || ''
        } ${row?.patient_information?.family_name || ''}`}
      </Box>
    );

    const handleNotesShow = (event) => {
      setAnchorEl(event.currentTarget);
    };

    return (
      <Box>
        <Tooltip title="Go to file">
          <CustomTableCell value={iValue} />
        </Tooltip>
        <Typography
          component="span"
          sx={{
            color: (t) => t.palette.primary.main,
            fontWeight: 'bold',
            fontSize: '13px',
          }}
        >
          {row?.patient_information?.phone || ''}
        </Typography>
        {row?.patient_comment?.length > 0 && (
          <IconButton onClick={(event) => handleNotesShow(event)}>
            <NotesIcon
              sx={{
                fontSize: '14px',
              }}
            />
          </IconButton>
        )}
        {anchorEl && (
          <Menu
            id="menu-appbar"
            anchorEl={anchorEl}
            setcontrol={setAnchorEl}
            open={Boolean(anchorEl)}
            onClose={() => setAnchorEl(null)}
            PaperProps={menuPaperStyle}
            transformOrigin={{ horizontal: 'right', vertical: 'top' }}
            anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
            sx={{
              '.MuiMenu-list': {
                overflow: 'scroll',
              },
              '.MuiListItem-root': {
                paddingTop: '0px',
                paddingBottom: '0px',
              },
              '.MuiListItemIcon-root': {
                minWidth: '25px',
              },
            }}
          >
            {row?.patient_comment?.map((cmm) => (
              <ListItem>
                <ListItemIcon>
                  <ShortTextIcon fontSize="small" />
                </ListItemIcon>
                <ListItemText>{cmm?.comment || ''}</ListItemText>
              </ListItem>
            ))}
          </Menu>
        )}
      </Box>
    );
  };

  const tableColums = [
    {
      name: '#',
      sortable: false,
      omit: false,
      grow: 0,
      minWidth: '8rem',
      cell: (_, index) => {
        return (
          <Box display="flex" alignItems="center">
            {/* <IconButton
              // onClick={() => handlePinedRow(item, index)}
              sx={{
                '.MuiSvgIcon-root': {
                  fontSize: '20px',
                  rotate: '30deg',
                  // color: item?.pin_status ? 'green' : '#cfcfcf',
                  '&:hover': {
                    color: 'green',
                  },
                },
              }}
            >
              <StarRate />
            </IconButton> */}
            <span>{`${index + 1}.`}</span>
          </Box>
        );
      },
      selector: (_, index) => `${index + 1}.`,
    },
    // {
    //   name: t('appt_id'),
    //   sortable: false,
    //   omit: false,
    //   grow: 0,
    //   cell: (row) => {
    //     return (
    //       <>
    //         <IconButton
    //           // onClick={() => handlePinedRow(item, index)}
    //           sx={{
    //             '.MuiSvgIcon-root': {
    //               fontSize: '20px',
    //               rotate: '30deg',
    //               color: item?.pin_status ? 'green' : '#cfcfcf',
    //               '&:hover': {
    //                 color: 'green',
    //               },
    //             },
    //           }}
    //         >
    //           <StarRate />
    //         </IconButton>
    //       </>
    //     );
    //   },
    //   selector: (row) => row?.appointment_id,
    // },
    {
      name: t('date'),
      sortable: false,
      omit: false,
      grow: 0,
      cell: (row) => {
        const handleViewAppt = () => {
          dispatch(setApptModal(true));
          dispatch(handleAptFrom('apptList'));
          dispatch(
            handleCalSlot({
              check: 'event',
              sObj: row,
            })
          );
        };

        const newValue = (
          <Box className="styledLink" onClick={() => handleViewAppt()}>
            {moment(row?.appointment_date).format('DD-MM-YYYY') || '-' || ''}
          </Box>
        );
        return <CustomTableCell value={newValue} />;
      },
      selector: (row) => moment(row?.appointment_date).format('DD-MM-YYYY') || '-',
    },
    {
      name: t('appt_id'),
      sortable: false,
      omit: false,
      cell: (row) => <TableApptType row={row} />,
      selector: (row) => row?.appointment_id,
      minWidth: "8rem"
    },
    {
      name: t('service'),
      sortable: false,
      omit: false,
      minWidth: '15rem',
      cell: (row) => <ShowSvrc row={row} />,
      selector: (row) => (row?.services.length > 0 && row?.services[0]?.english_description) || '-',
    },
    {
      name: t('patient'),
      sortable: false,
      omit: false,
      grow: 4,
      cell: (row) => <PatientCell row={row} />,
      selector: (row) =>
        `${row?.patient_information?.patient_mrn || ''} - ${row?.patient_information?.first_name || ''} ${
          row?.patient_information?.middle_name || ''
        } ${row?.patient_information?.family_name || ''}`,
    },
    {
      name: t('practitioner'),
      sortable: false,
      omit: false,
      grow: 3,
      minWidth: '10rem',
      cell: (row) => <PractitionerCell row={row} />,
      selector: (row) => row?.staff_information?.name || '-',
    },
    {
      name: t('speciality'),
      sortable: false,
      omit: false,
      grow: 2,
      cell: (row) => <CustomTableCell value={row?.speciality_information?.speciality} />,
      selector: (row) => row?.speciality_information?.speciality || '-',
    },
    {
      name: t('time'),
      sortable: false,
      omit: false,
      grow: 3,
      cell: (row) => (
        <CustomTableCell value={`${fTimeString(row?.start_time) || ''} - ${fTimeString(row?.end_time) || ''}`} />
      ),
      selector: (row) => `${row?.start_time || ''} - ${row?.end_time || ''}`,
    },
    {
      name: t('status'),
      sortable: false,
      omit: false,
      minWidth: '14rem',
      cell: (row, index) => <TableApptStatus selectedItem={row} index={index} />,
      selector: (row) => row?.appt_status_information?.name || '-',
    },
    {
      name: (
        <>
          <IconButton
            onClick={() => {
              setOpen(!open);
            }}
          >
            <SettingsIcon />
          </IconButton>
        </>
      ),
      minWidth: '9rem',
      cell: (row, index) => <SearchAppTableAction index={index} selectedItem={row} />,
      allowOverflow: true,
      button: true,
    },
  ];

  const handleCheckboxChange = (columnName) => {
    // Toggle the visibility of the column
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };

  const visibleColumns = tableColums.filter((column) => !omittedColumns?.includes(column?.name));

  const ExpandedComponent = React.useCallback(
    ({ data }) => (data?.services?.length > 0 ? <ServicesDetailsTable selectedItem={data} /> : ''),
    [tableData]
  );

  const contextActions = React.useMemo(() => {
    const isStatus = selectedRows?.find((i) => i?.appt_status_information?.no_edit);

    const handleStatus = (newValue) => {
      setStatus(newValue);

      const body = {
        appointment_status: newValue,
        appointments: selectedRows?.map((i) => {
          var pName = `${i?.patient_information?.first_name || ''} ${i?.patient_information?.middle_name || ''} ${i?.patient_information?.family_name || ''}`;
          return {
            id: i?.id,
            appointment_id: i?.appointment_id,
            patient_name: pName,
          };
        }),
      };
      dispatch(MultiApptStatus(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            if (data?.data?.length > 0) {
              setIsShow(true);
              setReturnedData(data?.data);
            }
            fetchList();
            setSelectedRows([]);
            handleClearRows();
            setStatus('');
          }
        });
    };

    const handleClearRows = () => {
      setToggleClearRows(!toggledClearRows);
    };

    const handlePrintAppt = () => {
      setToggleClearRows(!toggledClearRows);
      dispatch(
        printPatientAppointment({
          start_point: 0,
          limit: selectedRows.length !== 0 && selectedRows.length,
          staff_id: watch('staff_id')?.id ? [watch('staff_id')?.id] : [],
          start_date: getDateFormate(searchApptFilterObj.start_date) || null,
          end_date: getDateFormate(searchApptFilterObj.end_date) || null,
          patient_id: watch('patient_id')?.id || '',
          appointment_status: watch('appointment_status') === 'All' ? '' : watch('appointment_status') || '',
          sub_speciality_id: [],
          bill_type: '',
          appointment_id: selectedRows?.map((i) => i?.id),
        })
      )
        .unwrap()
        .then(({ data }) => {
          if (data.success) {
            setInvoiceData(data?.data);
          }
        });
    };

    const handleDay = (dVAlue) => {
      // Define the array of days in English
      const englishDays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

      // Define the corresponding Arabic days
      const arabicDays = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];

      // Create a mapping of English days to Arabic days
      const daysMap = englishDays.reduce((map, day, index) => {
        map[day] = arabicDays[index];
        return map;
      }, {});

      // Output the result
      console.log(daysMap[dVAlue]);
      return daysMap[dVAlue];
    };

    const handleWhatsappSameDateLink = async () => {
      if (selectedRows.length === 0) {
        return toast.warn('No patients selected.');
      }

      const firstItem = selectedRows[0];
      if (!firstItem?.patient_information?.phone) {
        return toast.warn('Selected patient has no phone number.');
      }

      const pName = [
        firstItem?.patient_information?.first_name || '',
        firstItem?.patient_information?.middle_name || '',
        firstItem?.patient_information?.family_name || '',
      ]
        .filter(Boolean)
        .join(' ');
      const apptDate = selectedRows[0]?.appointment_date;
      const dateDay = handleDay(moment(apptDate).format('dddd'));
      const arrr = [
        'الجلسة الأولى',
        'الجلسة الثانية',
        'الجلسة الثالثة',
        'الجلسة الرابعة',
        'الجلسة الخامسة',
        'الجلسة السادسة',
        'الجلسة السابعة',
        'الجلسة الثامنة',
        'الجلسة التاسعة',
        'الجلسة العاشرة',
      ];

      let totalStr = `عميلنا العزيز ${pName}\n`;
      totalStr += 'مرحبا بك في مركز الأفق المشرق للخدمات الطبية\n';
      // totalStr += ` لجلسة يوم الأربعاء في نذكركم بوجود موعد ${apptDate} ${dateDay} \n`;
      totalStr += `نذكركم بوجود موعد لجلسة`;
      totalStr += `يوم ${dateDay} في ${apptDate}\n`;

      let hasMultiplePatients = false;

      selectedRows?.forEach((item, index) => {
        if (item?.patient_information?.phone !== firstItem?.patient_information?.phone) {
          hasMultiplePatients = true;
        } else {
          const ApptTime = fTimeString(item?.start_time) || '';
          totalStr += `${arrr[index]}\n`;
          totalStr += `${item?.duration}m ${item?.service_type_information?.name || ''} ${ApptTime}\n`;
        }
      });

      totalStr += 'Notes: \n';
      totalStr += 'مع أطيب التحيات - مركز الأفق المشرق';

      if (hasMultiplePatients) {
        return toast.warn('Please select one patient at a time.');
      } else {
        window.open(
          `https://api.whatsapp.com/send?phone=${firstItem?.patient_information?.phone}&text=${encodeURIComponent(totalStr)}`
        );
        handleClearRows();
      }
    };

    const handleWhatsappMultiLink = async () => {
      if (selectedRows.length === 0) {
        return toast.warn('No patients selected.');
      }

      const firstItem = selectedRows[0];
      if (!firstItem?.patient_information?.phone) {
        return toast.warn('Selected patient has no phone number.');
      }

      const pName = [
        firstItem?.patient_information?.first_name || '',
        firstItem?.patient_information?.middle_name || '',
        firstItem?.patient_information?.family_name || '',
      ]
        .filter(Boolean)
        .join(' ');

      let totalStr = `عميلنا العزيز ${pName}\n`;
      totalStr += 'مرحبا بك في مركز الأفق المشرق للخدمات الطبية\n';
      totalStr += 'نذكركم بوجود موعد\n';

      let hasMultiplePatients = false;

      selectedRows?.forEach((item) => {
        if (item?.patient_information?.phone !== firstItem?.patient_information?.phone) {
          hasMultiplePatients = true;
        } else {
          const ApptTime = fTimeString(item?.start_time) || '';
          const apptDate = moment(item?.appointment_date).format('DD-MM-YYYY');
          const dateDay = handleDay(moment(item?.appointment_date).format('dddd'));

          totalStr += `جلسة في ${apptDate} يوم ${dateDay} ${item?.duration}m ${item?.service_type_information?.name || ''} ${ApptTime}\n`;
        }
      });

      totalStr += 'مع أطيب التحيات - مركز الأفق المشرق';

      if (hasMultiplePatients) {
        return toast.warn('Please select one patient at a time.');
      } else {
        window.open(
          `https://api.whatsapp.com/send?phone=${firstItem?.patient_information?.phone}&text=${encodeURIComponent(totalStr)}`
        );
        handleClearRows();
      }
    };

    const handleWDate = () => {
      if (selectedRows?.every((item) => item?.appointment_date === selectedRows[0]?.appointment_date)) {
        handleWhatsappSameDateLink();
      } else {
        handleWhatsappMultiLink();
      }
    };

    const handleSowtWhatsappLink = async () => {
      if (selectedRows.length === 0) {
        return toast.warn('No patients selected.');
      }

      const firstItem = selectedRows[0];
      if (!firstItem?.patient_information?.phone) {
        return toast.warn('Selected patient has no phone number.');
      }

      // const pName = [
      //   firstItem?.patient_information?.first_name || '',
      //   firstItem?.patient_information?.middle_name || '',
      //   firstItem?.patient_information?.family_name || '',
      // ]
      //   .filter(Boolean)
      //   .join(' ');

      let arabicStr = ``;
      let engStr = ``;
      arabicStr += 'مرحبا, تم تأكيد موعدكم\n';
      engStr += `Hello, your appointment has been confirmed for \n`;

      let hasMultiplePatients = false;

      selectedRows.forEach((item) => {
        if (item?.patient_information?.phone !== firstItem?.patient_information?.phone) {
          hasMultiplePatients = true;
        } else {
          const ApptTime = fTimeString(item?.start_time) || '';
          const apptDate = moment(item?.appointment_date).format('DD-MM-YYYY');
          arabicStr += `تاريخ ${apptDate} الساعة ${ApptTime}\n`;
          engStr += `Date ${apptDate} Time ${ApptTime}.\n`;
        }
      });

      arabicStr += '*يرجى منكم تأكيد او الغاء الحضور للموعد, نشكر تعاونكم\n';
      engStr += `*Please confirm or cancel attendance for the appointment. We thank you for your cooperation.`;
      var totalPart = `${arabicStr} \n ${engStr}`;

      if (hasMultiplePatients) {
        return toast.warn('Please select one patient at a time.');
      } else {
        window.open(
          `https://api.whatsapp.com/send?phone=${firstItem.patient_information.phone}&text=${encodeURIComponent(totalPart)}`
        );
        handleClearRows();
      }
    };

    return (
      <>
        <Box sx={{ width: '30rem', display: 'flex', justifyContent: 'space-between' }}>
          <Box sx={{ width: '10rem', ml: 'auto', mr: 1 }}>
            {!isStatus && apptStatus?.view && (
              <MuiSelect label="Status" value={status} changeHandler={(newValue) => handleStatus(newValue)}>
                <MenuItem value="">Choose</MenuItem>
                {apptStatusList?.map((option, index) => (
                  <MenuItem key={`${option?.id}_${index}`} disabled={option?.is_reschedule} value={option?.id}>
                    {option?.name}
                  </MenuItem>
                ))}
              </MuiSelect>
            )}
          </Box>
          {apptPrints?.view && (
            <MuiSubmitBtn type="button" text={t('print_all')} variant="outlined" onClick={() => handlePrintAppt()}>
              {t('print_all')}
            </MuiSubmitBtn>
          )}
          {/* <MuiSubmitBtn type="button" text="Cancel" variant="outlined" onClick={() => handleStatus('Cancelled')}>
            {t('cancel')}
          </MuiSubmitBtn> */}
          {/* <MuiSubmitBtn type="button" text="Whatsapp" variant="outlined" onClick={() => handleWhatsappLink()} /> */}
          {console.log(window.location.origin)}
          {window.location.origin === 'https://bhcfms.tabebek.com' && apptSendWhatsapp?.view && (
            <MuiSubmitBtn type="button" text="Whatsapp" variant="outlined" onClick={() => handleWDate()} />
          )}
          {window.location.origin === 'https://sowt.tabebek.com' && apptSendWhatsapp?.view && (
            <MuiSubmitBtn type="button" text="Whatsapp" variant="outlined" onClick={() => handleSowtWhatsappLink()} />
          )}
        </Box>
      </>
    );
  }, [status, tableData, selectedRows, invoiceData, setInvoiceData, apptStatusList]);

  const handleRowSelected = React.useCallback(
    (state) => {
      setSelectedRows(state.selectedRows);
    },
    [selectedRows, invoiceData]
  );

  // const isSelectedRows = React.useCallback((row) => isStatus(row), []);

  return (
    <>
      {invoiceData && (
        <PrintComponent
          text={'Print Appointment'}
          onPrintOpen={() => setInvoiceData(null)}
          child={<MultipleApptPrint invoice={{ ...invoiceData, created_by: userData.name }} />}
        />
      )}
      <DataTable
        title={selectedRows?.length > 0 ? ' ' : ''}
        columns={visibleColumns}
        data={tableData}
        direction="auto"
        responsive
        contextActions={contextActions}
        selectableRows
        // selectableRowSelected={isSelectedRows}
        // selectableRowDisabled={isSelectedRows}
        onSelectedRowsChange={handleRowSelected}
        clearSelectedRows={toggledClearRows}
        customStyles={customStyles}
        highlightOnHover
        pointerOnHover
        expandableRows
        expandableRowDisabled={(row) => (row?.services?.length > 0 ? false : true)}
        expandableRowsComponent={ExpandedComponent}
      />
      <DataTableSettingModal
        open={open}
        close={() => setOpen(false)}
        tableColums={tableColums}
        omittedColumns={omittedColumns}
        preDisabled={[t('date'), t('appt_id'), t('service'), t('patient'), t('time'), t('status')]}
        handleCheckboxChange={handleCheckboxChange}
      />
      <AddUpdateAppointment
        isTempPatient={isTempPatient}
        setIsTempPatient={setIsTempPatient}
        tempAptData={tempAptData}
        setTempAptData={setTempAptData}
      />
      {isShow && <NotSubmittedDataModel open={isShow} close={() => setIsShow(false)} returnedData={returnedData} />}
    </>
  );
};

export default SearchApptTable;

const genderIconStyle = {
  marginLeft: '1rem',
  fontSize: '1.3rem',
};

const menuPaperStyle = {
  elevation: 0,
  sx: {
    overflow: 'visible',
    filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.32))',
    mt: 1.5,
    '& .MuiAvatar-root': {
      width: 32,
      height: 32,
      ml: -0.5,
      mr: 1,
    },
    '&::before': {
      content: '""',
      display: 'block',
      position: 'absolute',
      top: 0,
      right: 14,
      width: 10,
      height: 10,
      bgcolor: 'background.paper',
      transform: 'translateY(-50%) rotate(45deg)',
      zIndex: 0,
    },
  },
  // style: {
  //   maxHeight: 48 * 4.5,
  //   width: '20ch',
  // },
};

// const handleWhatsappLink = async () => {
//   var totalStr = '';
//   const firstItem = selectedRows[0];
//   var isArr = [];
//   var pName = `${firstItem?.patient_information?.first_name || ''} ${
//     firstItem?.patient_information?.middle_name || ''
//   } ${firstItem?.patient_information?.family_name || ''}`;
//   var a1 = `  عميلنا العزيز ${pName} `;
//   var a2 = ` مرحباً بك في مركز الأفق المشرق للخدمات الطبية`;
//   var a5 = `  مع أطيب التحيات - مركز الأفق المشرق`;
//   var a4 = ` الساعة نذكركم بوجود موعد`;
//   totalStr += a1 + a2 + a4;
//   selectedRows?.map((i) => {
//     if (i?.patient_information?.phone !== firstItem?.patient_information?.phone) isArr.push(true);
//     else {
//       var ApptTime = fTimeString(i?.start_time) || '';
//       var apptDate = moment(i?.appointment_date).format('DD-MM-YYYY');
//       var a3 = `  لجلسة في ${apptDate} ${i?.duration}m  ${i?.service_type || ''} ${ApptTime}..... `;
//       totalStr += a3;

//       //         totalStr += `عميلنا العزيز ${pName}
//       //   مرحباً بك في مركز الأفق المشرق للخدمات الطبية.
//       //   نذكركم بوجود موعد لجلسة في ${apptDate}
//       //   جلسة    ${i?.service_type || ''} ${i?.duration}m
//       // مع أطيب التحيات - مركز الأفق المشرق الساعة ${ApptTime}
//       //          `;
//     }
//   });
//   totalStr += a5;
//   if (isArr?.length > 0) return toast.warn('Please select one patient at a time.');
//   else {
//     window.open(
//       `https://api.whatsapp.com/send?phone=${firstItem?.patient_information?.phone}&text=${encodeURIComponent(totalStr)}`
//     );
//     handleClearRows();
//   }
// };
