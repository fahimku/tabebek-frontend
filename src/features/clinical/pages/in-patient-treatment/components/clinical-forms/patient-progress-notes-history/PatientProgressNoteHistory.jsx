import React, { useCallback, useState } from 'react';
import { Autocomplete, Checkbox, Chip, FormControlLabel, Grid, TextField } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { getDateFormate, getToday } from 'src/constants/helper';
import {
  GetTreatmentNoteBUApi,
  MultiBranchSpDoc,
} from 'src/features/forms/pages/treatment-notes-templates/config/TreatmentNotesTemplatesApi';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useLocation, useParams } from 'react-router-dom';
import PatientTNoteHistoryTable from './PatientTNoteHistoryTable';
import { GetPatientTemplateNotes } from 'src/features/patients/config/PatientApi';
import MuiSideModal from 'src/components/ui/MuiSideModal';

const PatientProgressNoteHistory = ({ disabledStatus }) => {
  const [open, setOpen] = useState(false);
  const dispatch = useDispatch();
  // const { id } = useParams();
  const { pathname } = useLocation();
  const aptId = pathname?.split('/')[3];
  const patientId = pathname?.split('/')[4];
  const { control, watch, setValue } = useForm({
    defaultValues: {
      start_date: null,
      end_date: null,
    },
  });
  const { userData } = useSelector((state) => state.AuthSlice);
  const { patientTemplateNotesList } = useSelector((state) => state.PatientSlice);
  const { buNotesList } = useSelector((state) => state.TreatmentNotesTemplatesSlice);

  const [multiSpList, setMultiSpList] = useState([]);
  const [multiDocList, setMultiDocList] = useState([]);

  const [buSelected, setBuSelected] = useState([]);
  const [spSelected, setSpSelected] = useState([]);
  const [docSelected, setDocSelected] = useState([]);

  const [loading, setLoading] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);

  const body = {
    start_point: 0,
    limit: rowsPerPage,
    business_unit_id: [],
    speciality_id: [],
    staff_id: [],
    start_date: null,
    end_date: null,
    appointment_id: null,
  };

  const fetchList = () => {
    setLoading(true);
    let buIds = buSelected.map((a) => a.id);
    let spIds = spSelected.map((a) => a.speciality_id);
    let docIds = docSelected.map((a) => a.id);

    body.business_unit_id = buIds;
    body.speciality_id = spIds;
    body.staff_id = docIds;
    body.start_date = watch('start_date') ? getDateFormate(watch('start_date')) : null;
    body.end_date = watch('end_date') ? getDateFormate(watch('end_date')) : null;
    body.appointment_id = aptId;

    dispatch(
      GetPatientTemplateNotes({
        id: patientId,
        filterObj: body,
      })
    )
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setLoading(false);
          setTotalRows(data?.total_rows);
        }
      });
  };

  const handleBuChange = (newValue) => {
    setBuSelected(newValue);

    if (newValue?.length !== 0) {
      var idsArr = newValue.map(function (item) {
        return item['id'];
      });
      dispatch(
        MultiBranchSpDoc({
          business_unit_ids: idsArr,
        })
      )
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            const spData = data?.data;
            setMultiSpList(spData);
            let newSps = [];
            let newDocs = [];

            spSelected?.map((item) => {
              const index = spData?.findIndex((sp) => sp?.speciality_id === item?.speciality_id);
              if (index !== -1) {
                newSps.push(item);
                docSelected?.map((docItem) => {
                  const docIndex = item?.doctorInfo?.findIndex((d) => d?.id === docItem?.id);
                  if (docIndex !== -1) newDocs.push(docItem);
                });
              }
            });
            setSpSelected(newSps);
            setDocSelected(newDocs);
          }
        });
    } else {
      setSpSelected([]);
      setDocSelected([]);
      setMultiSpList([]);
      setMultiDocList([]);
    }
  };

  const handleSpChange = (newValue) => {
    setSpSelected(newValue);
    if (newValue?.length !== 0) {
      let result = [];
      var newDocs = [];
      newValue?.map((item) => {
        item?.doctorInfo.map((sItem) => result.push(sItem));
        docSelected?.map((docItem) => {
          const docIndex = item?.doctorInfo?.findIndex((d) => d?.id === docItem?.id);
          if (docIndex !== -1) newDocs.push(docItem);
        });
      });
      setMultiDocList(result);
      setDocSelected(newDocs);
    } else {
      setDocSelected([]);
      setMultiDocList([]);
    }
  };

  const handlePageChange = useCallback((page) => {
    // console.log(body);
    body.start_point = page - 1;
    fetchList();
  }, []);

  const handlePerRowsChange = useCallback((newPerPage, page) => {
    // console.log(body);
    body.start_point = 0;
    body.limit = newPerPage;
    fetchList();
    setRowsPerPage(newPerPage);
  }, []);

  const handleOpen = () => {
    setOpen(true);
    fetchList();
  };

  const filters = (
    <Grid container spacing={2} marginTop>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <Autocomplete
          multiple
          sx={dropDownStyle}
          limitTags={1}
          size="small"
          disableCloseOnSelect
          options={buNotesList}
          value={buSelected}
          onChange={(_, newValue) => handleBuChange(newValue)}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          getOptionLabel={(option) => option?.name || ''}
          renderTags={(tagValue, getTagProps) =>
            tagValue?.slice(0, 2)?.map((option, index) => <Chip {...getTagProps({ index })} label={option?.name} />)
          }
          renderOption={(props, option, { selected }) => (
            <li {...props}>
              <FormControlLabel label={option?.name} control={<Checkbox size="sm" checked={selected} />} />
            </li>
          )}
          renderInput={(params) => (
            <TextField focused {...params} label={t('Select Business Unit')} placeholder="Select multiple.." />
          )}
          onOpen={() => {
            if (buNotesList?.length === 0) {
              dispatch(GetTreatmentNoteBUApi(userData?.id));
            }
          }}
        />
      </Grid>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <Autocomplete
          multiple
          sx={dropDownStyle}
          limitTags={1}
          size="small"
          disableCloseOnSelect
          options={multiSpList}
          value={spSelected}
          onChange={(_, newValue) => handleSpChange(newValue)}
          getOptionLabel={(option) => option?.speciality_name || ''}
          isOptionEqualToValue={(option, value) => option?.speciality_id === value?.speciality_id}
          renderTags={(tagValue, getTagProps) =>
            tagValue
              ?.slice(0, 2)
              ?.map((option, index) => <Chip {...getTagProps({ index })} label={option?.speciality_name} />)
          }
          renderOption={(props, option, { selected }) => (
            <li {...props}>
              <FormControlLabel label={option?.speciality_name} control={<Checkbox size="sm" checked={selected} />} />
            </li>
          )}
          renderInput={(params) => (
            <TextField focused {...params} label={t('Select Speciality')} placeholder="Select multiple.." />
          )}
        />
      </Grid>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <Autocomplete
          multiple
          sx={dropDownStyle}
          limitTags={1}
          size="small"
          disableCloseOnSelect
          options={multiDocList}
          value={docSelected}
          onChange={(_, newValue) => setDocSelected(newValue)}
          getOptionLabel={(option) => option || ''}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          renderTags={(tagValue, getTagProps) =>
            tagValue?.slice(0, 2)?.map((option, index) => <Chip {...getTagProps({ index })} label={option?.name} />)
          }
          renderOption={(props, option, { selected }) => (
            <li {...props}>
              <FormControlLabel label={option?.name} control={<Checkbox size="sm" checked={selected} />} />
            </li>
          )}
          renderInput={(params) => (
            <TextField focused {...params} label={t('Select Practitioner')} placeholder="Select multiple.." />
          )}
        />
      </Grid>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <MuiDatePicker
          name="start_date"
          label={t('start_date')}
          maxDate={watch('end_date')}
          inputFormat="dd-MM-yyyy"
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <MuiDatePicker
          name="end_date"
          label={t('End Date')}
          minDate={watch('start_date')}
          inputFormat="dd-MM-yyyy"
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <MuiSubmitBtn text="filter" marginLeft="0" onClick={() => fetchList()} />
      </Grid>
    </Grid>
  );
  return (
    <>
      <MuiSubmitBtn
        text="Notes History"
        disabled={disabledStatus}
        width="8.3rem"
        height="2.2rem"
        onClick={() => handleOpen()}
      />

      <MuiSideModal open={open} close={() => setOpen(false)} title="Patient Notes History">
        <PatientTNoteHistoryTable
          tableData={patientTemplateNotesList}
          filters={filters}
          loading={loading}
          totalRows={totalRows}
          handlePageChange={handlePageChange}
          handlePerRowsChange={handlePerRowsChange}
          setOpen={setOpen}
          disabledStatus={disabledStatus}
        />
      </MuiSideModal>
    </>
  );
};

export default PatientProgressNoteHistory;
export const dropDownStyle = {
  '& .MuiAutocomplete-tag': {
    height: '1.4rem',
    fontSize: '12px !important',
    maxWidth: '70px !important',
    '& .MuiChip-deleteIcon': {
      fontSize: '15px !important',
    },
  },
};
