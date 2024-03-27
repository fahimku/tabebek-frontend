import React, { useCallback, useState } from 'react';
import { useDispatch } from 'react-redux';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import DataTable from 'react-data-table-component';
import SearchAppTableAction from './SearchAppTableAction';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import { Box, Button, IconButton, MenuItem, Tooltip, Typography } from '@mui/material';
import SettingsIcon from '@mui/icons-material/Settings';
import { checkAptColor, statusArr } from 'src/features/clinical/ClinicalMain';
import MuiSelect from 'src/components/form/MuiSelect';
import { AppointmentStatus, MultiApptStatus } from '../../../../config/AppointmentApi';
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
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import { t } from 'i18next';

const TableApptStatus = ({ selectedItem, fetchList }) => {
  const dispatch = useDispatch();
  const [show1, setShow1] = useState(null);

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
          fetchList();
        }
      });
  };

  return (
    <>
      <Button
        variant="outlined"
        disabled={selectedItem?.appointment_status === 'Cancelled' || selectedItem?.appointment_status === 'Completed'}
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          width: '100%',
          height: '27px',
          fontSize: '11px',
          textTransform: 'capitalize',
          color: checkAptColor(selectedItem?.appointment_status),
          border: `1px solid ${checkAptColor(selectedItem?.appointment_status)}`,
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
      {/* <MuiCheckBox label={t('Confirmed')} /> */}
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
            // sx={{
            //   fontSize: '14px !important',
            //   width: '6rem',
            //   color: item?.appointment_status === item?.title ? '#fff' : '#000',
            //   backgroundColor: item?.appointment_status === item?.title ? item?.bgColor : '',
            //   '&:hover': {
            //     backgroundColor: item?.appointment_status === item?.title ? item?.bgColor : '',
            //     color: item?.appointment_status === item?.title ? '#fff' : '#000',
            //   },
            // }}
            onClick={() => handleStatus(item?.title)}
          >
            {item?.title}
          </MenuItem>
        ))}
      </DropDown>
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
      {row?.class_relation_id ? (
        row?.patient_information?.gender === 'Male' ? (
          <GroupsIcon
            sx={{
              marginLeft: '1rem',
              fontSize: '1.3rem',
              color: '#49d364 !important',
            }}
          />
        ) : (
          <Groups2Icon
            sx={{
              marginLeft: '1rem',
              fontSize: '1.3rem',
              color: '#f33cc7 !important',
            }}
          />
        )
      ) : row?.patient_information?.gender === 'Male' ? (
        <PersonIcon
          sx={{
            marginLeft: '1rem',
            fontSize: '1.3rem',
            color: '#49d364 !important',
          }}
        />
      ) : (
        <Person2Icon
          sx={{
            marginLeft: '1rem',
            fontSize: '1.3rem',
            color: '#f33cc7 !important',
          }}
        />
      )}
    </Box>
  );
};

