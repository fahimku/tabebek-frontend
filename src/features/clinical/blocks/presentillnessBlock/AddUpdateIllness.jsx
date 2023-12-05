import { Box, Grid, TableCell, TableRow, Typography } from "@mui/material";
import { t } from "i18next";
import React, { useState } from "react";
import MuiTextField from "../../../../components/form/MuiTextField";
import { PatientHistoryBox } from "../../styles";
import MuiSubmitBtn from "../../../../components/form/MuiSubmitBtn";
import MuiTable from "../../../../components/ui/MuiTable";
import MuiPagination from "../../../../components/form/MuiPagination";
import NoData from "../../../../components/ui/NoData";

const AddUpdateIllness = () => {
    const [add, setAdd] = useState([1, 2, 3, 4]);

    return (
        <PatientHistoryBox>
            <Box className="head">{t("Body Site")}</Box>
            <Box className="body">
                <Grid container spacing={2}>
                    <Grid item xs={12} md={3}>
                        <MuiTextField
                            name="search"
                            label={t("location")}
                            required={false}
                        />
                    </Grid>
                    <Grid item xs={12} md={3}>
                        <MuiTextField
                            name="search"
                            label={t("duration")}
                            required={false}
                        />
                    </Grid>
                    <Grid item xs={12} md={3}>
                        <MuiTextField
                            name="search"
                            label={t("quality")}
                            required={false}
                        />
                    </Grid>
                    <Grid item xs={12} md={3}>
                        <MuiTextField
                            name="search"
                            label={t("date of onset")}
                            required={false}
                        />
                    </Grid>
                    <Grid item xs={12} md={3}>
                        <MuiTextField
                            name="search"
                            label={t("context")}
                            required={false}
                        />
                    </Grid>
                    <Grid item xs={12} md={3}>
                        <MuiTextField
                            name="search"
                            label={t("sign / symptoms")}
                            required={false}
                        />
                    </Grid>
                    <Grid item xs={12} md={3}>
                        <MuiTextField
                            name="search"
                            label={t("severity")}
                            required={false}
                        />
                    </Grid>
                    <Grid item xs={12} md={3}>
                        <MuiTextField
                            name="search"
                            label={t("modifying factors")}
                            required={false}
                        />
                    </Grid>
                    <Grid item xs={12} md={3}>
                        <MuiTextField
                            name="search"
                            label={t("notes")}
                            required={false}
                        />
                    </Grid>
                    <Grid item xs={12} md={3}>
                        <MuiSubmitBtn text={t("add")} />
                    </Grid>
                    <Grid item xs={12}>

                    </Grid>
                </Grid>
            </Box>
        </PatientHistoryBox>
    );
};

export default AddUpdateIllness;
