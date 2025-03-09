import { Autocomplete, Checkbox, Chip, FormControlLabel, Grid, IconButton, TextField } from '@mui/material';
import React, { useRef, useState, useEffect, useCallback } from 'react'
import { useForm } from 'react-hook-form';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { GetTreatmentNoteBUApi, MultiBranchSpDoc } from 'src/features/forms/pages/treatment-notes-templates/config/TreatmentNotesTemplatesApi';
import { ViewPatientTemplate } from 'src/features/schedules/add-update-appt/appt-forms/config/ApptFormsApi';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { handlePatientTreatmentAttendanceForm } from '../../config/PatientSlice';
import { Add } from '@mui/icons-material';
import { t } from 'i18next';
import PatientAttendanceTemplateTable from './PatientAttendanceTemplateTable';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import { getDateFormate } from 'src/constants/helper';

const PatientAttendanceFormList = ({ setIsCreate }) => {
    const dispatch = useDispatch();
    const { id } = useParams();
    const fetchData = useRef(false);
    const { control, watch, setValue } = useForm({
        defaultValues: {
            start_date: null,
            end_date: null,
        },
    });
    const { userData } = useSelector((state) => state.AuthSlice);
    const { buNotesList } = useSelector((state) => state.TreatmentNotesTemplatesSlice);

    const { selectedTemplateForm } = useSelector((state) => state.ApptFormsSlice);


    const [multiSpList, setMultiSpList] = useState([]);
    const [multiDocList, setMultiDocList] = useState([]);

    const [buSelected, setBuSelected] = useState([]);
    const [spSelected, setSpSelected] = useState([]);
    const [docSelected, setDocSelected] = useState([]);

    const [loading, setLoading] = useState(false);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [totalRows, setTotalRows] = useState(0);

    const patientAttendRef = useRef(null);

    const body = {
        // start_point: 0,
        // limit: rowsPerPage,
        // business_unit_id: [],
        // speciality_id: [],
        // staff_id: [],
        // start_date: null,
        // end_date: null,
        patient_id: id,
        appointment_id: '',
        template_id: "",
        template_type: "",
        start_date: "",
        end_date: "",
        specialty_id: "",
        start_point: 0,
        practitioner_id: "",
        business_unit_id: "",
        template_type: ["For Attendance"],
        not_in_template_type: [],
        limit: rowsPerPage
    };

    const fetchList = () => {
        setLoading(true);
        let buIds = buSelected.map((a) => a.id);
        let spIds = spSelected.map((a) => a.speciality_id);
        let docIds = docSelected.map((a) => a.id);

        body.business_unit_id = buIds;
        body.specialty_id = spIds;
        body.practitioner_id = docIds;
        body.start_date = watch('start_date') ? getDateFormate(watch('start_date')) : null;
        body.end_date = watch('end_date') ? getDateFormate(watch('end_date')) : null;

        dispatch(ViewPatientTemplate(body))
            .unwrap()
            .then(({ data }) => {
                if (data?.success) {
                    setLoading(false);
                    setTotalRows(data?.total_rows);
                }
            });
    };

    useEffect(() => {
        if (fetchData.current) return;
        fetchData.current = true;
        fetchList();
    }, []);

    const handleBuChange = (newValue) => {
        setBuSelected(newValue);

        if (newValue?.length !== 0) {
            var idsArr = newValue.map(function (item) {
                return item['id'];
            });
            dispatch(
                MultiBranchSpDoc({
                    business_unit_ids: idsArr,
                })
            )
                .unwrap()
                .then(({ data }) => {
                    if (data?.success) {
                        const spData = data?.data;
                        setMultiSpList(spData);
                        let newSps = [];
                        let newDocs = [];

                        spSelected?.map((item) => {
                            const index = spData?.findIndex((sp) => sp?.speciality_id === item?.speciality_id);
                            if (index !== -1) {
                                newSps.push(item);
                                docSelected?.map((docItem) => {
                                    const docIndex = item?.doctorInfo?.findIndex((d) => d?.id === docItem?.id);
                                    if (docIndex !== -1) newDocs.push(docItem);
                                });
                            }
                        });
                        setSpSelected(newSps);
                        setDocSelected(newDocs);
                    }
                });
        } else {
            setSpSelected([]);
            setDocSelected([]);
            setMultiSpList([]);
            setMultiDocList([]);
        }
    };

    const handleSpChange = (newValue) => {
        setSpSelected(newValue);
        if (newValue?.length !== 0) {
            let result = [];
            var newDocs = [];
            newValue?.map((item) => {
                item?.doctorInfo.map((sItem) => result.push(sItem));
                docSelected?.map((docItem) => {
                    const docIndex = item?.doctorInfo?.findIndex((d) => d?.id === docItem?.id);
                    if (docIndex !== -1) newDocs.push(docItem);
                });
            });
            setMultiDocList(result);
            setDocSelected(newDocs);
        } else {
            setDocSelected([]);
            setMultiDocList([]);
        }
    };

    const handlePageChange = useCallback((page) => {
        body.start_point = page - 1;
        fetchList();
    }, []);

    const handlePerRowsChange = useCallback((newPerPage, page) => {
        // console.log(body);
        body.start_point = 0;
        body.limit = newPerPage;
        fetchList();
        setRowsPerPage(newPerPage);
    }, []);

    useEffect(() => {
        if (!patientAttendRef.current) return;

        const handleKeyDown = (event) => {
            if (event.key === 'Enter') {
                event.preventDefault(); // Prevent default form submission behavior
                fetchList();
            }
        };

        const inputElement = patientAttendRef.current;
        inputElement.addEventListener('keydown', handleKeyDown);

        return () => {
            inputElement.removeEventListener('keydown', handleKeyDown);
        };
    }, []);

    const filters = (
        <Grid container spacing={2} marginTop ref={patientAttendRef} >
            <Grid item xs={12} md={6} lg={3}>
                <Autocomplete
                    multiple
                    sx={dropDownStyle}
                    limitTags={1}
                    size="small"
                    disableCloseOnSelect
                    options={buNotesList}
                    value={buSelected}
                    onChange={(_, newValue) => handleBuChange(newValue)}
                    isOptionEqualToValue={(option, value) => option?.id === value?.id}
                    getOptionLabel={(option) => option?.name || ''}
                    renderTags={(tagValue, getTagProps) =>
                        tagValue?.slice(0, 2)?.map((option, index) => <Chip {...getTagProps({ index })} label={option?.name} />)
                    }
                    renderOption={(props, option, { selected }) => (
                        <li {...props}>
                            <FormControlLabel label={option?.name} control={<Checkbox size="sm" checked={selected} />} />
                        </li>
                    )}
                    renderInput={(params) => (
                        <TextField focused {...params} label={t('Select Business Unit')} placeholder="Select multiple.." />
                    )}
                    onOpen={() => {
                        if (buNotesList?.length === 0) {
                            dispatch(GetTreatmentNoteBUApi(userData?.id));
                        }
                    }}
                />
            </Grid>
            <Grid item xs={12} md={6} lg={3}>
                <Autocomplete
                    multiple
                    sx={dropDownStyle}
                    limitTags={1}
                    size="small"
                    disableCloseOnSelect
                    options={multiSpList}
                    value={spSelected}
                    onChange={(_, newValue) => handleSpChange(newValue)}
                    getOptionLabel={(option) => option?.speciality_name || ''}
                    isOptionEqualToValue={(option, value) => option?.speciality_id === value?.speciality_id}
                    renderTags={(tagValue, getTagProps) =>
                        tagValue
                            ?.slice(0, 2)
                            ?.map((option, index) => <Chip {...getTagProps({ index })} label={option?.speciality_name} />)
                    }
                    renderOption={(props, option, { selected }) => (
                        <li {...props}>
                            <FormControlLabel label={option?.speciality_name} control={<Checkbox size="sm" checked={selected} />} />
                        </li>
                    )}
                    renderInput={(params) => (
                        <TextField focused {...params} label={t('Select Speciality')} placeholder="Select multiple.." />
                    )}
                />
            </Grid>
            <Grid item xs={12} md={6} lg={3}>
                <Autocomplete
                    multiple
                    sx={dropDownStyle}
                    limitTags={1}
                    size="small"
                    disableCloseOnSelect
                    options={multiDocList}
                    value={docSelected}
                    onChange={(_, newValue) => setDocSelected(newValue)}
                    getOptionLabel={(option) => option || ''}
                    isOptionEqualToValue={(option, value) => option?.id === value?.id}
                    renderTags={(tagValue, getTagProps) =>
                        tagValue?.slice(0, 2)?.map((option, index) => <Chip {...getTagProps({ index })} label={option?.name} />)
                    }
                    renderOption={(props, option, { selected }) => (
                        <li {...props}>
                            <FormControlLabel label={option?.name} control={<Checkbox size="sm" checked={selected} />} />
                        </li>
                    )}
                    renderInput={(params) => (
                        <TextField focused {...params} label={t('Select Practitioner')} placeholder="Select multiple.." />
                    )}
                />
            </Grid>
            <Grid item xs={12} md={6} lg={3}>
                {/* <MuiDatePicker
                    name="start_date"
                    label={t('start_date')}
                    maxDate={watch('end_date')}
                    inputFormat="dd-MM-yyyy"
                    control={control}
                    rules={{
                        required: false,
                    }}
                /> */}
                <CustomDatePicker
                    name="start_date"
                    label={t("start_date")}
                    selected={watch("start_date") || ""}
                    onChange={newValue => setValue("start_date", newValue)}

                />
            </Grid>
            <Grid item xs={12} md={6} lg={3}>
                {/* <MuiDatePicker
                    name="end_date"
                    label={t('End Date')}
                    minDate={watch('start_date')}
                    inputFormat="dd-MM-yyyy"
                    control={control}
                    rules={{
                        required: false,
                    }}
                /> */}
                <CustomDatePicker
                    name="end_date"
                    label={t("end_date")}
                    selected={watch("end_date") || ""}
                    onChange={newValue => setValue("end_date", newValue)}

                />
            </Grid>
            <Grid item xs={12} md={6} lg={3}>
                <MuiSubmitBtn text="filter" marginLeft="0" onClick={() => fetchList()} />
            </Grid>
        </Grid>
    );

    return (
        <>
            <TitleWrapper>
                <HeadTitle>
                    {t('Attandance Forms')}
                    <IconButton
                        sx={addIconStyle}
                        onClick={() => {
                            dispatch(
                                handlePatientTreatmentAttendanceForm({
                                    type: 'edit',
                                    singleObj: {},
                                    id: null,
                                })
                            );

                            setIsCreate(true);
                        }}
                    >
                        <Add />
                    </IconButton>
                </HeadTitle>
            </TitleWrapper>
            <PatientAttendanceTemplateTable
                // tableData={patientTemplateNotesList}
                tableData={selectedTemplateForm}
                filters={filters}
                loading={loading}
                totalRows={totalRows}
                setIsCreate={setIsCreate}
                body={body}
                handlePageChange={handlePageChange}
                handlePerRowsChange={handlePerRowsChange}
                handleRefresh={() => fetchList()}
            />
        </>
    );

}

export default PatientAttendanceFormList
const dropDownStyle = {
    '& .MuiAutocomplete-tag': {
        height: '1.4rem',
        fontSize: '12px !important',
        maxWidth: '70px !important',
        '& .MuiChip-deleteIcon': {
            fontSize: '15px !important',
        },
    },
};

const addIconStyle = {
    marginLeft: '5px',
    ':hover': {
        backgroundColor: (t) => t.palette.primary.main,
        color: (t) => t.palette.common.white,
    },
};