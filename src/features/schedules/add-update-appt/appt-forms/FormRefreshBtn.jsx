import { IconButton, Typography } from '@mui/material';
import React from 'react';
import CachedIcon from '@mui/icons-material/Cached';
import { useDispatch } from 'react-redux';
import { HtmlTooltip } from 'src/services/shared/sharedStyle';
import { useSelector } from 'react-redux';
import { CalendarApptsDayView, CalendarApptsListView } from '../../appt-calendar/config/ApptCalendarApi';
import moment from 'moment';
import { t } from 'i18next';
import { ViewPatientTemplate } from './config/ApptFormsApi';

const FormRefreshBtn = () => {
    const dispatch = useDispatch();
    const { singleApptData } = useSelector((state) => state.AddUpdateApptSlice);
    const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
    const buID = logedinBusinessunitList?.length > 0 ? logedinBusinessunitList[0]?.id : '';
    
    const handleRefresh = () => {
        const body = {
            business_unit_id: buID,
            patient_id: '',
            practitioner_id: '',
            specialty_id: '',
            appointment_id: singleApptData?.id || '',
            template_id: '',
            template_type: '',
            start_date: '',
            end_date: '',
            start_point: 0,
            limit: 100000,
            // business_unit_id: buID,
            // speciality_id: '',
            // staff_id: singleApptData?.staff_id?.id || '',
            // search: '',
            // appointment_id: singleApptData?.id || '',
            // patient_id: singleApptData?.patient_id || '',
            // status: '',
            // start_date: '',
            // end_date: '',
            // start_point: 0,
            // limit: 100000,
        };
        dispatch(ViewPatientTemplate(body));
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
