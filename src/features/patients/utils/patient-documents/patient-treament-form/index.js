import React, { useEffect, useRef, useState } from 'react';
import { Button, Grid, ListItemIcon, ListItemText, MenuItem } from '@mui/material';
import { t } from 'i18next';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import {
  GetTreatmentNotes,
  storeAppointmentTemplateNote,
  TemplateNoteSearch,
} from 'src/features/clinical/config/ClinicalApi';
import { StyledDataTable, tableInputStyle } from 'src/services/shared/sharedStyle';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import DeleteIcon from '@mui/icons-material/Delete';
import ShareIcon from '@mui/icons-material/Share';
import AddBoxIcon from '@mui/icons-material/AddBox';
import { IconButton } from '@mui/material';
import { handleTreatmentNote } from 'src/features/clinical/config/ClinicalSlice';
import { MoreVert, Share } from '@mui/icons-material';
import DropDown from 'src/components/ui/DropDown';

const TreatmentFormAction = ({ row }) => {
  const dispatch = useDispatch();
  const [menu, setMenu] = useState(null);

  const handleDelete = () => {
    dispatch(
      handleTreatmentNote({
        check: 'DELETE',
        newValue: row,
      })
    );
    setMenu(null);
  };

  const handleShare = () => {
    console.log('Sharing:', row);
    setMenu(null);
  };

  return (
    <>
      <IconButton onClick={(event) => setMenu(event.currentTarget)}>
        <MoreVert />
      </IconButton>
      {menu && (
        <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
          <MenuItem onClick={handleShare}>
            <ListItemIcon>
              <Share />
            </ListItemIcon>
            <ListItemText primary={t('Share')} />
          </MenuItem>
          <MenuItem onClick={handleDelete}>
            <ListItemIcon>
              <DeleteIcon />
            </ListItemIcon>
            <ListItemText primary={t('Delete')} />
          </MenuItem>
        </DropDown>
      )}
    </>
  );
};

const ApptPatientTreatmentForm = ({ aptData }) => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { singleApptData: singleAptData } = useSelector((state) => state.AddUpdateApptSlice);
  const { treatmentNotesList } = useSelector((state) => state.ClinicalSlice);
  const [availableForms, setAvailableForms] = React.useState([]);

  const singleApptData = aptData || singleAptData;
  const buID = logedinBusinessunitList?.length > 0 ? logedinBusinessunitList[0]?.id : '';

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;

    // Get treatment notes
    dispatch(GetTreatmentNotes(singleApptData?.id));

    // Get available forms
    const body = {
      business_unit_id: buID,
      staff_id: '',
      speciality_id: '',
      search: '',
      template_type: 'Treatment',
      start_point: 0,
      limit: 100000,
    };

    dispatch(TemplateNoteSearch(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setAvailableForms(data?.data);
        }
      });
  }, []);

  const handleTreatmentSave = () => {
    var tempIds = [];
    treatmentNotesList?.map((i) => {
      if (!i?.hash_id) {
        tempIds.push(i?.id);
      }
    });
    const saveObj = {
      patient_id: singleApptData?.patient_id || '',
      appointment_id: singleApptData?.id || '',
      template_id: tempIds || [],
      staff_id: singleApptData?.staff_id?.id || '',
      specialty_id: singleApptData?.speciality_information?.id || '',
      business_unit_id: singleApptData?.business_unit_id || '',
    };
    dispatch(storeAppointmentTemplateNote(saveObj)).then(() => {
      dispatch(GetTreatmentNotes(singleApptData?.id));
    });
  };

  // Combine and mark added forms
  const allForms = availableForms.map((form) => {
    const isAdded = treatmentNotesList?.some((added) => added.id === form.id);
    return { ...form, isAdded };
  });

  const tableColumns = [
    {
      name: t('Name'),
      sortable: false,
      cell: (row) => <CustomTableCell value={row?.name || ''} />,
      selector: (row) => row?.name || '',
    },
    {
      name: t('Template Type'),
      sortable: false,
      selector: (row) => row?.template_type || '',
    },
    {
      name: t('Status'),
      sortable: false,
      selector: (row) => row?.status || '',
    },
    {
      name: t('action'),
      cell: (row) => <TreatmentFormAction row={row} />,
      allowOverflow: true,
      button: true,
    },
  ];

  return (
    <>
      <Grid container spacing={2} marginBottom={2} marginTop={0}>
        <Grid item xs={12}>
          <StyledDataTable
            columns={tableColumns}
            data={allForms}
            customStyles={tableInputStyle}
            pagination
            noDataComponent={t('No Records Found')}
          />
        </Grid>
        <Grid item xs={12} textAlign="right">
          {treatmentNotesList?.length > 0 && (
            <Button
              variant="outlined"
              type="button"
              sx={{
                width: '6rem',
                height: '2.2rem',
              }}
              onClick={() => handleTreatmentSave()}
            >
              {t('save')}
            </Button>
          )}
        </Grid>
      </Grid>
    </>
  );
};

export default ApptPatientTreatmentForm;
