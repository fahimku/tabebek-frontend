import { Add } from "@mui/icons-material";
import { Button, Grid } from "@mui/material";
import { t } from "i18next";
import { useCallback, useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { HeadTitle, TitleWrapper, Wrapper } from "src/services/shared/sharedStyle";
import { GetApptConfirmationTemplates } from "../../appointment-gen-settings/config/ApptSettingApi";
import { debounceFunc } from "src/constants/helper";
import MuiTextField from "src/components/form/MuiTextField";
import AddUpdateZATCAIntegrationConfirmation from "./add-update/AddUpdateZATCAIntegrationConfirmation";
import { handleApptFormType } from "../../communications/emails/config/CommunicationsEmailSettingSlice";

const ZATCAIntegerations = () => {
    const dispatch = useDispatch();
    const searchRef = useRef();
    const fetchRef = useRef(false);
    const { control, watch } = useForm({
        defaultValues: {
            search: '',
            type: 'Email',
            template_type: 'Invoice',
        },
    });
    const { ApptConfirmationTemplatesList, isConfirmType } = useSelector(
        (state) => state.CommunicationsEmailSettingSlice
    );
    const [loading, setLoading] = useState(false);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [totalRows, setTotalRows] = useState(0);
    const [isShow, setIsShow] = useState(true);
    const [mode, setMode] = useState(null)
    const body = {
        start_point: 0,
        limit: 10,
        search: watch('search'),
        type: 'Email',
        template_type: 'Invoice',
    };
    const fetchList = () => {
        setLoading(true);
        body.search = watch('search');
        body.template_type = watch('template_type');

        dispatch(GetApptConfirmationTemplates(body))
            .unwrap()
            .then(({ data }) => {
                if (data?.success) {
                    setLoading(false);
                    setTotalRows(data?.total_rows);
                }
            });
    };
    useEffect(() => {
        if (fetchRef.current) return;
        fetchRef.current = true;
        fetchList();
    }, []);
    const handleSearchChange = useCallback(
        debounceFunc((newValue) => {
            searchRef.current = newValue;
            body.search = searchRef.current;
            return fetchList();
        }, 1000),
        []
    );
    const handlePageChange = useCallback((page) => {
        body.start_point = page - 1;
        fetchList();
    }, []);

    const handlePerRowsChange = useCallback((newPerPage, page) => {
        body.start_point = 0;
        body.limit = newPerPage;
        fetchList();
        setRowsPerPage(newPerPage);
    }, []);
    const filters = (
        <Grid container spacing={2} marginTop marginBottom component="form" noValidate>
            <Grid item xs={12} sx={6} md={6} lg={4}>
                <MuiTextField
                    innerRef={searchRef}
                    name="search"
                    label={t('Search')}
                    required={false}
                    changehandler={(newValue) => handleSearchChange(newValue)}
                    control={control}
                    rules={{
                        required: false,
                    }}
                />
            </Grid>
        </Grid>
    );
    return (
        <>
            {mode === 'add' ? (
                <AddUpdateZATCAIntegrationConfirmation mode={mode} setMode={setMode} fetchList={fetchList} />
            ) : (
                <>
                    <TitleWrapper>
                        <HeadTitle></HeadTitle>
                        <Wrapper>
                            <Button
                                onClick={() => {
                                    setMode("add")
                                }}
                                size="small"
                                variant="outlined"
                                sx={{ textTransform: 'capitalize' }}
                                startIcon={<Add />}
                            >
                                {t('New')}
                            </Button>
                        </Wrapper>
                    </TitleWrapper>
                </>
            )}
        </>
    )
}

export default ZATCAIntegerations