const SearchApptTable = ({
  tableData,
  filters,
  loading,
  totalRows,
  handlePerRowsChange,
  handlePageChange,
  fetchList,
}) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { billing_service_order } = roleHasPermissionList;

  const [selectedRows, setSelectedRows] = useState([]);
  const [status, setStatus] = useState('');
  const [open, setOpen] = useState('');
  const [omittedColumns, setOmittedColumns] = useState([]);
  const [isTempPatient, setIsTempPatient] = useState(false);
  const [tempAptData, setTempAptData] = useState(null);

  const ShowSvrc = ({ row }) => {
    var fi = row?.services[0];
    var qty1 = fi?.actual_quantity;

    const qty2 = row?.services?.reduce((a, object) => {
      return a + (parseFloat(object?.delivery_qty || 0) - parseFloat(object?.credit_note_qty));
    }, 0);

    const invQtyStatus = () => {
      var invQtySum = 0;
      var paidStatus = '';
      row?.services?.map((i) => {
        if (i?.invoice_qty?.length > 0) {
          i?.invoice_qty?.map((j) => {
            invQtySum += j?.quantity;
            paidStatus =
              j?.paid_status === 'Partially Paid'
                ? 'Partially Paid'
                : j?.paid_status === 'Unpaid'
                ? 'Unpaid'
                : j?.paid_status === 'Paid'
                ? 'Paid'
                : paidStatus;
          });
          invQtySum = invQtySum - Number(i?.delivery_note_quantity?.credit_note);
        }
        if (invQtySum <= 0) paidStatus = '';
      });

      return {
        paidStatus,
      };
    };

    const handleNavigate = () => {
      if (fi?.status === 'Draft') {
        navigate(`/update-service-order/${fi?.service_order_id}`);
        // window.open(`/update-service-order/${fi?.service_order_id}`, '_blank');
      } else {
        if (billing_service_order?.view) {
          navigate(`/view-service-order`, {
            state: {
              isView: true,
              id: fi?.service_order_id,
              // status: 'Completed',
            },
          });
        }
      }
    };

    return (
      <>
        <Box
          className="styledLink"
          sx={{
            marginRight: '.2rem',
            width: '4.5rem',
            color:
              fi?.type === 'Service' || invQtyStatus().paidStatus !== 'Paid' ? 'orange !important' : 'green !important',
            display: row?.services?.length > 0 ? 'block' : 'none',
          }}
          onClick={() => handleNavigate(row)}
        >
          {`${qty1 - qty2} / ${qty1} `}
        </Box>
        <CustomTableCell
          value={`${row?.services.length > 0 ? fi?.english_description : row?.service_type || ''} ${row?.duration}m`}
        />
        {row?.comment && (
          <Tooltip arrow TransitionComponent={Fade} enterDelay={500} leaveDelay={200} title={row?.comment || ''}>
            <IconButton>
              <MessageIcon />
            </IconButton>
          </Tooltip>
        )}
      </>
    );
  };

  const tableColums = [
    {
      name: 'Date',
      sortable: false,
      omit: false,
      grow: 0,
      // selector: (row) => (row?.appointment_date ? getDate(new Date(row?.appointment_date)) : '-'),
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
      grow: 2,
      cell: (row) => <ShowSvrc row={row} />,
      selector: (row) => (row?.services.length > 0 && row?.services[0]?.english_description) || '-',
    },
    // {
    //   name: 'Payment Status',
    //   sortable: false,
    //   omit: false,
    //   grow: '1',
    //   cell: (row) =>
    //     row?.paid_status ? (
    //       <PaidIcon fontSize="1rem" color="secondary" />
    //     ) : (
    //       <PaidIcon fontSize="1rem" color="secondary" />
    //     ),
    //   selector: (row) => row?.services || '-',
    // },
    {
      name: 'Patient',
      sortable: false,
      omit: false,
      grow: 4,
      cell: (row) => {
        const iValue = (
          <Box
            className="styledLink"
            onClick={() => {
              navigate(`/patient/update/${row?.patient_id}`);
            }}
          >
            {`${row?.patient_information?.patient_mrn || ''} - ${row?.patient_information?.first_name || ''} ${
              row?.patient_information?.middle_name || ''
            } ${row?.patient_information?.family_name || ''}`}
            <br />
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
          </Box>
        );
        return (
          <Tooltip title="Go to file">
            <CustomTableCell value={iValue} />
          </Tooltip>
        );
      },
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
      cell: (row) => <CustomTableCell value={row?.staff_information?.name} />,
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
      width: '8.5rem',
      cell: (row) => <TableApptStatus selectedItem={row} fetchList={fetchList} />,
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

  const handleRowSelected = React.useCallback((state) => {
    setSelectedRows(state.selectedRows);
  }, []);

  const ExpandedComponent = React.useCallback(({ data }) => <ServicesDetailsTable selectedItem={data} />, [tableData]);

  const contextActions = React.useMemo(() => {
    const handleStatus = (newValue) => {
      setStatus(newValue);
      const body = {
        appointment_status: newValue,
        appointments: selectedRows?.map((i) => i?.id),
      };
      dispatch(MultiApptStatus(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setSelectedRows([]);
            fetchList();
          }
        });
    };

    return (
      <Box
        sx={{
          width: '10rem',
        }}
      >
        <MuiSelect label="Status" value={status} changeHandler={(newValue) => handleStatus(newValue)}>
          <MenuItem value="">Choose</MenuItem>
          {statusArr.map((option, index) => (
            <MenuItem key={`${option.title}_${index}`} value={option.title}>
              {option.title}
            </MenuItem>
          ))}
        </MuiSelect>
      </Box>
    );
  }, [status, tableData, selectedRows]);

  return (
    <>
      <DataTable
        title={filters}
        columns={visibleColumns}
        data={tableData}
        pagination
        paginationServer
        paginationTotalRows={totalRows}
        paginationComponent={CustomTablePagination}
        progressPending={loading}
        progressComponent={<LinearIndeterminate />}
        onChangeRowsPerPage={handlePerRowsChange}
        onChangePage={handlePageChange}
        direction="auto"
        responsive
        subHeaderAlign="right"
        subHeaderWrap
        fixedHeader
        highlightOnHover
        pointerOnHover
        // onSelectedRowsChange={handleRowSelected}
        // selectableRows
        contextActions={contextActions}
        // selectableRowsNoSelectAll={true}
        // selectableRowSelected={isSelectedRows}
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
    </>
  );
};

export default SearchApptTable;
