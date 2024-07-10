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
import { checkAptColor, statusArr } from 'src/features/clinical/ClinicalMain';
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
import { HtmlTooltip } from 'src/services/shared/sharedStyle';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import NotSubmittedDataModel from './NotSubmittedDataModel';
import MultipleApptPrint from '../print-appt/MultipleApptPrint';
import PrintComponent from 'src/components/ui/PrintComponent';
import { getDateFormate } from 'src/constants/helper';
import NotesIcon from '@mui/icons-material/Notes';
import ShortTextIcon from '@mui/icons-material/ShortText';
import { ClassPatientConfirmed } from 'src/features/schedules/pages/appointment-classes/config/ApptClassApi';

const TableApptStatus = ({ selectedItem, index }) => {
  const dispatch = useDispatch();
  const [show1, setShow1] = useState(null);

  const isDisabled =
    selectedItem?.appointment_status === 'Cancelled' || selectedItem?.appointment_status === 'Completed';

  const handleStatus = (type) => {
    setShow1(null);
    const body1 = {
      id: selectedItem?.id,
      appointment_status: type,
    };
    dispatch(AppointmentStatus(body1))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          dispatch(handleApptList({ check: 'apptFilter', index, type }));
        }
      });
  };

  const handlePatientConfirm = (newValue) => {
    dispatch(
      ClassPatientConfirmed({
        appointment_id: selectedItem?.appointment_information?.appointment_id,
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
          width: '100%',
          height: '27px',
          fontSize: '11px',
          textTransform: 'capitalize',
          color: `${checkAptColor(selectedItem?.appointment_status)} !important`,
          border: `1px solid ${checkAptColor(selectedItem?.appointment_status)} !important`,
          '&:hover': {
            border: `1px solid ${checkAptColor(selectedItem?.appointment_status)} !important`,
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
        {selectedItem?.appointment_status}
      </Button>
      <DropDown control={show1} setcontrol={setShow1} mtop="1.7rem">
        {statusArr?.map((item) => (
          <MenuItem
            sx={{
              fontSize: '14px !important',
              width: '6rem',
              color: selectedItem?.appointment_status === item?.title ? '#fff' : '#000',
              backgroundColor: selectedItem?.appointment_status === item?.title ? item?.bgColor : '',
              '&:hover': {
                backgroundColor: selectedItem?.appointment_status === item?.title ? item?.bgColor : '',
                color: selectedItem?.appointment_status === item?.title ? '#fff' : '#000',
              },
            }}
            onClick={() => handleStatus(item?.title)}
          >
            {item?.title}
          </MenuItem>
        ))}
      </DropDown>
      <HtmlTooltip
        title={
          <Typography variant="caption" color="inherit">
            {selectedItem?.appointment_information?.patient_confirmed ? 'Patient confirmed' : 'Confirm patient'}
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
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      {row?.appointment_id}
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
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);

  const { billing_service_order } = roleHasPermissionList;
  const { searchApptFilterObj } = useSelector((state) => state.AppointmentSlice);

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

  const isStatus = (row) => row?.appointment_status === 'Cancelled' || row?.appointment_status === 'Completed';

  const ShowSvrc = ({ row }) => {
    const fi = row?.services[0];
    const grandAmt = fi?.grand_total;
    const paidAmt = fi?.paid_total;

    var receiptAmt = row?.services?.reduce((a, o) => {
      return a + parseFloat(o?.receipt_amount);
    }, 0);
    var sumTotal = paidAmt + receiptAmt;

    var newStatus =
      sumTotal === 0 ? 'Unpaid' : sumTotal < grandAmt ? 'Partially Paid' : sumTotal >= grandAmt ? 'Paid' : '';

    const qty1 = row?.services?.reduce((a, o) => {
      return a + parseFloat(o?.actual_quantity || 0);
    }, 0);

    const qty2 = row?.services?.reduce((a, o) => {
      return a + (parseFloat(o?.delivery_qty || 0) - parseFloat(o?.credit_note_qty || 0));
    }, 0);

    // const invQtyStatus = () => {
    //   var invQtySum = 0;
    //   var paidStatus = '';
    //   row?.services?.map((i) => {
    //     if (i?.invoice_qty?.length > 0) {
    //       i?.invoice_qty?.map((j) => {
    //         invQtySum += j?.quantity;
    //         paidStatus =
    //           j?.paid_status === 'Partially Paid'
    //             ? 'Partially Paid'
    //             : j?.paid_status === 'Unpaid'
    //               ? 'Unpaid'
    //               : j?.paid_status === 'Paid'
    //                 ? 'Paid'
    //                 : paidStatus;
    //       });
    //       invQtySum = invQtySum - Number(i?.delivery_note_quantity?.credit_note);
    //     }
    //     if (invQtySum <= 0) paidStatus = '';
    //   });

    //   return {
    //     paidStatus,
    //   };
    // };

    const handleNavigate = () => {
      if (fi?.status === 'Draft') {
        navigate(`/update-service-order/${fi?.service_order_id}`);
        // window.open(`/update-service-order/${fi?.service_order_id}`, '_blank');
      } else {
        if (billing_service_order?.view) {
          navigate(`/billing/view-service-order`, {
            state: {
              isView: true,
              id: fi?.service_order_id,
              // status: 'Completed',
            },
          });
        }
      }
    };

    const upperQty = qty1 - qty2;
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
        <CustomTableCell value={`${row?.service_type || ''} ${row?.duration}m`} />
        {row?.comment && (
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
      name: 'Date',
      sortable: false,
      omit: false,
      grow: 0,
      selector: (row) => moment(row?.appointment_date).format('DD-MM-YYYY') || '-',
    },
    {
      name: 'Appt. ID',
      sortable: false,
      omit: false,
      grow: 0,
      cell: (row) => <TableApptType row={row} />,
      selector: (row) => row?.appointment_id,
    },
    {
      name: 'Service',
      sortable: false,
      omit: false,
      minWidth: '13rem',
      cell: (row) => <ShowSvrc row={row} />,
      selector: (row) => (row?.services.length > 0 && row?.services[0]?.english_description) || '-',
    },
    {
      name: 'Patient',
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
      name: 'Practitioner',
      sortable: false,
      omit: false,
      grow: 3,
      minWidth: '10rem',
      cell: (row) => <PractitionerCell row={row} />,
      selector: (row) => row?.staff_information?.name || '-',
    },
    {
      name: 'Speciality',
      sortable: false,
      omit: false,
      grow: 2,
      cell: (row) => <CustomTableCell value={row?.speciality_information?.speciality} />,
      selector: (row) => row?.speciality_information?.speciality || '-',
    },
    {
      name: 'Time',
      sortable: false,
      omit: false,
      grow: 3,
      cell: (row) => (
        <CustomTableCell value={`${fTimeString(row?.start_time) || ''} - ${fTimeString(row?.end_time) || ''}`} />
      ),
      selector: (row) => `${row?.start_time || ''} - ${row?.end_time || ''}`,
    },
    // {
    //   name: 'Duration',
    //   sortable: false,
    //   omit: false,
    //   grow: 0,
    //   selector: (row) => row?.duration || '-',
    // },
    {
      name: 'Status',
      sortable: false,
      omit: false,
      minWidth: '11rem',
      cell: (row, index) => <TableApptStatus selectedItem={row} index={index} />,
      selector: (row) => row?.appointment_status || '-',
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

  const ExpandedComponent = React.useCallback(({ data }) => <ServicesDetailsTable selectedItem={data} />, [tableData]);

  const contextActions = React.useMemo(() => {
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
          appointment_status: watch('appointment_status') || '',
          sub_speciality_id: [],
          bill_type: '',
          appointment_id: '',
        })
      )
        .unwrap()
        .then(({ data }) => {
          if (data.success) {
            setInvoiceData(data?.data);
          }
        });
    };

    return (
      <>
        <Box sx={{ width: '30rem', display: 'flex', justifyContent: 'space-between' }}>
          <Box sx={{ width: '10rem', ml: 'auto', mr: 1 }}>
            <MuiSelect label="Status" value={status} changeHandler={(newValue) => handleStatus(newValue)}>
              <MenuItem value="">Choose</MenuItem>
              {statusArr.map((option, index) => (
                <MenuItem key={`${option.title}_${index}`} value={option.title}>
                  {option.title}
                </MenuItem>
              ))}
            </MuiSelect>
          </Box>
          <MuiSubmitBtn type="button" text="Print All" variant="outlined" onClick={() => handlePrintAppt()}>
            Print All
          </MuiSubmitBtn>
          <MuiSubmitBtn type="button" text="Cancel" variant="outlined" onClick={() => handleStatus('Cancelled')}>
            Cancel
          </MuiSubmitBtn>
        </Box>
      </>
    );
  }, [status, tableData, selectedRows, invoiceData, setInvoiceData]);

  const handleRowSelected = React.useCallback(
    (state) => {
      setSelectedRows(state.selectedRows);
    },
    [selectedRows, invoiceData]
  );

  const isSelectedRows = React.useCallback((row) => isStatus(row), []);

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
        selectableRowDisabled={isSelectedRows}
        onSelectedRowsChange={handleRowSelected}
        clearSelectedRows={toggledClearRows}
        customStyles={customStyles}
        expandableRows
        expandableRowDisabled={(row) => (row.services?.length > 0 ? false : true)}
        expandableRowsComponent={ExpandedComponent}
      />
      <DataTableSettingModal
        open={open}
        close={() => setOpen(false)}
        tableColums={tableColums}
        omittedColumns={omittedColumns}
        preDisabled={['Date', 'Appt. ID', 'Service', 'Patient', 'Time', 'Status']}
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
  // color: '#49d364 !important',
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

// {row?.class_relation_id ? (
//   row?.patient_information?.gender === 'Male' ? (
//     <GroupsIcon
//       sx={{
//         marginLeft: '1rem',
//         fontSize: '1.3rem',
//         color: '#49d364 !important',
//       }}
//     />
//   ) : (
//     <Groups2Icon
//       sx={{
//         marginLeft: '1rem',
//         fontSize: '1.3rem',
//         color: '#f33cc7 !important',
//       }}
//     />
//   )
// ) : row?.patient_information?.gender === 'Male' ? (
//   <PersonIcon
//     sx={{
//       marginLeft: '1rem',
//       fontSize: '1.3rem',
//       color: '#49d364 !important',
//     }}
//   />
// ) : (
//   <Person2Icon
//     sx={{
//       marginLeft: '1rem',
//       fontSize: '1.3rem',
//       color: '#f33cc7 !important',
//     }}
//   />
// )}
