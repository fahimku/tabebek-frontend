import React, { useEffect, useRef, useState } from 'react';
import { TextField, Grid, Chip, FormControlLabel, Checkbox, Autocomplete } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { AddClassifications, UpdateClassification } from '../../config/BusinessUnitApi';
import { useParams } from 'react-router-dom';
import { t } from 'i18next';
import { BUServiceClassification } from 'src/features/Inventory/pages/services/config/ServicesApi';
import { useForm } from 'react-hook-form';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { insuranceStyle } from 'src/services/shared/sharedStyle';
import { handleBUClassification } from '../../config/BusinessUnitSlice';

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

const AddUpdateBUClassificaiton = ({ fetchData }) => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { id } = useParams();
  const { singleBusinessUnitData, classificationEditObj } = useSelector((state) => state.BusinessUnitProfileSlice);
  const { handleSubmit, control, setValue } = useForm({
    defaultValues: {
      classification_id: '',
    },
  });

  const [classificaitonList, setClassificaitonList] = useState([]);
  const [subclassificaitonList, setSubClassificaitonList] = useState([]);
  const [selectedSubClassfics, setSelectedSubClassfics] = useState([]);

  useEffect(() => {
    // handleCancel();
    dispatch(BUServiceClassification())
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setClassificaitonList(data?.data);
          if (classificationEditObj?.id) {
            const findObj = data?.data?.find((i) => i?.id === classificationEditObj?.classification_id);
            setSubClassificaitonList(findObj?.sub_classification);
            setSelectedSubClassfics(classificationEditObj?.sub_classification);
            setValue('classification_id', classificationEditObj?.classification_information);
          } else {
            setSelectedSubClassfics([]);
            setValue('classification_id', null);
          }
        }
      });
  }, [classificationEditObj]);

  const handleClassification = (data) => {    
    const body = {
      id: classificationEditObj?.id,
      obj: {
        classification_id: data?.classification_id?.id,
        classification_name: data?.classification_id?.name,
        sub_classification_id: selectedSubClassfics?.map((i) => i?.id)?.toString(),
        business_unit_id: id || singleBusinessUnitData?.id,
        activity_log: classificationEditObj?.id && ""
      },
    };
    if (classificationEditObj?.id) {
      dispatch(UpdateClassification(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            fetchData();
            handleCancel();
          }
        });
    } else {
      dispatch(AddClassifications(body?.obj))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            fetchData();
            handleCancel();
          }
        });
    }
  };

  const handleCancel = () => {
    setSelectedSubClassfics([]);
    setValue('classification_id', '');
    dispatch(
      handleBUClassification({
        check: 'stash',
      })
    );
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
        onSubmit={handleSubmit(handleClassification)}
      >
        <Grid item xs={12} md={4}>
          <MuiAutoComplete
            name="classification_id"
            label={t('Classification')}
            isRequired={true}
            list={classificaitonList}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionLabel={(option) => option?.name || ''}
            changehandler={(data) => {
              setSelectedSubClassfics([]);
              setSubClassificaitonList(data?.sub_classification);
            }}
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
            options={subclassificaitonList || []}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            disableCloseOnSelect
            value={selectedSubClassfics}
            onChange={(e, newValue) => setSelectedSubClassfics(newValue)}
            renderTags={Tags}
            getOptionLabel={(option) => option?.name}
            renderOption={CustomOptions}
            renderInput={InputField}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiSubmitBtn type="button" text={t('Cancel')} marginLeft="0px" onClick={() => handleCancel()} />
          <MuiSubmitBtn variant="contained" text={classificationEditObj?.id ? t('Update') : t('Add')} />
        </Grid>
      </Grid>
    </>
  );
};

export default AddUpdateBUClassificaiton;
