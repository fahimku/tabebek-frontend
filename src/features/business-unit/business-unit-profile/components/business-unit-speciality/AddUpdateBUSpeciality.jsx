import React, { useEffect, useRef, useState } from 'react';
import { TextField, Grid, Chip, FormControlLabel, Checkbox, Autocomplete } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import {
  AddBUSpeciality,
  GetClassification,
  GetGlobalSpecialities,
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
const InputField = (params) => <TextField focused {...params} label="Sub Classificaton" placeholder="Choose" />;

const AddUpdateBUSpeciality = ({ fetchData }) => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { id } = useParams();
  const { singleBusinessUnitData, buSpecialityEditObj } = useSelector((state) => state.BusinessUnitProfileSlice);
  const { handleSubmit, control, setValue } = useForm({
    defaultValues: {
      speciality_id: '',
    },
  });

  const [specialityList, setSpecialityList] = useState([]);
  const [subSpecialityList, setSubSpecialityList] = useState([]);
  const [classificationList, setclassificationList] = useState([]);
  const [selectedSubSp, setSelectedSubSp] = useState([]);

  console.log({ buSpecialityEditObj });

  useEffect(() => {
    handleCancel();
    if (id || singleBusinessUnitData?.id) {
      dispatch(GetGlobalSpecialities())
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setSpecialityList(data?.data);
          }
        });
      dispatch(
        GetClassification({
          id: id || singleBusinessUnitData?.id,
          pagination: {
            start_point: 0,
            limit: 10,
          },
        })
      )
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setclassificationList(data?.data);
          }
        });
    }
  }, []);

  const handleBuSpeciality = (data) => {
    const body = {
      id: buSpecialityEditObj?.id,
      obj: {
        business_unit_id: id || singleBusinessUnitData?.id,
        speciality_id: data?.speciality_id?.id,
        sub_speciality_ids: selectedSubSp?.map((i) => i?.id).toString(),
        classification_id: data?.classification?.id,
        assign_service_invoice: data?.assign_service_invoice,
        chief_complaint_required: data?.chief_complaint_required,
        assessment_required: data?.assessment_required,
        dental_tab_activity_required: data?.dental_tab_activity_required,
        triage_tab_required: data?.triage_tab_required,
      },
    };
    console.log(body);
    if (buSpecialityEditObj?.id) {
      dispatch(UpdateBUSpeciality(body)).then(() => {
        fetchData();
        handleCancel();
      });
    } else {
      dispatch(AddBUSpeciality(body?.obj)).then(() => {
        fetchData();
        handleCancel();
      });
    }
  };

  const handleCancel = () => {
    setSelectedSubSp([]);
    setValue('speciality_id', null);
    dispatch(
      handleBUSpeciality({
        check: 'stash',
      })
    );
  };

  const handleSpChange = (newValue) => {
    setSelectedSubSp([]);
    setSubSpecialityList(newValue?.sub_speciality);
  };

  return (
    <>
      <Grid
        container
        spacing={2}
        marginBottom={4}
        marginTop
        component="form"
        noValidate
        onSubmit={handleSubmit(handleBuSpeciality)}
      >
        <Grid item xs={12} md={4}>
          <MuiAutoComplete
            name="speciality_id"
            label={t('Speciality')}
            isRequired={true}
            list={specialityList}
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
            name="classification"
            label={t('Classification')}
            isRequired={true}
            list={classificationList}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionLabel={(option) => option?.classification_information?.name || ''}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiCheckBox
            name="assign_service_invoice"
            label={t('assign_service_to_invoice')}
            control={control}
            rules={{
              required: false,
            }}
          />
          <br />
          <MuiCheckBox
            name="chief_complaint_required"
            label={t('chief_complaint')}
            control={control}
            rules={{
              required: false,
            }}
          />
          <br />
          <MuiCheckBox
            name="assessment_required"
            label={t('assessment_required')}
            control={control}
            rules={{
              required: false,
            }}
          />
          <br />
          <MuiCheckBox
            name="dental_tab_activity_required"
            label={t('dental_tab_activity_required')}
            control={control}
            rules={{
              required: false,
            }}
          />
          <br />
          <MuiCheckBox
            name="triage_tab_required"
            label={t('triage_tab_required')}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} textAlign="right">
          <MuiSubmitBtn
            type="button"
            text={t('Cancel')}
            marginLeft="0px"
            color="btnColor"
            onClick={() => handleCancel()}
          />
          <MuiSubmitBtn variant="contained" text={buSpecialityEditObj?.id ? t('Update') : t('Add')} />
        </Grid>
      </Grid>
    </>
  );
};

export default AddUpdateBUSpeciality;
