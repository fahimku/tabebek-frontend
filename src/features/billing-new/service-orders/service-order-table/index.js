import React, { useCallback, useState } from 'react';
import DataTable from 'react-data-table-component';
import { Box, IconButton, ListItemIcon, ListItemText, MenuItem, Typography } from '@mui/material';
import { dataTableStyle, HtmlTooltip } from 'src/services/shared/sharedStyle';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import ServiceOrderAccordion from './ServiceOrderAccordion';
import { useNavigate } from 'react-router-dom';
import MuiChip from 'src/components/form/MuiChip';
import { useSelector } from 'react-redux';
import {
  handlePrintObjectServiceOrderView,
  handleServiceOrderStatus,
  handleSOPatient,
} from '../config/ServiceOrderSlice';
import { useDispatch } from 'react-redux';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import SettingsIcon from '@mui/icons-material/Settings';
import ServiceOrderDeleteReasonModal from './ServiceOrderDeleteReasonModal';
import DropDown from 'src/components/ui/DropDown';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import moment from 'moment';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import PrintIcon from '@mui/icons-material/Print';
import SendIcon from '@mui/icons-material/Send';
import PrintComponent from 'src/components/ui/PrintComponent';
import {
  handleCashMultiStaffServices,
  handlePractitioners,
  handleSOSelectedItems,
  setSOLoading,
} from '../cash-service-order/config/CashServiceOrderSlice';
import ServiceOrderDraftPrint from '../../billing-prints/service-order-prints/ServiceOrderDraftPrint';
import { GetApprovedServiceOrderView, GetSingleServiceOrder, GetSOStaff, SOStaffSp } from '../config/ServiceOrderApi';
import ServiceOrderApprovedPrint from '../../billing-prints/service-order-prints/ServiceOrderApprovedPrint';

export const handleStatus = (status) => {
  var color = '';
  var bgColor = '';
  if (status === 'Approved') {
    color = 'rgb(17, 141, 87)';
    bgColor = 'rgba(34, 197, 94, 0.16)';
  } else if (status === 'Completed' || status === 'Approved') {
    color = 'rgb(17, 141, 87)';
    bgColor = 'rgba(34, 197, 94, 0.16)';
  } else if (status === 'To Deliver and Bill' || status === 'To Deliver' || status === 'To Bill') {
    color = '#9c4621';
    bgColor = '#fff5f0';
  } else if (status === 'Cancelled') {
    color = 'rgb(183, 29, 24)';
    bgColor = 'rgba(255, 86, 48, 0.16)';
  } else if (status === 'Reviewed') {
    color = 'rgb(243 206 25)';
    bgColor = 'rgb(255 239 97 / 26%)';
  } else if (status === 'In-Process') {
    color = 'rgb(183, 110, 0)';
    bgColor = 'rgba(255, 171, 0, 0.16)';
  } else if (status === 'Rejected') {
    color = 'rgb(183, 29, 24)';
    bgColor = 'rgba(255, 86, 48, 0.16)';
  } else if (status === 'Not Required') {
    color = '';
    bgColor = '';
  } else {
    color = 'rgb(99, 115, 129)';
    bgColor = 'rgba(145, 158, 171, 0.16)';
  }

  return (
    <>
      {status ? <MuiChip color={color} bgColor={bgColor} label={status === 'Approved' ? 'Completed' : status} /> : ''}
    </>
  );
};

