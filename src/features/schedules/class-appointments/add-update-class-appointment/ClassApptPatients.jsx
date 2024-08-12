import React from 'react';
import { HtmlTooltip, StyledDataTable } from 'src/services/shared/sharedStyle';
import SearchPatientInput from '../../pages/appointment-classes/add-update-appt-class/assigned-patients/SearchPatientInput';
import { useSelector } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import AddIcon from '@mui/icons-material/Add';
import { handlePatientJson } from '../../pages/appointment-classes/config/ApptClassSlice';
import { useDispatch } from 'react-redux';
import { Box, Button, Checkbox, Grid, MenuItem, Typography } from '@mui/material';
import { t } from 'i18next';
import AssignedPatientsTableAction from '../../pages/appointment-classes/add-update-appt-class/assigned-patients/AssignedPatientsTableAction';
import { toast } from 'react-toastify';
import { ClassPatientConfirmed } from '../../pages/appointment-classes/config/ApptClassApi';
import DropDown from 'src/components/ui/DropDown';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { AppointmentStatus } from '../../pages/appointments/config/AppointmentApi';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';

const ClassApptPatients = () => {
  const dispatch = useDispatch();
  const { assignPatientJson } = useSelector((state) => state.ApptClassSlice);
  const { classApptObj } = useSelector((state) => state.ClassApptSlice);
  const TableApptStatus = ({ selectedItem, index }) => {
    const dispatch = useDispatch();
    const { apptStatusList } = useSelector((state) => state.AddUpdateApptSlice);
    const selectedStatus = apptStatusList?.find((i) => i?.id === selectedItem?.patientData?.appointment_status);

    // console.log({ selectedItem });

    const [show1, setShow1] = React.useState(null);

    const handleStatus = (item) => {
      setShow1(null);

      if (selectedItem?.patientData?.status === 'prev') {
        const body1 = {
          id: selectedItem?.patientData?.appointment_id,
          appointment_status: item?.id,
        };

        dispatch(AppointmentStatus(body1))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              dispatch(
                handlePatientJson({
                  check: 'apptStatus',
                  newValue: item?.id,
                  index,
                })
              );
            }
          });

        // dispatch(
        //   ClassPatientConfirmed({
        //     appointment_id: row?.patientData?.appointment_id,
        //     patient_confirmed: newValue,
        //   })
        // )
        //   .unwrap()
        //   .then(({ data }) => {
        //     if (data?.success) {
        //       dispatch(
        //         handlePatientJson({
        //           check: 'patientConfirm',
        //           newValue,
        //           index,
        //         })
        //       );
        //     }
        //   });
      } else {
        dispatch(
          handlePatientJson({
            check: 'apptStatus',
            newValue: item?.id,
            index,
          })
        );
      }
    };

    return (
      <>
        <Button
          variant="outlined"
          disabled={
            !selectedItem?.patientData ||
            // selectedItem?.patientData?.status === 'prev' ||
            selectedStatus?.name === 'Cancelled' ||
            selectedStatus?.name === 'Completed'
          }
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            // width: '100%',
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
          {selectedStatus?.name || apptStatusList[0]?.name}
        </Button>
        <DropDown ddWidth="6rem" control={show1} setcontrol={setShow1} mtop="1.7rem">
          {apptStatusList?.map((item) => (
            <MenuItem
              sx={{
                fontSize: '14px !important',
                width: '6rem',
                color:
                  selectedItem?.appointment_status === item?.id
                    ? selectedItem?.appt_status_information?.font_colour
                    : '#000',
                backgroundColor:
                  selectedItem?.appointment_status === item?.id ? selectedItem?.appt_status_information?.colour : '',
                '&:hover': {
                  backgroundColor:
                    selectedItem?.appointment_status === item?.id ? selectedItem?.appt_status_information?.colour : '',
                  color:
                    selectedItem?.appointment_status === item?.id
                      ? selectedItem?.appt_status_information?.font_colour
                      : '#000',
                },
              }}
              onClick={() => handleStatus(item)}
            >
              {item?.name}
            </MenuItem>
          ))}
        </DropDown>
      </>
    );
  };

  const handlePatientConfirmed = (newValue, row, index) => {
    if (row?.patientData?.status === 'prev') {
      dispatch(
        ClassPatientConfirmed({
          appointment_id: row?.patientData?.appointment_id,
          patient_confirmed: newValue,
        })
      )
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(
              handlePatientJson({
                check: 'patientConfirm',
                newValue,
                index,
              })
            );
          }
        });
    } else {
      dispatch(
        handlePatientJson({
          check: 'patientConfirm',
          newValue,
          index,
        })
      );
    }
  };

  const tableColums = [
    {
      name: '#',
      sortable: false,
      grow: '0',
      minWidth: '3rem',
      cell: (_, index) => `${index + 1}.`,
    },
    {
      name: 'Patient',
      sortable: false,
      minWidth: '25%',
      cell: (row, index) => (
        <SearchPatientInput row={row} index={index} viewOnly={row?.patientData?.status === 'prev'} />
      ),
      selector: (row) => row?.patientData?.name || '-',
    },
    {
      name: 'ID',
      sortable: false,
      maxWidth: '5rem',
      selector: (row) => row?.patientData?.iqama_id_no || '-',
    },
    {
      name: 'Gender',
      maxWidth: '5rem',

      sortable: false,
      selector: (row) => row?.patientData?.gender || '-',
    },
    {
      name: 'Phone',
      sortable: false,
      maxWidth: '7rem',
      selector: (row) => row?.patientData?.patient_information?.phone || '-',
      cell: (row, index) => <CustomTableCell value={row.patientData?.patient_information?.phone || ''} />,
    },

    {
      name: 'Status',
      sortable: false,
      minWidth: '8rem',
      selector: (row, index) => {
        // console.log(row);
        return (
          <Box sx={{ display: 'flex' }}>
            <Box pt={0.75}>
              <TableApptStatus selectedItem={row} index={index} />
            </Box>
            <HtmlTooltip
              title={
                <Typography variant="caption" color="inherit">
                  {row?.appointment_information?.patient_confirmed ? 'Patient confirmed' : 'Confirm patient'}
                </Typography>
              }
            >
              <Checkbox
                disabled={
                  !row?.patientData ||
                  row?.patientData?.appointment_status === 'Cancelled' ||
                  row?.patientData?.appointment_status === 'Completed'
                }
                size="small"
                checked={row?.patientData?.patient_confirmed}
                onChange={(e) => handlePatientConfirmed(e.target.checked, row, index)}
              />
            </HtmlTooltip>
          </Box>
        );
      },
    },
    {
      name: 'Action',
      maxWidth: '4rem',
      cell: (row, index) => <AssignedPatientsTableAction row={row} index={index} viewOnly={false} />,
      allowOverflow: true,
      button: true,
    },
  ];

  const handleAddRow = () => {
    if (assignPatientJson?.length < classApptObj?.patient_count) {
      dispatch(
        handlePatientJson({
          check: 'addPatient',
        })
      );
    } else {
      toast.warn(`You can link only ${classApptObj?.patient_count} Patients with this class.`);
    }
  };

  return (
    <>
      <Grid container marginTop spacing={2}>
        <Grid item xs={12}>
          <StyledDataTable
            title=""
            columns={tableColums}
            data={assignPatientJson}
            direction="auto"
            responsive
            subHeaderAlign="right"
            subHeaderWrap
            fixedHeader
            highlightOnHover
            pointerOnHover
          />
        </Grid>
        <Grid item xs={12}>
          <MuiSubmitBtn
            variant="contained"
            textSize="1rem"
            marginLeft="0px"
            width="6rem"
            height="2.3rem"
            type="button"
            startIcon={<AddIcon />}
            text={t('Patient')}
            onClick={() => handleAddRow()}
          />
        </Grid>
      </Grid>
    </>
  );
};

export default ClassApptPatients;
