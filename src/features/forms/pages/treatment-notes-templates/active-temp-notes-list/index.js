import { useCallback, useRef } from 'react';
import { Box, Grid, MenuItem, IconButton, FormControlLabel, Checkbox, TextField, Chip, Autocomplete } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import { debounceFunc } from 'src/constants/helper';
import { GetActiveTemplateNotes } from '../config/TreatmentNotesTemplatesApi';
import ActiveTempNoteTable from './ActiveTempNoteTable';
import { boxWrapper } from 'src/services/shared/sharedStyle';
import MuiSelect from 'src/components/form/MuiSelect';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
import { HeadTitle, TitleWrapper, Wrapper, insuranceStyle } from 'src/services/shared/sharedStyle';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { GetTreatmentNoteBUApi } from 'src/features/forms/pages/treatment-notes-templates/config/TreatmentNotesTemplatesApi';
import { GetBuSpSubSpAndStaff } from 'src/features/reports/config/ReportsApi';
import { handleSpSubSpStaff } from 'src/features/reports/config/ReportsSlice';

const ActiveTempNoteList = () => {
  const dispatch = useDispatch();
  const searchRef = useRef();
  const fetchRef = useRef(false);
  const { control, watch, setValue, reset } = useForm({
    defaultValues: {
      search: '',
      template_type: '',
      business_unit_id: '',
      speciality_id: '',
      user_id: ''
    },
  });
  console.log(watch(),"wacth");
  
  const { activeTemplateNotesList } = useSelector((state) => state.TreatmentNotesTemplatesSlice);
  const { buNotesList } = useSelector((state) => state.TreatmentNotesTemplatesSlice);
  const { userData } = useSelector((state) => state.AuthSlice);
  const { reportSpecialityList, reportSubSpecialityList, reportDoctorList, selectedStaff } = useSelector(
      (state) => state.ReportsSlice
    );
  
  // console.log(activeTemplateNotesList);

  const [loading, setLoading] = useState(false);
  const [totalRows, setTotalRows] = useState(0);

  const body = {
    start_point: 0,
    limit: 10,
    search: '',
    status: 'Active',
    template_type: '',
    business_unit_id: '',
    speciality_id:'',
    user_id: ''
  };

  console.log(watch(),"watch");
  console.log(reportDoctorList,"reportDoctorList");

  

  const fetchList = () => {
    setLoading(true);
    // let docIds = selectedStaff.map((a) => a.id);
    body.search = watch('search');
    body.business_unit_id = watch('business_unit_id')?.id || "";
    body.speciality_id = watch('speciality_id')?.id || "";
    body.template_type = watch('template_type') || "";
    body.user_id = watch('user_id').id || "";
    dispatch(GetActiveTemplateNotes(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setLoading(false);
          setTotalRows(data?.total_rows);
        }
        else {
          setLoading(false);
        }
      });
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    fetchList();
  }, []);

  const handleSearchChange = useCallback(
    debounceFunc((newValue) => {
      searchRef.current = newValue;
      body.search = searchRef.current;
      return fetchList();
    }, 1000),
    []
  );

  const handlePageChange = useCallback((page) => {
    body.start_point = page - 1;
    fetchList();
  }, []);

  const handlePerRowsChange = useCallback((newPerPage, _) => {
    body.start_point = 0;
    body.limit = newPerPage;
    fetchList();
  }, []);

  const handleTemplateTypeChange = useCallback((newValue) => {
    console.log(newValue,"newValue");
    body.template_type = newValue;
    fetchList();
  }, []);

   const handleSp = (newValue) => {
    console.log(newValue,"newValuesp");
    body.speciality_id = newValue?.id;
    fetchList();
  };    

  const clearFilters = () => {
      reset();
      fetchList();
      dispatch(
        handleSpSubSpStaff({
          check: 'clear',
          newData: [],
        })
      );
      dispatch(
        handleSpSubSpStaff({
          check: 'anltcDoc',
          newData: [],
        })
      );
  };

  const filters = (
    <Grid container spacing={2} marginTop marginBottom component="form" noValidate>
      <Grid item xs={12} md={6} lg={3} xl={2}>
          <MuiAutoComplete
            name="business_unit_id"
            label={t('Branch')}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            disableClearable={true}
            list={buNotesList}
            getOptionLabel={(option) => option?.name || ''}
            changehandler={(newValue) => {
              setValue('speciality_id', '');
              setValue('user_id', '');
              body.business_unit_id = newValue?.id;
              fetchList();
              dispatch(GetBuSpSubSpAndStaff(newValue?.id))
                .unwrap()
                .then(({ data: { data } }) => {
                  dispatch(
                    handleSpSubSpStaff({
                      check: 'sp',
                      newData: data[0],
                    })
                  );
                });
            }}
            onOpen={() => {
              if (buNotesList?.length === 0) {
                dispatch(GetTreatmentNoteBUApi(userData?.id));
              }
            }}
            control={control}
            rules={{
              required: false,
            }}
          />
      </Grid>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <MuiAutoComplete
          name="speciality_id"
          label={t('Speciality')}
          disableClearable={true}
          list={reportSpecialityList}
          getOptionLabel={(option) => option?.speciality_name || ''}
          // || reportSpecialityList[0]?.speciality_name
          changehandler={(newValue) => handleSp(newValue)}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <MuiAutoComplete
          name="user_id"
          label={t('Practitioner')}
          disableClearable={true}
          list={reportDoctorList || []}
          getOptionLabel={(option) => option?.name || ''}
          value={selectedStaff}
          control={control}
          disabled={!watch('business_unit_id')?.id}
          changehandler={(newValue) => {
            body.user_id = newValue;
            fetchList();
          }}
          
        />
      </Grid>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <MuiSelect
          name="template_type"
          label={t('Template Type')}
          isRequired={false}
          changeHandler={(newValue) => handleTemplateTypeChange(newValue)}
          // changeHandler={(newValue) => {
          //   // setSectionContent(
          //   //   // newValue === 'For Consent' || newValue === 'For Attendance' ? tempCfState : tempState
          //   //   tempState
          //   // );
          //   setValue('template_type', newValue);
          // }}
          control={control}
        >
          <MenuItem value="">All</MenuItem>
          {templateTypeArr?.map((item) => (
            <MenuItem key={item} value={item}>
              {item}
            </MenuItem>
          ))}
        </MuiSelect>
      </Grid>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <MuiTextField
          innerRef={searchRef}
          name="search"
          label={t('Search')}
          required={false}
          changehandler={(newValue) => handleSearchChange(newValue)}
          control={control}
          rules={{
            required: false,
          }}
        /> 
      </Grid>
    </Grid>
  );

  return (
    <>
      <Box sx={boxWrapper}>
      <TitleWrapper>
        <HeadTitle>
          {/* {t('Appointments')} */}
          {/* <IconButton
            className="addIconStyle"
            onClick={() => handlePatientNewAppt()}
          // onClick={() => {
          //   navigate('/appointment', {
          //     state: {
          //       isApptFromPatient: true,
          //       iqama_id_no: singlePatientView?.iqama_id_no,
          //     },
          //   });
          // }}
          >
            <AddIcon />
          </IconButton> */}
        </HeadTitle>
        <Wrapper>
          {/* <IconButton
            sx={{
              backgroundColor: (t) => (isShow ? t.palette.grey[300] : ''),
              color: (t) => (isShow ? t.palette.secondary.main : ''),
            }}
            onClick={() => setIsShow(!isShow)}
          >
            <FilterAltIcon />
          </IconButton> */}
          <IconButton onClick={() => clearFilters()}>
            <FilterAltOffIcon />
          </IconButton>
        </Wrapper>
      </TitleWrapper>
        {filters}
        <ActiveTempNoteTable
          tableData={activeTemplateNotesList?.data}
          loading={loading}
          totalRows={totalRows}
          handlePerRowsChange={handlePerRowsChange}
          handlePageChange={handlePageChange}
          fetchList={fetchList}
        />
      </Box>
    </>
  );
};

export default ActiveTempNoteList;

const templateTypeArr = [
  'For Intake Forms',
  'For Progress Notes',
  // 'For Template Planes', Before used type
  'For Treatment Plans',
  'For Other Documents',
  'For Summary',
  'For Policy',
  'For Assessment Form',
  'For Attendance',
  'For Consent',
];
