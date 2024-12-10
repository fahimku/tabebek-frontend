import { Autocomplete, Button, Checkbox, FormControl, FormControlLabel, Grid, InputLabel, MenuItem, Select, TextField } from '@mui/material'
import { t } from 'i18next'
import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import MuiDialog from 'src/components/form/MuiDialog'
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn'
import { AddTaxApplied, GetTaxApplied, UpdateTaxApplied } from 'src/features/comapny-profile/config/CompanyProfileApi'
import { customInput } from 'src/features/comapny-profile/profile.style'
import { country_list } from 'src/services/shared/SharedObjects';
const AddUpdateTaxNew = ({ open, close, item, mode, addTaxObj, setAddTaxObj }) => {
    const [page, setPage] = useState(0);
    const dispatch = useDispatch();
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [taxMode, setTaxMode] = useState(null);

    const body = {
        start_point: page,
        limit: rowsPerPage,
    };
    useEffect(() => {
        if (mode === "Edit") {
            setAddTaxObj({
                precentage: item?.precentage,
                description: item?.description,
                exclude_nationality: item?.exclude_nationality_object,
                account_type: item?.account_type,
                is_inclusive: item?.is_inclusive,
            });
            setTaxMode(item?.id);
        }
    }, [])

    const handleChange = (e) => {
        const { name, value } = e.target;
        /^\s/.test(value)
            ? (value = '')
            : name === 'precentage'
                ? value <= 100
                    ? setAddTaxObj({ ...addTaxObj, [name]: value })
                    : toast.warning('please enter with in 100 percent tax number')
                : setAddTaxObj({ ...addTaxObj, [name]: value });
    };

    const handleTax = () => {
        if (addTaxObj.precentage !== '' && addTaxObj.description !== '' && addTaxObj.account_type !== '') {
            if (taxMode !== null) {
                dispatch(
                    UpdateTaxApplied({
                        taxMode,
                        addTaxObj,
                    })
                ).then(() => {
                    dispatch(GetTaxApplied(body));
                    setAddTaxObj({
                        precentage: '',
                        description: '',
                        exclude_nationality: [],
                        account_type: '',
                        is_inclusive: false,
                    });
                    setTaxMode(null);
                });
            } else {
                dispatch(AddTaxApplied(addTaxObj)).then(() => {
                    setAddTaxObj({
                        precentage: '',
                        description: '',
                        exclude_nationality: [],
                        account_type: '',
                        is_inclusive: false,
                    });
                    dispatch(GetTaxApplied(body));
                    setTaxMode(null);
                });
            }
        } else {
            toast.warning('please fill all fields');
        }
        close();
    };

    return (
        <MuiDialog
            open={open}
            close={close}
            size="md"
            title={mode === "Edit" ? t("Update Tax") : t("Add Tax")}
        >
            <Grid
                container
                spacing={2}
                marginTop
            >
                <Grid item xs={12} md={6}>
                    <TextField
                        fullWidth
                        focused
                        sx={customInput}
                        label={t('Tax Description')}
                        variant="outlined"
                        size="small"
                        name="description"
                        value={addTaxObj.description}
                        onChange={handleChange}
                    />
                </Grid>
                <Grid item xs={12} md={6}>
                    <TextField
                        fullWidth
                        focused
                        inputProps={{ inputMode: 'numeric', pattern: '[0-9]*' }}
                        sx={customInput}
                        label={t('Tax Percentage')}
                        variant="outlined"
                        size="small"
                        name="precentage"
                        value={addTaxObj.precentage}
                        onChange={handleChange}
                    />
                </Grid>
                <Grid item xs={12} md={6}>
                    <FormControl sx={customInput} focused fullWidth>
                        <InputLabel id="account">{t('account')}</InputLabel>
                        <Select
                            labelId="account"
                            label={t('Account')}
                            size="small"
                            name="account_type"
                            defaultValue={addTaxObj.account_type | ''}
                            value={addTaxObj.account_type}
                            onChange={handleChange}
                        >
                            <MenuItem value={20}>Twenty</MenuItem>
                        </Select>
                    </FormControl>
                </Grid>
                <Grid item xs={12} md={6}>
                    <Autocomplete
                        multiple
                        name="exclude_nationality"
                        label={t('Exclude Nationality')}
                        size="small"
                        filterSelectedOptions
                        getOptionLabel={(option) => option?.label || ''}
                        sx={customInput}
                        options={country_list}
                        defaultValue={addTaxObj?.exclude_nationality || []}
                        value={addTaxObj.exclude_nationality || []}
                        onChange={(e, value) => {
                            setAddTaxObj({
                                ...addTaxObj,
                                exclude_nationality: value,
                            });
                        }}
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                focused
                                label={t('exclude_nationality')}
                                inputProps={{
                                    ...params.inputProps,
                                    autoComplete: 'new-password',
                                }}
                            />
                        )}
                    />
                </Grid>
                <Grid item xs={12} md={2}>
                    <FormControlLabel
                        label={t('is_inclusive')}
                        control={
                            <Checkbox
                                size="sm"
                                checked={addTaxObj.is_inclusive || false}
                                onChange={(e) =>
                                    setAddTaxObj({
                                        ...addTaxObj,
                                        is_inclusive: e.target.checked,
                                    })
                                }
                            />
                        }
                    />
                </Grid>
                <Grid item xs={12} display="flex" justifyContent="flex-end">
                    <MuiSubmitBtn onClick={close} type="button" width="5.5rem" height="2.2rem" text="Cancel" />
                    <Button
                        variant="contained"
                        onClick={handleTax}
                        sx={{ ml: 2 }}
                    >
                        {taxMode ? t('update') : t('save')}
                    </Button>
                </Grid>
            </Grid>
        </MuiDialog>
    )
}

export default AddUpdateTaxNew