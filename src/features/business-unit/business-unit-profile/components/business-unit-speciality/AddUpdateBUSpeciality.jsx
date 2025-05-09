import React, { useEffect, useRef, useState } from 'react';
import { TextField, Grid, Chip, FormControlLabel, Checkbox, Autocomplete, Typography } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import {
  AddBUSpeciality,
  GetClassification,
  GetGlobalSpecialities,
  GetSingleSpeciality,
  UpdateBUSpeciality,
} from '../../config/BusinessUnitApi';
import { useParams } from 'react-router-dom';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { insuranceStyle } from 'src/services/shared/sharedStyle';
import { handleBUSpeciality } from '../../config/BusinessUnitSlice';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import MuiSwitch from 'src/components/form/MuiSwitch';

const Tags = (tagValue, getTagProps) =>
  tagValue?.slice(0, 1)?.map((option, index) => {
    return (
      <>
        <Chip {...getTagProps({ index })} label={option.name} />
        {tagValue?.length > 1 ? `+${tagValue?.length - 1}..` : null}
      </>
    );
  });

const CustomOptions = (props, option, { selected }) => {
  return (
    <li {...props}>
      <FormControlLabel label={option.name} control={<Checkbox size="sm" checked={selected} />} />
    </li>
  );
};
const InputField = (params) => <TextField focused {...params} label="Sub Speciality" placeholder="Choose" />;

