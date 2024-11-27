import React, { useCallback, useEffect, useState } from 'react';
import { CircularProgress, Grid, Skeleton, Typography } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { SinglePatientApt, TemplateNoteSearch } from 'src/features/clinical/config/ClinicalApi';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { HeadTitle, TitleWrapper, backIconStyle } from 'src/services/shared/sharedStyle';
import {
  CreatePatientTreatmentNote,
  GetPatientSingleTreatmentNote,
  UpdatePatientTreatmentNote,
} from 'src/features/patients/config/PatientApi';
import { toast } from 'react-toastify';
import { debounceFunc } from 'src/constants/helper';
import { handlePatientTreatmentForm } from 'src/features/patients/config/PatientSlice';
import AddPatientTreatmentNote from './AddPatientTreatmentNote';
import { useForm } from 'react-hook-form';
import MuiTextField from 'src/components/form/MuiTextField';
import { useRef } from 'react';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import i18n from 'src/i18n/i18n';

const PatientTreatmentForm = ({ setIsCreate }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const dataFetchRef = useRef(false);
  const aptSearchRef = useRef();
  const tempSearchRef = useRef();
  const { handleSubmit, control, reset } = useForm({
    defaultValues: {
      search_template: '',
      select_apt: '',
    },
  });
  const { singlePatientAptList, templateNoteSearchList } = useSelector((state) => state.ClinicalSlice);
  const { patientSingleTreatmentNote, singleNoteId } = useSelector((state) => state.PatientSlice);
  // console.log(patientSingleTreatmentNote);

  const [loading, setLoading] = useState(false);
  const [aptLoading, setAptLoading] = useState(false);
  // const [tempLoading, setTempLoading] = useState(false);
  const [search, setTempSearch] = useState('');
  const [searchObj, setTempSearchObj] = useState(null);
  const [aptsearch, setAptSearch] = useState('');
  const [aptsearchObj, setAptSearchObj] = useState(null);
  const [patientContent, setPatientContent] = useState([]);

  useEffect(() => {
    if (dataFetchRef.current) return;
    dataFetchRef.current = true;

    if (singleNoteId) {
      setPatientContent(patientSingleTreatmentNote?.content?.sections);
    } else {
      dispatch(
        SinglePatientApt({
          patient_id: id,
          text: '',
        })
      );
    }
  }, [singleNoteId]);

  const handleTempObj = (newValue) => {
    setTempSearchObj(newValue);
    setLoading(true);
    if (newValue?.id) {
      reset();
      dispatch(GetPatientSingleTreatmentNote(newValue?.id))
        .unwrap()
        .then(({ data: { data } }) => {
          setPatientContent(data?.content);
          setLoading(false);
        });
    }
  };

  // Apt search call debounce callback
  const handleAptSearch = React.useCallback(
    debounceFunc(() => {
      if (aptSearchRef.current) {
        setAptLoading(true);
        return dispatch(
          SinglePatientApt({
            patient_id: id,
            text: aptSearchRef.current,
          })
        )
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              setAptLoading(false);
            }
          });
      }
    }, 1000),
    []
  );

  const handleAptObj = (newValue) => {
    setAptSearchObj(newValue);
    dispatch(handlePatientTreatmentForm({ type: 'empty', singleObj: {} }));
    setTempSearch('');
    setTempSearchObj(null);
    if (newValue?.id) {
      dispatch(
        TemplateNoteSearch({
          search: '',
          business_unit_id: newValue?.business_unit_id,
          speciality_id: newValue?.speciality_id,
          staff_id: newValue?.staff_id,
        })
      );
    }
  };

  const handleSubmitForm = () => {
    const buttonType = document.activeElement.innerHTML?.split('<')[0];
    console.log(buttonType, 'Asdf');
    const new12 = {
      id: singleNoteId,
      obj: {
        appointment_id: patientSingleTreatmentNote?.appointment_id || aptsearchObj?.id || '',
        version_code: patientSingleTreatmentNote?.version_code || '',
        version_date: patientSingleTreatmentNote?.updated_at || '',
        patient_id: id,
        status: buttonType === 'draft' ? buttonType : 'Finalize',
        template_id: patientSingleTreatmentNote?.template_informaion?.id || searchObj?.id || '',
        content: {
          sections: patientContent,
        },
      },
    };

    if (singleNoteId) {
      dispatch(UpdatePatientTreatmentNote(new12))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            handleRefresh();
          }
        });
    } else {
      if (patientSingleTreatmentNote?.id) {
        if (aptsearchObj?.id) {
          dispatch(CreatePatientTreatmentNote(new12.obj))
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                handleRefresh();
              }
            });
        } else {
          toast.warn('appointment should not be empty.');
        }
      } else {
        toast.warn('template and appointment should not be empty.');
      }
    }
  };

  const handleRefresh = () => {
    dispatch(handlePatientTreatmentForm({ type: 'empty', singleObj: {} }));
    setTempSearch('');
    setTempSearchObj(null);
    setAptSearch('');
    setAptSearchObj(null);
    setIsCreate(false);
    setPatientContent([]);
  };

  const renderSection = useCallback(
    (card, index) => {
      return (
        <AddPatientTreatmentNote
          key={card?.id}
          index={index}
          sectionCard={card}
          sectionContent={patientContent}
          setSectionContent={setPatientContent}
          control={control}
        />
      );
    },
    [patientContent]
  );

  const skeleton = [1, 2, 3, 4, 5, 6]?.map((item) => (
    <Grid item xs={12} key={item}>
      <Skeleton variant="text" sx={{ fontSize: '2.5rem' }} />
    </Grid>
  ));

  return (
    <>
      <Grid
        container
        sx={treatmentFormStyle}
        spacing={2}
        component="form"
        noValidate
        onSubmit={handleSubmit((data) => handleSubmitForm(data))}
      >
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>
              <Typography
                component="span"
                sx={backIconStyle}
                onClick={() => {
                  setIsCreate(false);
                }}
              >
                {i18n.dir() === 'ltr' ? <ArrowBackIcon /> : <ArrowForwardIcon />}
              </Typography>
              {singleNoteId ? t('Update Treatment Note') : t('Create Treatment Note')}
            </HeadTitle>
          </TitleWrapper>
        </Grid>
        <Grid item xs={12} md={4}>
          {singleNoteId ? (
            <MuiTextField
              label=""
              inputValue={
                patientSingleTreatmentNote?.appointment_id
                  ? `Apt No.${patientSingleTreatmentNote?.appointment_id}, ${patientSingleTreatmentNote?.appointment_date}, ${patientSingleTreatmentNote?.start_time}, (${patientSingleTreatmentNote?.speciality_information?.speciality_name})`
                  : ''
              }
              disabled={true}
            />
          ) : (
            <>
              <MuiAutoComplete
                innerRef={aptSearchRef}
                name="select_apt"
                label={t('Select Appointment')}
                placeholder="search..."
                loading={aptLoading}
                list={singlePatientAptList}
                isOptionEqualToValue={(option, value) => option.id === value.id}
                getOptionLabel={(option) =>
                  option?.appointment_id
                    ? `Apt No.${option?.appointment_id}, ${option?.appointment_date}, ${option?.start_time}, (${option?.speciality})`
                    : ''
                }
                inputValue={aptsearch}
                onInputChange={(newValue) => {
                  aptSearchRef.current = newValue;
                  setAptSearch(newValue);
                }}
                handleKeyDown={(e) => handleAptSearch(e)}
                value={aptsearchObj}
                changehandler={(newValue) => handleAptObj(newValue)}
                endIcon={aptLoading && <CircularProgress color="inherit" size={20} />}
              />
            </>
          )}
        </Grid>
        <Grid item xs={12} md={4}>
          {singleNoteId ? (
            <MuiTextField label="" inputValue={patientSingleTreatmentNote?.template_informaion?.name} disabled={true} />
          ) : (
            <MuiAutoComplete
              innerRef={tempSearchRef}
              name="search_template"
              label="Select Template"
              placeholder="search..."
              // loading={tempLoading}
              disabled={!aptsearchObj?.id}
              disableClearable={true}
              list={templateNoteSearchList}
              isOptionEqualToValue={(option, value) => option?.id === value?.id}
              getOptionLabel={(option) => option?.name || option?.id || ''}
              inputValue={search}
              onInputChange={(newValue) => {
                tempSearchRef.current = newValue;
                setTempSearch(newValue);
              }}
              // handleKeyDown={(e) => handleTemplateSearch(e)}
              value={searchObj}
              changehandler={(newValue) => handleTempObj(newValue)}
              // endIcon={tempLoading && <CircularProgress color="inherit" size={20} />}
            />
          )}
        </Grid>

        <Grid item xs={12} md={8} paddingRight={1}>
          {loading ? skeleton : patientContent?.map((card, i) => renderSection(card, i))}
        </Grid>

        {patientContent?.length !== 0 && (
          <Grid
            item
            xs={12}
            md={8}
            sx={{
              display: 'flex',
              justifyContent: 'end',
            }}
          >
            <MuiSubmitBtn variant="contained" type="submit" text="save" />
            <MuiSubmitBtn variant="contained" text="draft" type="submit" />
          </Grid>
        )}
      </Grid>
    </>
  );
};

export default PatientTreatmentForm;

const treatmentFormStyle = {
  marginBottom: '1rem',
  '& .sectionTitle': {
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
  // '.backIconStyle': {
  //   display: 'flex',
  //   alignItems: 'center',
  //   color: (t) => t.palette.primary.main,
  //   '& :hover': {
  //     backgroundColor: (t) => t.palette.primary.main,
  //     color: (t) => t.palette.common.white,
  //   },
  //   '& .MuiSvgIcon-root': {
  //     fontSize: '20px',
  //     borderRadius: '2px',
  //     height: '20px',
  //     width: '20px',
  //     marginRight: '5px',
  //   },
  // },
};
