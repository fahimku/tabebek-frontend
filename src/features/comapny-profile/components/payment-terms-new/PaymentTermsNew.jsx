import { Add } from "@mui/icons-material"
import { Box, Grid } from "@mui/material"
import { useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import MuiSubmitBtn from "src/components/form/MuiSubmitBtn"
import GoBack from "src/components/ui/GoBack"
import { boxWrapper, HeadTitle, TitleWrapper, Wrapper } from "src/services/shared/sharedStyle"
import AddUpdatePaymentTerms from "./components/AddUpdatePaymentTerms"
import PermissionsGate from "src/routes/permissions/PermissionsGate"
import { useSelector, useDispatch } from "react-redux"
import MuiTextField from "src/components/form/MuiTextField"
import PaymentTermsTable from "./components/PaymentTermsTable"
import { GetPaymentTerms } from "../../config/CompanyProfileApi"
import { useForm } from "react-hook-form"

const PaymentTermsNew = () => {
    const { t } = useTranslation()
    const [show, setShow] = useState(false);
    const [page1, setPage1] = useState(0);
    const [data, setData] = useState([]);
    const [rowsPerPage1, setRowsPerPage1] = useState(10);
    const { paymentTermsList } = useSelector((state) => state.CompanyProfileSlice);
    const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
    const { payment_terms } = roleHasPermissionList;
    const dispatch = useDispatch();
    const { watch } = useForm({
        search: ""
    })
    const body = {
        start_point: page1,
        limit: rowsPerPage1,
        search_payment_term: '',
        search_day_after: '',
    };

    useEffect(() => {
        dispatch(GetPaymentTerms(body));
    }, []);


    const handleFilter = (newValue) => {
        if (newValue === "" || newValue === null) {
            body.search_payment_term = "";
        } else if (Number(newValue)) {
            body.search_day_after = newValue;
        } else {
            body.search_payment_term = newValue;
        }
        dispatch(GetPaymentTerms(body));
    }


    return (
        <PermissionsGate access={payment_terms?.edit || payment_terms?.add}>
            <Box sx={boxWrapper}>
                <Grid container spacing={2} >
                    <Grid item xs={12}>
                        <TitleWrapper>
                            <GoBack to="/settings" />
                            <HeadTitle>{t("payment_terms")}</HeadTitle>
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
                    <Grid item xs={12} md={10} >
                        <MuiTextField placeholder={"search in table..."} name="search" changehandler={(newValue) => handleFilter(newValue)} />
                    </Grid>
                    <Grid item xs={12}>
                        <PaymentTermsTable tableData={paymentTermsList?.data} body={body} />
                    </Grid>
                </Grid>
            </Box>
            {show && <AddUpdatePaymentTerms open={show} close={() => setShow(false)} mode="Add" item={null} body={body} />}
        </PermissionsGate>
    )
}

export default PaymentTermsNew