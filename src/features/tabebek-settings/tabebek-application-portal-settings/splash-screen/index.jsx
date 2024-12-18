import { Box, Grid, Typography } from '@mui/material'
import { t } from 'i18next'
import React, { useEffect, useState, useCallback } from 'react'
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn'
import MuiTextField from 'src/components/form/MuiTextField'
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle'
import { AddUpdateSplash, GetSplash } from '../../tabebek-application-settings/config/TabebekApplicationSettingsApi'
import { useDropzone } from 'react-dropzone';
import { useDispatch } from 'react-redux'
import { useForm } from 'react-hook-form'

const SplashScreenMain = () => {
    const dispatch = useDispatch();
    const [updateData, setUpdateData] = useState(null);
    const [file, setFile] = useState(null);
    const [filePreview, setFilePreview] = useState(null);
    const [fileName, setFileName] = useState('');

    const { handleSubmit, control, setValue } = useForm({
        defaultValues: {
            image: '',
            heading: '',
            content: '',
        },
    });

    // Handle file drop with React Dropzone
    // onDrop callback to handle file selection
    const onDrop = useCallback((acceptedFiles) => {
        const selectedFile = acceptedFiles[0]; // Get the first selected file

        // Check if a file is selected
        if (!selectedFile) return;

        const fileType = selectedFile.type;

        // Process images only
        if (fileType.startsWith('image/')) {
            const img = new Image();
            img.src = URL.createObjectURL(selectedFile);

            img.onload = () => {
                const { width, height } = img;
                const aspectRatio = width / height;

                // Validate that the image has a 1:3 aspect ratio and dimensions of 300x900
                if (aspectRatio === 9 / 16 && width === 1080 && height === 1920) {
                    setFile(selectedFile); // Set the selected file
                    setFileName(selectedFile.name); // Store the file name
                    setFilePreview(img.src); // Generate image preview
                } else {
                    // Alert the user if the image doesn't meet the dimension requirement
                    toast.warn('Please upload an image with a 300x900px (1:3) ratio.');
                }
            };
        } else if (fileType.startsWith('video/')) {
            setFile(selectedFile); // Set the selected file
            setFileName(selectedFile.name); // Store the file name
            setFilePreview(null); // No preview for videos
        } else {
            // No preview for non-image files
            setFilePreview(null);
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
        const obj = {
            image: file === null ? '' : file,
            heading: data?.heading,
            content: data?.content,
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

        dispatch(AddUpdateSplash(obj))
            .unwrap()
            .then(({ data }) => {
                if (data?.success) {
                    setUpdateData(null);
                }
            });
    };
    useEffect(() => {
        dispatch(GetSplash())
            .unwrap()
            .then(({ data }) => {
                if (data?.data) {
                    setUpdateData(data?.data);
                    setValue('heading', data?.data?.heading || '');
                    setValue('content', data?.data?.content || '');
                    setValue('type', data?.data?.type || '');
                    data?.data?.type === 'image' && setFilePreview(data?.data?.image);
                }
            });
    }, []);
    return (
        <>
            <TitleWrapper>
                <HeadTitle>
                    {t("splash_screen")}
                </HeadTitle>
            </TitleWrapper>
            <Grid
                container
                spacing={2}
                marginBottom
                component="form"
                noValidate
                onSubmit={handleSubmit((data) => handleAddUpdate(data))}
                p={1}
            >
                <Grid item xs={12} >
                    <MuiTextField
                        name="heading"
                        label={t('heading')}
                        required={true}
                        control={control}
                        rules={{
                            required: true,
                        }}
                    />
                </Grid>
                <Grid item xs={12}>
                    <MuiTextField
                        name="content"
                        label={t('content')}
                        rows={3}
                        multiline
                        required={true}
                        control={control}
                        rules={{
                            required: true,
                        }}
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
        </>
    )
}

export default SplashScreenMain