const AddUpdateBUSpeciality = ({ fetchData }) => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { id } = useParams();
  const { singleBusinessUnitData, buSpecialityEditObj } = useSelector((state) => state.BusinessUnitProfileSlice);
  const { handleSubmit, control, setValue, watch } = useForm({
    defaultValues: {
      speciality_id: null,
      classification_id: null,
      assign_service_invoice: false,
      chief_complaint_required: false,
      assessment_required: false,
      dental_tab_activity_required: false,
      triage_tab_required: false,
    },
  });

  const [specialityList, setSpecialityList] = useState([]);
  const [subSpecialityList, setSubSpecialityList] = useState([]);
  const [classificationList, setclassificationList] = useState([]);
  const [selectedSubSp, setSelectedSubSp] = useState([]);

  // console.log({ buSpecialityEditObj });  

  useEffect(() => {
    if (id || singleBusinessUnitData?.id) {
      dispatch(GetGlobalSpecialities())
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setSpecialityList(data?.data);
          }
        });
      dispatch(GetClassification(id || singleBusinessUnitData?.id))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setclassificationList(data?.data);
          }
        });
    }
  }, []);

  useEffect(() => {
    if (buSpecialityEditObj?.id) {
      dispatch(GetSingleSpeciality(buSpecialityEditObj?.id))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            var uObj = data?.data;
            dispatch(GetGlobalSpecialities())
              .unwrap()
              .then(({ data }) => {
                if (data?.success) {
                  const findSp = data?.data?.find((i) => i?.id === uObj?.speciality_id?.id);
                  setSpecialityList(data?.data);
                  setSubSpecialityList(findSp?.sub_speciality);
                  setValue('speciality_id', findSp);
                }
              });
              dispatch(GetClassification(id || singleBusinessUnitData?.id))
              .unwrap()
              .then(({ data }) => {
                if (data?.success) {
                  const findCls = data?.data?.find((i) => i?.id === uObj?.classification_id?.id);
                  setclassificationList(data?.data);
                  setValue('classification_id', findCls);
                }
              });
            setSelectedSubSp(uObj?.sub_speciality_ids);
            // setValue('classification_id', {
            //   classification_id: uObj?.classification_id?.id,
            //   classification_information: uObj?.classification_id,
            // });
            setValue('assign_service_invoice', uObj?.assign_service_invoice);
            setValue('chief_complaint_required', uObj?.chief_complaint_required);
            setValue('assessment_required', uObj?.assessment_required);
            setValue('dental_tab_activity_required', uObj?.dental_tab_activity_required);
            setValue('triage_tab_required', uObj?.triage_tab_required);
          }
        });
    }
  }, [buSpecialityEditObj]);

  const handleSpChange = (newValue) => {
    setSelectedSubSp([]);
    setSubSpecialityList(newValue?.sub_speciality);
  };

  const handleSpSave = (data) => {    
    const body = {
      id: buSpecialityEditObj?.id,
      obj: {
        business_unit_id: id || singleBusinessUnitData?.id,
        speciality_id: data?.speciality_id,
        sub_speciality_ids: selectedSubSp,
        classification_id: data?.classification_id,
        assign_service_invoice: data?.assign_service_invoice,
        chief_complaint_required: data?.chief_complaint_required,
        assessment_required: data?.assessment_required,
        dental_tab_activity_required: data?.dental_tab_activity_required,
        triage_tab_required: data?.triage_tab_required,
        activity_log: ""
      },
    };
    console.log(body);
    if (buSpecialityEditObj?.id) {
      dispatch(UpdateBUSpeciality(body)).then(({ data }) => {
        if (data?.success) {
          fetchData();
          handleCancel();
        }
      });
    } else {
      dispatch(AddBUSpeciality(body?.obj)).then(({ data }) => {
        if (data?.success) {
          fetchData();
          handleCancel();
        }
      });
    }
  };

  const handleCancel = () => {
    setSelectedSubSp([]);
    setValue('speciality_id', null);
    setValue('classification_id', null);
    setSubSpecialityList([]);
    dispatch(
      handleBUSpeciality({
        check: 'stash',
      })
    );
  };

  return (
    <>
      <Grid
        container
        spacing={2}
        marginBottom={2}
        marginTop
        component="form"
        noValidate
        onSubmit={handleSubmit(handleSpSave)}
      >
        <Grid item xs={12} md={4}>
          <MuiAutoComplete
            name="speciality_id"
            label={t('Speciality')}
            isRequired={true}
            list={specialityList || []}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionLabel={(option) => option?.name || ''}
            changehandler={(newValue) => handleSpChange(newValue)}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <Autocomplete
            multiple
            sx={insuranceStyle}
            limitTags={1}
            size="small"
            options={subSpecialityList || []}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            disableCloseOnSelect
            value={selectedSubSp}
            onChange={(e, newValue) => setSelectedSubSp(newValue)}
            renderTags={Tags}
            getOptionLabel={(option) => option?.name}
            renderOption={CustomOptions}
            renderInput={InputField}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiAutoComplete
            name="classification_id"
            label={t('Classification')}
            isRequired={true}
            list={classificationList || []}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionLabel={(option) => option?.classification_information?.name || ''}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} container >
          <Grid item xs={12} md={6} sx={itemStyle}>
            <Typography variant="body" >
              {t('assign_service_to_invoice')}
            </Typography>
            <MuiSwitch
              name="assign_service_invoice"
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6} sx={itemStyle}>
            <Typography variant="body" >
              {t('chief_complaint')}
            </Typography>
            <MuiSwitch
              name="chief_complaint_required"
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          
          <Grid item xs={12} md={6} sx={itemStyle}>
            <Typography variant="body" >
              {t('assessment_required')}
            </Typography>
            <MuiSwitch
              name="assessment_required"
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          
          <Grid item xs={12} md={6} sx={itemStyle}>
            <Typography variant="body" >
              {t('dental_tab_activity_required')}
            </Typography>
            <MuiSwitch
              name="dental_tab_activity_required"
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          
          <Grid item xs={12} md={6} sx={itemStyle}>
            <Typography xs={12} md={6} sx={itemStyle} >
              {t('triage_tab_required')}
            </Typography>
            <MuiSwitch
              name="triage_tab_required"
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
        </Grid>
        <Grid item xs={12} textAlign="right">
          <MuiSubmitBtn type="button" text={t('Cancel')} marginLeft="0px" onClick={() => handleCancel()} />
          <MuiSubmitBtn variant="contained" text={buSpecialityEditObj?.id ? t('Update') : t('Add')} />
        </Grid>
      </Grid>
    </>
  );
};

export default AddUpdateBUSpeciality;

const itemStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
};