const SOTableAction = ({ row }) => {
  const { singleServiceOrderObj, footerTotalObj, selectedItemsList, cashMultiStaffList } = useSelector(
    (state) => state.CashServiceOrderSlice
  );
  const { userData } = useSelector((state) => state.AuthSlice);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [anchorEl, setAnchorEl] = useState(null);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const [printableObj, setPrintableObj] = React.useState(null);
  const [openPrint, setOpenPrint] = React.useState(false);

  const isDelete = row?.status === 'Draft' && roleHasPermissionList?.billing_service_order?.delete;

  const handleOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleNavigate = () => {
    dispatch(handleServiceOrderStatus(false));
    if (roleHasPermissionList?.billing_service_order?.edit && row?.status === 'Draft') {
      navigate(`/billing/update-service-order/${row?.id}`, {
        state: {
          isView: false,
          status: row?.status,
          billType: row?.bill_type,
        },
      });
    }
    if (roleHasPermissionList?.billing_service_order?.view && row?.status !== 'Draft') {
      navigate(`/billing/view-service-order/${row?.id}`, {
        state: {
          isView: true,
          status: row?.status,
        },
      });
    }
  };

  const handleSOView = (stId) => {
    dispatch(GetApprovedServiceOrderView(stId))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const newObj = data?.data;
          dispatch(handlePrintObjectServiceOrderView(newObj));

          dispatch(
            handleSOPatient({
              check: 'REPLACE_OBJ',
              value: {
                patient_id:
                  {
                    ...newObj?.patient_information,
                    id: newObj?.patient_id,
                    bill_type: newObj?.bill_type,
                  } || '',
                is_group: newObj?.so_section === 'Group',
                is_multiple: newObj?.so_section === 'Multiple',
              },
            })
          );

          if (newObj?.so_section === 'Multiple') {
            setTimeout(() => {
              const obj = {
                ...newObj,
                bill_services: newObj?.bill_services,
              };
              setPrintableObj(obj);
              setOpenPrint(true);
            }, 1000); // 1 second delay
          } else {
            setTimeout(() => {
              const obj = {
                ...newObj,
                bill_services: newObj?.bill_services,
              };
              setPrintableObj(obj);
              setOpenPrint(true);
            }, 1000); // 1 second delay
          }
        }
      });
  };

  const handleSODraft = (dId) => {
    dispatch(GetSingleServiceOrder(dId))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const newObj = data?.data;

          dispatch(
            handleSOPatient({
              check: 'REPLACE_OBJ',
              value: {
                patient_id:
                  {
                    ...newObj?.patient_information,
                    id: newObj?.patient_id,
                    bill_type: newObj?.bill_type,
                  } || '',
                is_group: newObj?.so_section === 'Group',
                is_multiple: newObj?.so_section === 'Multiple',
              },
            })
          );

          if (newObj?.so_section === 'Multiple') {
            handleIsMultipleData(newObj);
          } else {
            handleIsSingleData(newObj);
          }
        } else {
          dispatch(setSOLoading(false));
          toast.error('Something went wrong.');
        }
      });
  };

  const handleIsSingleData = (newObj) => {
    dispatch(GetSOStaff())
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          var doctorList = [];

          newObj?.practitioners?.map((docItem) => {
            const findDoc = data?.data?.find((i) => i?.id === docItem?.staff_id);
            dispatch(
              SOStaffSp({
                date: '',
                practitioner_id: findDoc?.id,
                allow_multiple_appointments: findDoc?.allow_multiple_appointments || '',
              })
            )
              .unwrap()
              .then(({ data }) => {
                if (data?.success && data?.data?.length > 0) {
                  const findSp = data?.data?.find((i) => i?.id === docItem?.specialty_id);
                  const findSubSp = findSp?.sub_specialities?.find((i) => i?.id === docItem?.sub_specialty_id);
                  var obj = {
                    staff_id: findDoc || '',
                    staff_type: null,
                    specialty_id: findSp,
                    sub_specialty_id: findSubSp,
                    spList: data?.data,
                  };
                  doctorList = [...doctorList, obj];
                  dispatch(
                    handlePractitioners({
                      check: 'REPLACE_ARR',
                      value: doctorList,
                    })
                  );

                  var billArr = [];
                  newObj?.bill_services?.forEach((i) => {
                    billArr.push({
                      ...i,
                      discount: i?.implement_discount,
                      discount_amount: i?.implement_discount_amount,
                    });
                  });

                  dispatch(
                    handleSOSelectedItems({
                      check: 'list',
                      newList: billArr,
                      fValue: null,
                    })
                  );
                  dispatch(
                    handleSOSelectedItems({
                      check: 'calc',
                      c_id: newObj?.patient_information?.country_id,
                      isDamt: false,
                    })
                  );
                  dispatch(setSOLoading(false));

                  setTimeout(() => {
                    const obj = {
                      ...newObj,
                      bill_services: selectedItemsList,
                    };

                    console.log('inside', obj);
                    setPrintableObj(obj);
                    setOpenPrint(true);
                  }, 1000);
                } else {
                  dispatch(setSOLoading(false));
                  toast.error('Something went wrong.');
                }
              });
          });
        } else {
          dispatch(setSOLoading(false));
          toast.error('Something went wrong.');
        }
      });
  };

  const handleIsMultipleData = (newObj) => {
    dispatch(GetSOStaff())
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          var finalList = [];

          newObj?.practitioners?.map((docItem) => {
            const findDoc = data?.data?.find((i) => i?.id === docItem?.staff_id);
            dispatch(
              SOStaffSp({
                date: '',
                practitioner_id: findDoc?.id,
                allow_multiple_appointments: findDoc?.allow_multiple_appointments || '',
              })
            )
              .unwrap()
              .then(({ data }) => {
                if (data?.success && data?.data?.length > 0) {
                  const findSp = data?.data?.find((i) => i?.id === docItem?.specialty_id);
                  const findSubSp = findSp?.sub_specialities?.find((i) => i?.id === docItem?.sub_specialty_id);
                  const billArr = [];
                  newObj?.bill_services?.forEach((i) => {
                    if (
                      i?.staff_id == findDoc?.id ||
                      (i?.services?.length > 0 && i?.services[0]?.staff_id == findDoc?.id)
                    ) {
                      billArr.push({
                        ...i,
                        discount: i?.implement_discount,
                        discount_amount: i?.implement_discount_amount,
                      });
                    }
                  });
                  var obj = {
                    staff_id: findDoc || '',
                    staff_type: null,
                    specialty_id: findSp,
                    sub_specialty_id: findSubSp,
                    spList: data?.data,
                    srAndPkgList: billArr,
                  };

                  finalList = [...finalList, obj];
                  dispatch(
                    handleCashMultiStaffServices({
                      check: 'REPLACE_ARR',
                      value: finalList,
                      fValue: null,
                    })
                  );
                  dispatch(
                    handleCashMultiStaffServices({
                      check: 'CASH_MULTI_CALC',
                      c_id: newObj?.patient_information?.country_id,
                      isDamt: false,
                    })
                  );
                  console.log('newObj', newObj);
                  setTimeout(() => {
                    const obj = {
                      ...newObj,
                      bill_services: finalList,
                    };

                    setPrintableObj(obj);
                    setOpenPrint(true);
                  }, 1000);
                }
              });
          });
          dispatch(setSOLoading(false));
          // if (approve_service_order?.add) {
          //   dispatch(handleServiceOrderStatus(false));
          // } else {
          //   dispatch(handleServiceOrderStatus(true));
          // }
        } else {
          dispatch(setSOLoading(false));
          // if (approve_service_order?.add) {
          //   dispatch(handleServiceOrderStatus(false));
          // } else {
          //   dispatch(handleServiceOrderStatus(true));
          // }
        }
      });
  };

  const handleWhatsappLink = () => {
    const pPhone = row?.patient_information?.phone || '966565625980';
    const printLink = `${window.location.origin}/service-order/${row?.id}`;
    // const printLink = `http://localhost:3000/service-order/${row?.id}`;
    window.open(`https://api.whatsapp.com/send?phone=+${pPhone}&text=${encodeURIComponent(printLink)}`);
  };

  return (
    <>
      <IconButton onClick={(event) => handleOpen(event)}>
        <MoreVertIcon />
      </IconButton>

      {anchorEl && (
        <DropDown ddlist={[]} control={anchorEl} setcontrol={setAnchorEl}>
          {isDelete && <ServiceOrderDeleteReasonModal selectedId={row?.id} setAnchorEl={setAnchorEl} />}
          <MenuItem
            onClick={() => {
              row.status === 'Draft' ? handleSODraft(row.id) : handleSOView(row.id);
            }}
          >
            <ListItemIcon>
              <PrintIcon fontSize="small" sx={{ fontSize: '1.1rem' }} />
            </ListItemIcon>
            <ListItemText>Print</ListItemText>
          </MenuItem>
          <MenuItem onClick={() => handleNavigate()}>
            <ListItemIcon>
              <RemoveRedEyeIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>View</ListItemText>
          </MenuItem>
          {row?.status !== 'Draft' && (
            <MenuItem disabled onClick={() => handleWhatsappLink()}>
              <ListItemIcon>
                <SendIcon fontSize="small" sx={{ fontSize: '1.1rem' }} />
              </ListItemIcon>
              <ListItemText>WhatsApp</ListItemText>
            </MenuItem>
          )}
        </DropDown>
      )}

      {row.status === 'Draft' ? (
        <>
          {openPrint && (
            <PrintComponent
              text={''}
              onPrintOpen={() => {
                setOpenPrint(false);
                setPrintableObj(null);
              }}
              child={
                <ServiceOrderDraftPrint
                  printObj={printableObj}
                  footerTotalObj={footerTotalObj}
                  printedName={userData?.name}
                />
              }
            />
          )}
        </>
      ) : (
        <>
          {openPrint && (
            <PrintComponent
              text={''}
              onPrintOpen={() => {
                setOpenPrint(false);
                setPrintableObj(null);
              }}
              child={
                <ServiceOrderApprovedPrint
                  printObj={printableObj}
                  footerTotalObj={footerTotalObj}
                  printedName={userData?.name}
                />
              }
            />
          )}
        </>
      )}
    </>
  );
};

