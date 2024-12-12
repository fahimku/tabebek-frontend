import { Add } from '@mui/icons-material';
import { Box, Grid } from '@mui/material';
import { t } from 'i18next';
import React, { useState } from 'react'
import { useSelector } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import GoBack from 'src/components/ui/GoBack';
import PermissionsGate from 'src/routes/permissions/PermissionsGate'
import { boxWrapper, HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import AddUpdateTaxNew from './components/AddUpdateTaxNew';
import Newtaxtable from './components/Newtaxtable';

const AddTaxNew = () => {
    const [show, setShow] = useState(false)
    const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
    const { taxes } = roleHasPermissionList;
    const [addTaxObj, setAddTaxObj] = useState({
        precentage: '',
        description: '',
        exclude_nationality: [],
        account_type: '',
        is_inclusive: false,
    });

    return (
        <PermissionsGate access={taxes?.edit || taxes?.add}>
            <Box sx={boxWrapper}  >
                <Grid container spacing={2}>
                    <Grid item xs={12}>
                        <TitleWrapper>
                            <GoBack to="/account" />
                            <HeadTitle>{t("Tax")}</HeadTitle>
                            <Wrapper>
                                <MuiSubmitBtn
                                    text="New"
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
                        <Newtaxtable />
                    </Grid>
                </Grid>
            </Box>
            {show && <AddUpdateTaxNew open={show} setAddTaxObj={setAddTaxObj} addTaxObj={addTaxObj} close={() => setShow(false)} item={"null"} mode={"add"} />}
        </PermissionsGate>
    )
}

export default AddTaxNew