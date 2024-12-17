import { Add } from '@mui/icons-material';
import { Box, Grid } from '@mui/material';
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import GoBack from 'src/components/ui/GoBack';
import PermissionsGate from 'src/routes/permissions/PermissionsGate';
import { boxWrapper, HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import AddUpdateReminderNew from './components/AddUpdateReminderNew';
import { useDispatch } from 'react-redux';
import { GetReminderProfile } from '../../config/CompanyProfileApi';
import ReminderNewTable from './components/ReminderNewTable';

const ReminderProfileNew = () => {
    const { t } = useTranslation()
    const dispatch = useDispatch()
    const [page1, setPage1] = useState(0);
    const [rowsPerPage1, setRowsPerPage1] = useState(10);
    const body = {
        start_point: page1,
        limit: rowsPerPage1,
    };
    const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
    const { reminder_profile } = roleHasPermissionList;
    const [show, setShow] = useState(false);
    const { reminderProfileList } =
        useSelector((state) => state.CompanyProfileSlice);
    useEffect(() => {
        dispatch(GetReminderProfile(body));
    }, []);
    return (
        <>
            <PermissionsGate access={reminder_profile?.edit || reminder_profile?.add} >
                <Box sx={boxWrapper}>
                    <Grid
                        container
                        spacing={2}
                    >
                        <Grid item xs={12}>
                            <TitleWrapper>
                                <GoBack to="/settings" />
                                <HeadTitle>{t("delivery_method")}</HeadTitle>
                                <Wrapper>
                                    <MuiSubmitBtn
                                        text={t("new")}
                                        type="button"
                                        width="5rem"
                                        height="2rem"
                                        textSize="16px"
                                        startIcon={<Add />}
                                        onClick={() => { setShow(true) }}
                                    />
                                </Wrapper>
                            </TitleWrapper>
                        </Grid>
                        <Grid item xs={12}>
                            <ReminderNewTable tableData={reminderProfileList?.data} body={body} />
                        </Grid>
                    </Grid>
                </Box>

                {show && <AddUpdateReminderNew open={show} close={() => setShow(false)} item={null} mode="add" body={body} />}
            </PermissionsGate >

        </>
    )
}

export default ReminderProfileNew