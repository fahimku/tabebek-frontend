import { Button, Grid, Typography } from '@mui/material'
import React from 'react'
import { backIconStyle, HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle'
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import i18n from 'src/i18n/i18n';
import { t } from 'i18next';

const AddUpdateHeaderTitle = ({ handleReset, toggleShowPreviewHandler, singleWelcomeFormData, isSMS, title }) => {
    return (
        <Grid item xs={12}>
            <TitleWrapper>
                <HeadTitle>
                    <Typography component="span" sx={backIconStyle} onClick={() => handleReset()}>
                        {i18n.dir() === 'ltr' ? <ArrowBackIcon /> : <ArrowForwardIcon />}
                    </Typography>
                    {singleWelcomeFormData?.id ? `Update ${title} Template` : `New ${title} ${isSMS ? 'SMS' : ''} Template`}
                    <Button variant="contained" size='small' sx={{ ml: "auto" }} onClick={toggleShowPreviewHandler} >{t('preview')}</Button>
                </HeadTitle>
            </TitleWrapper>
        </Grid>
    )
}

export default AddUpdateHeaderTitle