const ServiceOrderTable = ({ tableData, loading, totalRows, handlePageChange, handlePerRowsChange }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const { billing_service_order } = roleHasPermissionList;

  const [omittedColumns, setOmittedColumns] = useState([]);
  const [open, setOpen] = useState(false);

  const handleNavigate = (row) => {
    dispatch(handleServiceOrderStatus(false));
    if (billing_service_order?.edit && row?.status === 'Draft') {
      navigate(`/billing/update-service-order/${row?.id}`, {
        state: {
          isView: false,
          status: row?.status,
          billType: row?.bill_type,
        },
      });
    }
    if (billing_service_order?.view && row?.status !== 'Draft') {
      navigate(`/billing/view-service-order/${row?.id}`, {
        state: {
          isView: true,
          status: row?.status,
        },
      });
    }
  };

  const tableColums = [
    {
      name: 'No.',
      sortable: false,
      omit: false,
      cell: (row) => {
        return (
          <Box className="styledLink" onClick={() => handleNavigate(row)}>
            {row?.order_number ? `Order - ${row?.order_number}` : `DRFT - ${row?.draft_number}` || '-'}
          </Box>
        );
      },
    },
    {
      name: 'Date',
      sortable: false,
      omit: false,
      selector: (row) => (row?.create_date ? moment(row?.create_date).format('DD-MM-YYYY') : '-'),
      // selector: (row) => Changed by bagicha sir
      //   row?.appt_class_information?.appointment_date
      //     ? getDateFormate(new Date(row?.appt_class_information?.appointment_date))
      //     : '-',
    },
    {
      name: 'Appt. ID',
      sortable: false,
      omit: false,
      cell: (row) => row?.appt_class_information?.appointment_id || '-',
      selector: (row) => row?.appt_class_information?.appointment_id,
    },
    {
      name: 'Qty',
      sortable: false,
      omit: false,
      selector: (row) => row?.quantity || '-',
    },
    {
      name: 'Patient',
      sortable: false,
      omit: false,
      cell: (row) => {
        const iValue = (
          <HtmlTooltip
            title={
              <Typography variant="caption" color="inherit">
                Go to file
              </Typography>
            }
          >
            <Box
              className="styledLink"
              onClick={() => {
                navigate(`/patient/update/${row?.patient_id}`);
              }}
            >
              {`${row?.patient_information?.patient_mrn || ''} - ${row?.patient_information?.first_name || ''} ${
                row?.patient_information?.middle_name || ''
              } ${row?.patient_information?.family_name || ''} `}
            </Box>
          </HtmlTooltip>
        );
        return <CustomTableCell value={iValue} />;
      },
    },
    {
      name: 'Practitioner',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={`${row?.practitioners?.map((i) => i?.name)?.toString() || ''} `} />,
    },
    {
      name: 'Bill Type',
      sortable: false,
      omit: false,
      cell: (row) => row?.bill_type,
      selector: (row) => row?.bill_type,
      style: {
        minWidth: '0 !important',
      },
    },
    {
      name: 'Order Type',
      sortable: false,
      omit: false,
      cell: (row) => (row?.so_section ? row?.so_section : 'Single'),
      selector: (row) => (row?.so_section ? row?.so_section : 'Single'),
      style: {
        minWidth: '0 !important',
      },
    },
    {
      name: 'Status',
      sortable: false,
      omit: false,
      cell: (row) => handleStatus(row?.status) || '',
      style: {
        minWidth: '0 !important',
      },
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
      cell: (row) => <SOTableAction row={row} />,
      allowOverflow: true,
      button: true,
    },
  ];

  const ExpandedComponent = useCallback(({ data }) => <ServiceOrderAccordion selectedItem={data} />, [tableData]);

  const handleCheckboxChange = (columnName) => {
    // Toggle the visibility of the column
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };

  const visibleColumns = tableColums.filter((column) => !omittedColumns?.includes(column?.name));

  return (
    <>
      <DataTable
        title=""
        columns={visibleColumns}
        data={tableData}
        pagination
        progressPending={loading}
        paginationComponent={DataTablePagination}
        progressComponent={<LinearIndeterminate />}
        paginationServer
        paginationTotalRows={totalRows}
        onChangeRowsPerPage={handlePerRowsChange}
        onChangePage={handlePageChange}
        //  defaultSortFieldId={1}
        direction="auto"
        fixedHeaderScrollHeight="75vh"
        responsive
        subHeaderAlign="right"
        subHeaderWrap
        fixedHeader
        highlightOnHover
        expandableRows
        expandableRowsComponent={ExpandedComponent}
        pointerOnHover
        customStyles={dataTableStyle}
      />
      <DataTableSettingModal
        open={open}
        close={() => setOpen(false)}
        tableColums={tableColums}
        omittedColumns={omittedColumns}
        preDisabled={['No.', 'Date', 'Appt. ID', 'Patient', 'Bill Type']}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default ServiceOrderTable;
