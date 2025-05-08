import { IconButton, Typography } from '@mui/material';
import React from 'react';
import { useParams } from 'react-router-dom';
import CachedIcon from '@mui/icons-material/Cached';
import { useDispatch } from 'react-redux';
import { HtmlTooltip } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import { GetPackageTemplateNote, GetServiceTemplateNote } from '../../config/ServicesApi';

const FormRefreshBtn = ({type}) => {
    const dispatch = useDispatch();
    const { id } = useParams();
    const handleRefresh = () => {
        dispatch(type === "package" ? GetPackageTemplateNote({id}) : GetServiceTemplateNote({id}));
    };

    return (
        <>
            <HtmlTooltip
                title={
                    <Typography color="inherit" variant="caption">
                        {t('refresh')}
                    </Typography>
                }
            >
                <IconButton sx={iconStyle} onClick={() => handleRefresh(true)}>
                    <CachedIcon />
                </IconButton>
            </HtmlTooltip>
        </>
    );
};

export default FormRefreshBtn;

const iconStyle = {
    backgroundColor: (t) => t.palette.grey[300],
    mx: '3px',
};
