import React from 'react';
import { StyledDataTable } from 'src/services/shared/sharedStyle';
import SearchPatientInput from '../../pages/appointment-classes/add-update-appt-class/assigned-patients/SearchPatientInput';
import { useSelector } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import AddIcon from '@mui/icons-material/Add';
import { handlePatientJson } from '../../pages/appointment-classes/config/ApptClassSlice';
import { useDispatch } from 'react-redux';
import { Checkbox, Grid } from '@mui/material';
import { t } from 'i18next';
import AssignedPatientsTableAction from '../../pages/appointment-classes/add-update-appt-class/assigned-patients/AssignedPatientsTableAction';
import { toast } from 'react-toastify';
import { ClassPatientConfirmed } from '../../pages/appointment-classes/config/ApptClassApi';

const ClassApptPatients = () => {
  const dispatch = useDispatch();
  const { assignPatientJson } = useSelector((state) => state.ApptClassSlice);
  const { classApptObj } = useSelector((state) => state.ClassApptSlice);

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
      minWidth: '30%',
      cell: (row, index) => (
        <SearchPatientInput row={row} index={index} viewOnly={row?.patientData?.status === 'prev'} />
      ),
      selector: (row) => row?.patientData?.name || '-',
    },
    {
      name: 'ID',
      sortable: false,
      selector: (row) => row?.patientData?.iqama_id_no || '-',
    },
    {
      name: 'Gender',
      sortable: false,
      selector: (row) => row?.patientData?.gender || '-',
    },
    {
      name: 'Phone',
      sortable: false,
      minWidth: '7rem',
      selector: (row) => row?.patientData?.patient_information?.phone || '-',
    },
    {
      name: 'Is Confirm',
      sortable: false,
      minWidth: '5rem',
      selector: (row, index) => {
        return (
          <>
            <Checkbox
              size="small"
              checked={row?.patientData?.patient_confirmed}
              onChange={(e) => handlePatientConfirmed(e.target.checked, row, index)}
            />
          </>
        );
      },
    },
    {
      name: 'Action',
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
