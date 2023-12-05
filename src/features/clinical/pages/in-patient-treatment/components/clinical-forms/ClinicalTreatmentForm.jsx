import React, { useCallback, useEffect, useRef, useState } from 'react';
import { CircularProgress, Grid, IconButton, Skeleton } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import {
  GetSingleTreatmentNote,
  GetTreatmentNotes,
  SingleAptClinicView,
  TemplateNoteSearch,
} from 'src/features/clinical/config/ClinicalApi';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { debounceFunc } from 'src/constants/helper';
import { handleTreatmentNote } from 'src/features/clinical/config/ClinicalSlice';
import { t } from 'i18next';
import RefreshIcon from '@mui/icons-material/Refresh';
import { useLocation } from 'react-router-dom';
import AddPatientTreatmentNote from 'src/features/patients/utils/patient-treatmentnotes/add-update-patient-treatment-note/AddPatientTreatmentNote';
import TreatmentCard from './TreatmentCard';
import PatientProgressNoteHistory from './patient-progress-notes-history/PatientProgressNoteHistory';

const ClinicalTreatmentForm = ({
  control,
  reset,
  selectedTemplate,
  setSelectedTemplate,
  tempObj,
  setTempObj,
  setIsDraft,
}) => {
  const dispatch = useDispatch();
  const dataFetchedRef = useRef(false);
  const tempSearchRef = useRef();
  const { pathname } = useLocation();
  const aptId = pathname?.split('/')[3];
  const { SingleAptClinicObj, treatmentNotesList, singleTreatmentNoteObj, templateNoteSearchList, singleNoteId } =
    useSelector((state) => state.ClinicalSlice);
    console.log(treatmentNotesList)

  const [loading, setLoading] = useState(false);
  const [tempLoading, setTempLoading] = useState(false);
  const [tempSearch, setTempSearch] = useState('');
  // const [tempObj, setTempObj] = useState(null);

  useEffect(() => {
    if (dataFetchedRef.current) return;
    dataFetchedRef.current = true;
    dispatch(GetTreatmentNotes(aptId));
    if (SingleAptClinicObj?.id) {
      dispatch(
        TemplateNoteSearch({
          search: '',
          business_unit_id: SingleAptClinicObj?.business_unit_id,
          speciality_id: SingleAptClinicObj?.speciality_id,
          staff_id: SingleAptClinicObj?.staff_id,
        })
      );
    } else {
      dispatch(SingleAptClinicView(aptId))
        .unwrap()
        .then(({ data: { data } }) => {
          dispatch(
            TemplateNoteSearch({
              search: '',
              business_unit_id: data?.business_unit_id,
              speciality_id: data?.speciality_id,
              staff_id: data?.staff_id,
            })
          );
        });
    }
  }, []);

  //  call debounce callback for search
  const handleTemplateSearch = React.useCallback(
    debounceFunc(() => {
      if (tempSearchRef.current) {
        setTempLoading(true);
        return dispatch(
          TemplateNoteSearch({
            search: tempSearchRef.current,
            business_unit_id: SingleAptClinicObj?.business_unit_id,
            speciality_id: SingleAptClinicObj?.speciality_id,
            staff_id: SingleAptClinicObj?.staff_id,
          })
        )
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              setTempLoading(false);
            }
          });
      }
    }, 1000),
    [SingleAptClinicObj]
  );

  const handleTempObj = (newValue) => {
    setTempObj(newValue);
    setLoading(true);
    if (newValue?.id) {
      reset();
      dispatch(GetSingleTreatmentNote(newValue?.id))
        .unwrap()
        .then(({ data: { data } }) => {
          setSelectedTemplate(data?.content);
          setLoading(false);
        });
    }
  };

  const handleRefresh = () => {
    dispatch(handleTreatmentNote({ type: 'empty', singleObj: {} }));
    setTempSearch('');
    setTempObj(null);
    setSelectedTemplate(null);
    dispatch(GetTreatmentNotes(aptId));
    dispatch(
      TemplateNoteSearch({
        search: '',
        business_unit_id: SingleAptClinicObj?.business_unit_id,
        speciality_id: SingleAptClinicObj?.speciality_id,
        staff_id: SingleAptClinicObj?.staff_id,
      })
    );
  };

  const skeletonView = [1, 2, 3, 4]?.map((item) => (
    <Grid item xs={12} key={item}>
      <Skeleton variant="text" sx={{ fontSize: '2.5rem' }} />
    </Grid>
  ));

  const renderSection = useCallback(
    (card, index) => {
      return (
        <AddPatientTreatmentNote
          key={card?.id}
          index={index}
          sectionCard={card}
          sectionContent={selectedTemplate}
          setSectionContent={setSelectedTemplate}
          control={control}
        />
      );
    },
    [selectedTemplate]
  );

  return (
    <>
      <Grid container spacing={2} marginTop>
        <Grid item xs={12} md={7} xl={8}>
          <Grid container sx={treatmentFormStyle} marginTop={0} spacing={1}>
            <Grid item xs={12}>
              <TitleWrapper>
                <HeadTitle>
                  {t(singleNoteId ? 'update note' : 'add new note')}
                  <IconButton onClick={() => handleRefresh()}>
                    <RefreshIcon />
                  </IconButton>
                </HeadTitle>
                <Wrapper>
                  <PatientProgressNoteHistory />
                </Wrapper>
              </TitleWrapper>
            </Grid>
            <Grid item xs={12} marginBottom={2}>
              {singleNoteId ? (
                <MuiTextField label="" inputValue={singleTreatmentNoteObj?.template_informaion?.name} disabled={true} />
              ) : (
                <MuiAutoComplete
                  innerRef={tempSearchRef}
                  name="search_template"
                  label="Select Template"
                  placeholder="search..."
                  loading={tempLoading}
                  disableClearable={true}
                  list={templateNoteSearchList}
                  isOptionEqualToValue={(option, value) => option?.id === value?.id}
                  getOptionLabel={(option) => option?.name || option?.id || ''}
                  inputValue={tempSearch}
                  onInputChange={(newValue) => {
                    tempSearchRef.current = newValue;
                    setTempSearch(newValue);
                  }}
                  handleKeyDown={(e) => handleTemplateSearch(e)}
                  value={tempObj}
                  changehandler={(newValue) => handleTempObj(newValue)}
                  endIcon={tempLoading && <CircularProgress color="inherit" size={20} />}
                />
              )}
            </Grid>
            <Grid
              item
              xs={12}
              paddingRight={1}
              sx={{
                height: '75vh',
                overflow: 'scroll',
                marginBottom: '1rem',
              }}
            >
              {loading ? skeletonView : selectedTemplate?.map((item, i) => renderSection(item, i))}
            </Grid>
          </Grid>
        </Grid>
        <Grid
          item
          xs={12}
          md={5}
          xl={4}
          sx={{
            height: '75vh',
            overflow: 'scroll',
            marginBottom: '1rem',
          }}
        >
          {treatmentNotesList?.map((item, index) => {
            return (
              <TreatmentCard
                singleNote={item}
                key={`${item?.id}_${index}`}
                setSelectedTemplate={setSelectedTemplate}
                setLoading={setLoading}
              />
            );
          })}
        </Grid>
      </Grid>
    </>
  );
};

export default ClinicalTreatmentForm;

const treatmentFormStyle = {
  '& .sectionTitle': {
    textAlign: 'center',
    backgroundColor: '#5fd0ef',
    padding: '6px',
    borderRadius: '5px',
    color: '#fff',
    fontWeight: 'bold',
  },
  '& .checkboxsMain': {
    display: 'flex',
    flexWrap: 'wrap',
  },
  '& .HLine': {
    width: '100%',
    margin: '1rem 0',
  },
};

{
  /* <MuiSubmitBtn
        type="button"
        width="10.5rem"
        variant="contained"
        height="2rem"
        text={t('Add Template Note')}
        onClick={() => {
          setOpen(true);
        }}
      /> */
}

{
  /* <Grid item xs={12} md={6} xl={4}>
            <MuiAutoComplete
              name="select_apt"
              label={t('select appointment')}
              disableClearable={true}
              list={singlePatientAptList}
              getOptionLabel={(option) => option?.practitioner_name || ''}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid> */
}
