import React, { useCallback, useEffect, useState } from 'react';
import { Box, Button, Grid, IconButton, List, ListItem, ListItemText, MenuItem, Tooltip } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import {
  GetApptStatusBulk,
  ViewBulkAppointment,
  BulkApptTemplate,
} from 'src/features/schedules/pages/bulk-appointments/config/BulkAppointmentApi';
import moment from 'moment';
import { fTimeString } from 'src/utils/formatTime';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import DataTable from 'react-data-table-component';
import LinkIcon from '@mui/icons-material/Link';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
// import BulkPatientTreatmentForm from './BulkPatientTreatmentForm';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiSideModal from 'src/components/ui/MuiSideModal';
import ApptFormsModal from 'src/features/schedules/add-update-appt/appt-forms/appt-forms-modal';
import MuiSelect from 'src/components/form/MuiSelect';
import { MultiApptStatus } from '../../appointments/config/AppointmentApi';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { GetBUGenSettingsObjs } from 'src/features/business-unit/business-unit-profile/config/BusinessUnitApi';

const ViewBulkCompletedModal = ({ selectedItem, show, setShow }) => {
  const dispatch = useDispatch();
  const { singleCompletedBulk, apptStatusListBulk } = useSelector((state) => state.BulkAppointmentSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const primaryDoctor = logedinBusinessunitList[0]?.setting?.bulk_print_primary_doctor || false;
  const allowFuture = logedinBusinessunitList[0]?.setting?.allow_future_appt_attendance || false;

  const [status, setStatus] = useState('');

  const [signLink, setSignLink] = useState('');
  const [isCopy, setIsCopy] = useState(false);
  const [open, setOpen] = useState(false);
  const [signUnSigned, setSignUnSigned] = useState('');
  const [selectedRows, setSelectedRows] = useState([]);
  const [toggledClearRows, setToggleClearRows] = useState(false);
  const [list, setList] = useState([]);
  const [formShow, setFormShow] = useState(false);

  useEffect(() => {
    setList(singleCompletedBulk?.bulkApppoinent);
  }, [singleCompletedBulk?.bulkApppoinent]);

  const tNoteObj = {
    business_unit_id: singleCompletedBulk?.business_unit_id || '',
    staff_id: singleCompletedBulk?.staff_id || '',
    speciality_id: singleCompletedBulk?.peciality_information?.id,
  };

  useEffect(() => {
    dispatch(GetApptStatusBulk('Bulk Appointment'))
      ?.unwrap()
      .then(({ data: sData }) => {});
    const handleCopy = () => {
      setIsCopy(false);
    };
    handleCopy();
    const copyInterval = setInterval(handleCopy, 5000);
    return () => {
      clearInterval(copyInterval);
    };
  }, []);

  const handleViewBulk = () => {
    setShow(true);
    dispatch(ViewBulkAppointment(selectedItem?.id))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setList(data?.data?.bulkApppoinent);
          setSignLink('');
        }
      });
  };

  const tableColums = [
    {
      name: '#',
      sortable: false,
      omit: false,
      selector: (_, index) => `${index + 1}.`,
    },
    {
      name: 'Practitioner',
      sortable: false,
      omit: false,
      selector: (row) => {
        console.log(row);
        return (
          <Tooltip placement="left" title={`${row?.staff_information?.name} `}>
            <span>{`${row?.staff_information?.name || ''} `}</span>
          </Tooltip>
        );
      },
      fixed: true,
    },
    {
      name: 'Appt. ID',
      sortable: false,
      omit: false,
      selector: (row) => (row?.appointment_id ? `${row?.appointment_id || ''}` : ''),
    },
    {
      name: 'Appt. Date',
      sortable: false,
      omit: false,
      selector: (row) => (row?.date ? moment(row?.date).format('DD-MM-YYYY') : '-'),
    },
    {
      name: 'Start Time',
      sortable: false,
      omit: false,
      selector: (row) => fTimeString(row?.start_time),
      style: {
        minWidth: '0 !important',
      },
    },
    {
      name: 'End Time',
      sortable: false,
      omit: false,
      selector: (row) => fTimeString(row?.end_time),
      style: {
        minWidth: '0 !important',
      },
    },
    {
      name: 'Status',
      sortable: false,
      omit: false,
      cell: (row) => row?.bulk_status_information?.name || '',
      style: {
        minWidth: '0 !important',
      },
    },
    {
      name: 'Sign.',
      sortable: false,
      omit: false,
      cell: (row) => {
        var sign = null;
        row?.attendance_template?.content?.sections?.map((i) => {
          i?.questionsContent?.map((j) => {
            console.log(j?.qType, j?.signatureType);
            if (j?.qType === 'Signature' && j?.signatureType === 'Draw') {
              sign = j?.questionAns;
            }
          });
        });
        return sign && row?.bulk_status_information?.show_signature ? (
          <img
            src={sign}
            alt="attendance_certificate"
            style={{
              width: '3rem',
              height: '3rem',
            }}
          />
        ) : (
          ''
        );
      },
      style: {
        minWidth: '0 !important',
      },
    },
  ];

  const handleRowSelected = useCallback((state) => {
    console.log(state.selectedRows, 'state');

    setSelectedRows(state.selectedRows);
    // setSignLink('');

    if (state?.selectedRows?.length) {
      dispatch(
        BulkApptTemplate({
          business_unit_id: logedinBusinessunitList[0]?.id,
        })
      )
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            if (data?.data) {
              console.log(data, 'data');
              var send_link = `${window.location.origin}/bulk-attendance-certificate#${data?.data?.hashId}/`;
              state.selectedRows?.map((item, index) => {
                if (index < state.selectedRows?.length - 1) send_link += `${item?.hashId}/`;
                else send_link += `${item?.hashId}`;
              });
              setSignLink(send_link);
            }
          }
        });
    } else {
      setSignLink('');
    }
  }, []);

  const handleGenerateLink = (formID) => {
    var send_link = `${window.location.origin}/bulk-attendance-certificate#${formID}/`;
    selectedRows?.map((item, index) => {
      if (index < selectedRows?.length - 1) send_link += `${item?.hashId}/`;
      else send_link += `${item?.hashId}`;
    });
    setSignLink(send_link);
  };

  const handleAttOpen = () => {
    setFormShow(true);
  };

  const handleCopyLink = () => {
    navigator.clipboard
      .writeText(signLink)
      .then(() => {
        setIsCopy(true);
      })
      .catch((err) => {
        toast.warn('Unable to copy text to clipboard..!');
      });
  };

  const handleMoveToNewTab = () => {
    window.open(signLink);
  };

  const handleAssignTreatmentForm = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedRows([]);
    setToggleClearRows(!toggledClearRows);
  };

  const disabledRows = (row) => {
    let hasSignature = false;

    // Check for signature
    row?.attendance_template?.content?.sections?.forEach((section) => {
      section?.questionsContent?.forEach((question) => {
        if (question?.qType === 'Signature' && question?.signatureType === 'Draw' && question?.questionAns) {
          hasSignature = true;
        }
      });
    });

    // Date comparison logic
    const isFutureDate = moment(row?.date).isAfter(moment(), 'day');
    const dateDisabled = !allowFuture && isFutureDate;

    // Row is disabled if either condition is true
    return hasSignature || dateDisabled;
  };

  const handleSignUnSign = (newValue) => {
    setSignUnSigned(newValue);
    var newList;
    if (newValue === 'Signed') {
      newList = singleCompletedBulk?.bulkApppoinent?.filter((i) => i?.attendance_certificate?.signature);
    } else if (newValue === 'Not-Signed') {
      newList = singleCompletedBulk?.bulkApppoinent?.filter((i) => !i?.attendance_certificate?.signature);
    } else {
      newList = singleCompletedBulk?.bulkApppoinent;
    }
    setList(newList);
  };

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
            handleViewBulk();
            setSelectedRows([]);
            handleClearRows();
            setStatus('');
          }
        });
    };

    const handleClearRows = () => {
      setToggleClearRows(!toggledClearRows);
    };

    return (
      <>
        <Box sx={{ width: '30rem', display: 'flex', justifyContent: 'space-between' }}>
          <Box sx={{ width: '10rem', ml: 'auto', mr: 1 }}>
            <MuiSelect label="Status" value={status} changeHandler={(newValue) => handleStatus(newValue)}>
              <MenuItem value="">Choose</MenuItem>
              {apptStatusListBulk?.map((option, index) => (
                <MenuItem key={`${option?.id}_${index}`} disabled={option?.is_reschedule} value={option?.id}>
                  {option?.name}
                </MenuItem>
              ))}
            </MuiSelect>
          </Box>
        </Box>
      </>
    );
  }, [list, selectedRows, apptStatusListBulk]);

  return (
    <>
      <MuiSideModal close={() => setShow(false)} open={show} title={t(`BLK - ${selectedItem?.bulk_number}`)} size="lg">
        <Grid container spacing={2}>
          {/* <Grid item xs={12} md={4}>
            <MuiAutoComplete
              name="sign_unsigned"
              label={t('')}
              list={['Signed', 'Not-Signed']}
              isOptionEqualToValue={(option, value) => option === value}
              getOptionLabel={(option) => option || ''}
              inputValue={signUnSigned}
              value={signUnSigned}
              changehandler={(newValue) => handleSignUnSign(newValue)}
            />
          </Grid> */}
          <Grid item xs={12}>
            <DataTable
              title={selectedRows?.length > 0 ? ' ' : ''}
              columns={tableColums}
              data={list}
              direction="auto"
              responsive
              subHeaderAlign="right"
              subHeaderWrap
              fixedHeader
              highlightOnHover
              pointerOnHover
              onSelectedRowsChange={handleRowSelected}
              selectableRows
              selectableRowDisabled={disabledRows}
              clearSelectedRows={toggledClearRows}
              contextActions={contextActions}
              customStyles={customStyles}
            />
          </Grid>
          {selectedRows?.length > 0 && (
            <Grid item xs={12} md={2}>
              <Button variant="contained" type="button" onClick={() => handleAttOpen()}>
                Forms
              </Button>
            </Grid>
          )}
          {/* {selectedRows?.length > 0 && (
            <Grid item xs={12} md={2}>
              <Button variant="contained" type="button" onClick={() => handleAssignTreatmentForm()}>
                Attach Form
              </Button>
            </Grid>
          )} */}
          {signLink && (
            <Grid item xs={12}>
              <List sx={sendFormStyle}>
                <ListItem>
                  <IconButton>
                    <LinkIcon />
                  </IconButton>
                  <ListItemText
                    primary={signLink}
                    sx={{
                      overflow: 'scroll',
                    }}
                  />
                  <MuiSubmitBtn
                    variant="text"
                    width="9rem"
                    height="2rem"
                    text={isCopy ? 'Copied' : 'copy'}
                    onClick={() => handleCopyLink()}
                  />
                  <IconButton onClick={() => handleMoveToNewTab()}>
                    <OpenInNewIcon />
                  </IconButton>
                  {/* <IconButton
                    onClick={() => {
                      window.open(
                        `https://api.whatsapp.com/send?phone=${selectedItem?.patient_information?.phone}&text=${encodeURIComponent(signLink)}`
                      );
                    }}
                  >
                    <WhatsAppIcon />
                  </IconButton> */}
                </ListItem>
              </List>
            </Grid>
          )}
        </Grid>
      </MuiSideModal>
      {formShow && (
        <ApptFormsModal
          open={formShow}
          close={() => setFormShow(false)}
          tempType="For Attendance"
          formIdForBulk={handleGenerateLink}
        />
      )}
      {/* <BulkPatientTreatmentForm open={open} close={() => handleClose()} selectedRows={selectedRows} tNoteObj={tNoteObj} /> */}
    </>
  );
};

export default ViewBulkCompletedModal;

const sendFormStyle = {
  width: '100%',
  padding: '0 !important',
  '.MuiListItem-root': {
    display: 'flex',
    justifyContent: 'flex-start',
    alignContent: 'center',
    borderBottom: (t) => `1px solid ${t.palette.grey.light}`,
    ':hover': {
      backgroundColor: (t) => t.palette.grey.light,
      cursor: 'pointer',
      '.MuiIconButton-root': {
        svg: {
          color: (t) => t.palette.primary.main,
        },
        ':hover': {
          backgroundColor: 'none',
        },
      },
    },
    '.MuiListItemText-root': {
      margin: '4px',
    },
    '.MuiIconButton-root': {
      color: (t) => t.palette.primary.main,
      borderRadius: '50%',
      padding: '12px',
      ':hover': {
        backgroundColor: 'none',
      },
    },
  },
  '.qrWrapper': {
    width: '50% !important',
    margin: 'auto !important',
    textAlign: 'center !important',
    svg: {
      width: '10rem !important',
    },
  },
};
