import styled from '@emotion/styled';
import { Grid, Typography } from '@mui/material';
import { t } from 'i18next';
import React from 'react';
import { useRef } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import MuiTextField from 'src/components/form/MuiTextField';
import { QuillEditor } from 'src/components/form/editor';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useState } from 'react';
import { CreateConsentForm, SingleConsentForm, UpdateConsentForm } from '../../config/ConsentFormsApi';
import { useEffect } from 'react';

const LabelStyle = styled(Typography)(({ theme }) => ({
  color: '#000',
  marginBottom: '10px',
}));

const AddUpdateConsentForm = ({ setMove }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const reactQuillRef = useRef();
  const dataFetchRef = useRef(false);
  const { singleConsentData } = useSelector((state) => state.ConsentFormsSlice);
  const { handleSubmit, control, watch, setValue, reset } = useForm({
    defaultValues: {
      form_name: '',
      description: '',
      english_content: '',
      arabic_content: '',
    },
  });
  console.log(singleConsentData);

  const [error, setError] = useState(false);

  useEffect(() => {
    if (dataFetchRef.current) return;
    dataFetchRef.current = true;
    if (singleConsentData?.id || id) {
      dispatch(SingleConsentForm(id))
        .unwrap()
        .then(({ data: { data } }) => {
          setValue('form_name', data?.content?.name);
          setValue('description', data?.content?.description);
          setValue('english_content', data?.content?.english_content);
          setValue('arabic_content', data?.content?.arabic_content);
        });
    }
  }, []);

  const handleSubmitForm = (data) => {
    const body = {
      id,
      obj: {
        content: {
          name: data?.form_name,
          description: data?.description,
          english_content: data?.english_content,
          arabic_content: data?.arabic_content,
        },
        // cash_services: servicesIds,
        insurance_services: [],
      },
    };
    if (watch('english_content') !== '' && watch('arabic_content') !== '') {
      setError(false);
      if (singleConsentData?.id || id) {
        dispatch(UpdateConsentForm(body))
          .unwrap()
          .then(({ data }) => {
            if (data.success) {
              reset();
              setMove(1);
            }
          });
      } else {
        dispatch(CreateConsentForm(body?.obj))
          .unwrap()
          .then(({ data }) => {
            if (data.success) {
              reset();
              setMove(1);
            }
          });
      }
    } else {
      setError(true);
    }
  };

  return (
    <>
      <Grid
        container
        component="form"
        noValidate
        marginTop
        spacing={2}
        marginBottom="2rem"
        onSubmit={handleSubmit((data) => handleSubmitForm(data))}
      >
        <Grid item xs={12} md={8}>
          <MuiTextField
            name="form_name"
            label={t('Title')}
            isRequired={true}
            control={control}
            rules={{
              required: 'Please add title',
            }}
          />
        </Grid>
        <Grid item xs={12} md={8}>
          <MuiTextField
            name="description"
            label={t('Description')}
            rows={3}
            multiline={true}
            isRequired={true}
            control={control}
            rules={{
              required: 'Please add description',
            }}
          />
        </Grid>
        <Grid item xs={12} md={8}>
          <LabelStyle>English Content</LabelStyle>
          <QuillEditor
            id="english-content"
            reactQuillRef={reactQuillRef}
            //   dirClass=""
            value={watch('english_content')}
            onChange={(val) => setValue('english_content', val)}
            error={error}
          />
        </Grid>
        <Grid item xs={12} md={8}>
          <LabelStyle>Arabic Content</LabelStyle>
          <QuillEditor
            id="arabic-content"
            reactQuillRef={reactQuillRef}
            //   dirClass="ql-active"
            value={watch('arabic_content')}
            onChange={(val) => setValue('arabic_content', val)}
            error={error}
            style={{
              qlEditor: {
                textAlign: 'right',
                direction: 'rtl',
              },
            }}
          />
        </Grid>
        <Grid item xs={12} md={8} textAlign="right">
          <MuiSubmitBtn type="submit" text={id ? 'Update' : 'Create'} variant="contained" />
        </Grid>
      </Grid>
    </>
  );
};

export default AddUpdateConsentForm;

// const consentFormObj = () => {
//   return {
//     id: 0,
//     title: '',
//     chooseType: '',
//   };
// };

// const consentFormJson = [
//   {
//     id: 0,
//     title: '',
//     chooseType: '',
//   },
// ];
