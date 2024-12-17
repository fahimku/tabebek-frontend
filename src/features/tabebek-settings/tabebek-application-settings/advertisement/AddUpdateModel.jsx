import React, { useCallback, useEffect, useState } from 'react';

import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiDialog from 'src/components/form/MuiDialog';
import { t } from 'i18next';
import { AddAdvertisement, UpdateAdvertisement } from '../config/TabebekApplicationSettingsApi';
import { useDropzone } from 'react-dropzone';
import { Box, Grid, Typography } from '@mui/material';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import CustomSwitch from 'src/components/form/CustomSwitch';
import moment from 'moment';
import { toast } from 'react-toastify';
import { urlPattern } from 'src/utils/urlValidation';

const AddUpdateModel = ({ open, setOpen, setUpdateData, updateData, fetchList }) => {
  const dispatch = useDispatch();
  const [file, setFile] = useState(null);
  const [filePreview, setFilePreview] = useState(null);
  const [fileName, setFileName] = useState('');

  const { handleSubmit, setError, control, setValue, reset, watch } = useForm({
    defaultValues: {
      title: '',
      status: true,
      start_date: '',
      end_date: '',
      link: '',
      image: '',
      type: '',
    },
  });

  useEffect(() => {
    if (updateData) {
      setValue('image', updateData.image || '');
      setValue('title', updateData.title || '');
      setValue('start_date', updateData.start_date || '');
      setValue('end_date', updateData.end_date || '');
      setValue('status', updateData.status || '');
      setValue('link', updateData.link || '');
      setValue('type', updateData?.type || '');
      updateData?.type === 'image' && setFilePreview(updateData?.image);
    }
  }, [updateData]);

  const onDrop = useCallback((acceptedFiles) => {
    const selectedFile = acceptedFiles[0];

    if (!selectedFile) return;

    const fileType = selectedFile.type;

    // Only process images
    if (fileType.startsWith('image/')) {
      const img = new Image();
      img.src = URL.createObjectURL(selectedFile);

      img.onload = () => {
        const { width, height } = img;
        const aspectRatio = width / height;

        if (aspectRatio === 3 && width === 600 && height === 200) {
          setFile(selectedFile);
          setFileName(selectedFile.name);
          setFilePreview(img.src); // For image preview
          setValue('type', selectedFile.type);
        } else {
          toast.warn('Please upload an image with a 600x200px (3:1) ratio.');
        }
      };
    } else if (fileType.startsWith('video/')) {
      setFile(selectedFile); // Set the selected file
      setFileName(selectedFile.name); // Store the file name
      setFilePreview(null); // No preview for videos
      setValue('type', selectedFile.type);
    } else {
      setFilePreview(null); // No preview for non-image files
    }
  }, []);

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.png', '.jpg', '.gif', '.bmp', '.svg', '.webp'],
      'video/*': ['.mp4', '.mov', '.avi'],
    },
  });

  const handleAddUpdate = (data) => {
    if (!data?.start_date || !data?.end_date) {
      return toast.warn('Please select the date');
    }
    if (!data?.type) {
      return toast.warn('Please upload file');
    }

    const obj = {
      image: file === null ? '' : file,
      title: data?.title,
      link: data?.link,
      status: data?.status || false,
      start_date: data?.start_date ? moment(data?.start_date).format('DD-MM-YYYY') : '',
      end_date: data?.end_date ? moment(data?.end_date).format('DD-MM-YYYY') : '',
      type: data?.type,
    };
    if (file) {
      const fileType = file.type;

      if (fileType.startsWith('image/')) {
        obj.type = 'image';
      } else if (fileType.startsWith('video/')) {
        obj.type = 'video';
      } else {
        obj.type = '';
      }
    } else {
      obj.type = updateData.type;
    }

    dispatch(updateData ? UpdateAdvertisement({ id: updateData?.id, ...obj }) : AddAdvertisement(obj))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setUpdateData(null);
          setOpen(null);
          reset();
          fetchList();
        }
      });
  };

  return (
    <MuiDialog
      open={open}
      close={() => {
        setOpen(false);
        setUpdateData(null);
      }}
      title={`${updateData ? 'Update' : 'Add'} Advertisement `}
      size="sm"
    >
      <Grid
        container
        spacing={2}
        marginBottom
        component={'form'}
        noValidate
        onSubmit={handleSubmit((data) => handleAddUpdate(data))}
        p={1}
      >
        <Grid item xs={12}>
          <MuiTextField
            name="title"
            label={t('Title')}
            required={true}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <MuiTextField
            name="link"
            label={t('link')}
            required={true}
            control={control}
            rules={{
              required: true,
              pattern: {
                value: urlPattern,
              },
            }}
          />
        </Grid>
        <Grid item xs={6}>
          <CustomDatePicker
            label={t('start_date')}
            maxDate={watch('end_date')}
            minDate={moment().subtract(1, 'days')}
            selected={watch('start_date')}
            onChange={(date) => setValue('start_date', date)}
          />
        </Grid>
        <Grid item xs={6}>
          <CustomDatePicker
            label={t('end_date')}
            minDate={watch('start_date') || moment()}
            selected={watch('end_date')}
            onChange={(date) => setValue('end_date', date)}
          />
        </Grid>
        <Grid item xs={12}>
          <CustomSwitch
            labelJSX={<Box mb={0.25}>{t('status')}</Box>}
            value={watch('status')}
            onChange={() => setValue('status', !watch('status'))}
          />
        </Grid>
        <Grid item xs={12}>
          <Box
            {...getRootProps()}
            style={{
              borderRadius: '0.3125rem',
              border: '0.125rem dashed #ccc',
              height: '15.625rem',
              padding: '0.5rem',
              textAlign: 'center',
              display: 'flex',
            }}
          >
            <input {...getInputProps()} />
            {updateData?.type === 'video' && !file ? (
              <></>
            ) : (
              <>
                {!file && !filePreview && (
                  <Box sx={{ m: 'auto' }}>
                    <Typography>{t('Drag and drop an image or video here, or click to select one')}</Typography>
                  </Box>
                )}
              </>
            )}

            {filePreview ? (
              <Box style={{ height: '100%', width: '100%' }}>
                <img src={filePreview} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </Box>
            ) : file ? (
              <Box style={{ margin: 'auto', textAlign: 'center' }}>
                <Typography>
                  {t('Selected video:')} {fileName}
                </Typography>
              </Box>
            ) : updateData?.type === 'video' && !file ? (
              <Box style={{ margin: 'auto', textAlign: 'center' }}>
                <Typography>
                  {t('Existing video:')}{' '}
                  {updateData?.image.split('/')[updateData?.image.split('/').length - 1] || fileName}
                </Typography>
              </Box>
            ) : null}
          </Box>
        </Grid>

        <Grid item xs={12} textAlign="right">
          <MuiSubmitBtn variant="contained" type="submit" width="5.5rem" height="2.2rem" text={t('save')} />
        </Grid>
      </Grid>
    </MuiDialog>
  );
};

export default AddUpdateModel;
