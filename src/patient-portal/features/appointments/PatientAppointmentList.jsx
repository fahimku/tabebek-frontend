import React, { useCallback, useEffect, useState } from 'react';
import { Autocomplete, Grid, IconButton, MenuItem, TextField, Button } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { useRef } from 'react';
import moment from 'moment';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import { getDateFormate } from 'src/constants/helper';
import PatientAppointmentTable from './PatientAppointmentTable';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import {
  ExportAppointment,
  GetAllAppointments,
  GetBusinessUnitList,
  GetPatientAptStatus,
  GetPractitionerSpecialty,
} from './config/PatientAptApi';
import { HeadTitle, MoreIcon, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';

import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiSelect from 'src/components/form/MuiSelect';
import MuiTextField from 'src/components/form/MuiTextField';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
import { GetPractitionerList } from './config/PatientAptApi';
import { handleOpenAptModel, handlePatientAptFilters, handleResetPatientAptFilters } from './config/PatientAptSlice';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import AddPatientUpdateApt from './add-update-apt';
import DropDown from 'src/components/ui/DropDown';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';
import PatientFileCheckModal from 'src/features/schedules/pages/appointments/components/utils/blocks/PatientFileCheckModal';

const PatientAppointmentList = () => {
  const dispatch = useDispatch();
  const [aptStatusList, setAptStatusList] = useState([]);

  const fetchData = useRef(false);

  const { control, watch } = useForm({
    defaultValues: {
      start_date: null,
      end_date: null,
      business_unit_id: '',
      appointment_status: '',
      bill_type: '',
      appointment_id: '',
      speciality_id: '',
      sub_speciality_id: '',
    },
  });

  const { openAptModel } = useSelector((state) => state.PatientAptSlice);

  const { businessUnitList, practitionerList, patientAptFilters, appointmentList, practitionerSpList } = useSelector(
    (state) => state.PatientAptSlice
  );
  const { patientData } = useSelector((state) => state.PatientAuthSlice);

  const [loading, setLoading] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);
  const [isShow, setIsShow] = useState(true);
  const [menu, setMenu] = useState(null);

  let body = {
    start_point: 0,
    limit: rowsPerPage,
  };

  const handleFilter = (args) => {
    dispatch(handlePatientAptFilters(args));
  };

  const fetchList = (bsUnit, docData, spData) => {
    setLoading(true);

    const obj = {
      start_date: patientAptFilters?.start_date ? moment(patientAptFilters?.start_date).format('DD-MM-YYYY') : '',
      end_date: patientAptFilters?.end_date ? moment(patientAptFilters?.end_date).format('DD-MM-YYYY') : '',
      appointment_status: patientAptFilters?.appointment_status?.id || '',
      patient_id: patientData?.id || '',
      staff_id: patientAptFilters?.staff_id?.id || docData?.id || '',
      business_unit_id: patientAptFilters?.business_unit_id?.id || bsUnit?.id || '',
      speciality_id: patientAptFilters?.speciality_id?.id || spData?.id || '',
      sub_speciality_id:
        (patientAptFilters?.speciality_id &&
          patientAptFilters?.speciality_id?.sub_specialities &&
          patientAptFilters?.speciality_id?.sub_specialities.length > 0 &&
          patientAptFilters?.speciality_id?.sub_specialities[0]?.id && [
            patientAptFilters?.speciality_id?.sub_specialities[0]?.id,
          ]) ||
        (spData?.sub_specialities[0]?.id && [spData?.sub_specialities[0]?.id]) ||
        '',
      ...body,
    };

    dispatch(GetAllAppointments(obj))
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
    dispatch(GetPatientAptStatus('Create Appointment'))
      .unwrap()
      .then((data) => {
        if (data.status === 200) {
          setAptStatusList(data?.data?.data);
        }
      });

    dispatch(GetBusinessUnitList())
      .unwrap()
      .then(({ data }) => {
        if (data.success) {
          const bsUnit = (data?.data && data?.data.length > 0 && data?.data[0]) || '';
          handleFilter({ check: 'business_unit_id', value: bsUnit });
          dispatch(GetPractitionerList(bsUnit?.id || ''))
            .unwrap()
            .then(({ data }) => {
              if (data.success) {
                const docData = data?.data && data?.data.length > 0 && data?.data[0];
                handleFilter({
                  check: 'staff_id',
                  value: docData || '',
                });
                dispatch(
                  GetPractitionerSpecialty({
                    business_unit_id: bsUnit?.id || '',
                    date: moment().format('DD-MM-YYYY') || '',
                    practitioner_id: (docData && docData?.id) || '',
                  })
                )
                  .unwrap()
                  .then(({ data }) => {
                    if (data.success) {
                      const spData = data?.data && data?.data.length > 0 && data?.data[0];
                      handleFilter({
                        check: 'speciality_id',
                        value: spData || '',
                      });
                      fetchList(bsUnit, docData, spData);
                    }
                  });
              }
            });
        }
      });
  }, []);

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

  const handleDoctorChange = (value) => {
    handleFilter({
      check: 'staff_id',
      value,
    });

    if (!value) {
      handleFilter({
        check: 'speciality_id',
        value: '',
      });
      return;
    }
    dispatch(
      GetPractitionerSpecialty({
        business_unit_id: patientAptFilters?.business_unit_id?.id || '',
        date: moment().format('DD-MM-YYYY') || '',
        practitioner_id: value?.id | '',
      })
    )
      .unwrap()
      .then(({ data }) => {
        if (data.success) {
          handleFilter({ check: 'speciality_id', value: data?.data[0] || '' });
        }
      });
  };

  const filters = (
    <Grid container spacing={2} marginTop>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <Autocomplete
          name="business_unit_id"
          label={t('Branch')}
          size="small"
          id="staff_id"
          disableClearable
          options={businessUnitList || ''}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          getOptionLabel={(option) => option?.name || businessUnitList[0]?.name || ''}
          value={patientAptFilters.business_unit_id || null}
          onChange={(_, newValue) => {
            if (!newValue) {
              return;
            }
            handleBuChange(newValue);
          }}
          renderInput={(params) => (
            <TextField
              {...params}
              id="business_unit_id"
              label={t('Branch')}
              placeholder={t('choose')}
              focused
              variant="outlined"
            />
          )}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <Autocomplete
          size="small"
          id="staff_id"
          options={practitionerList || ''}
          getOptionLabel={(option) => option?.name || ''}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          value={patientAptFilters?.staff_id || ''}
          onChange={(_, data) => handleDoctorChange(data)}
          renderInput={(params) => (
            <TextField
              {...params}
              id="staff_id"
              label={t('practitioner')}
              placeholder={t('choose')}
              focused
              variant="outlined"
            />
          )}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <Autocomplete
          size="small"
          id="speciality_id"
          options={practitionerSpList || ''}
          getOptionLabel={(option) => option?.speciality_name || ''}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          focused
          value={patientAptFilters?.speciality_id || ''}
          disabled={!patientAptFilters?.staff_id}
          onChange={(_, value) => handleFilter({ check: 'speciality_id', value })}
          renderInput={(params) => (
            <TextField
              {...params}
              id="staff_id"
              inputProps={{ shrink: true }}
              label={t('speciality')}
              placeholder={t('choose')}
              focused
              variant="outlined"
            />
          )}
        />
      </Grid>

      <Grid item xs={12} md={6} lg={3} xl={2}>
        <MuiTextField
          name="appointment_id"
          label={t('Appointment Id')}
          placeholder="12345"
          required={false}
          changehandler={(value) => handleFilter({ check: 'appointment_id', value })}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>

      {/* for the time  comment */}
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <MuiSelect
          name="appointment_status"
          label={t('Appointment Status')}
          value={patientAptFilters?.appointment_status || ''}
          changeHandler={(value) => handleFilter({ check: 'appointment_status', value })}
          displayEmpty
        >
          <MenuItem value="">All</MenuItem>
          {aptStatusList.map((item) => (
            <MenuItem value={item}>{item?.name}</MenuItem>
          ))}
        </MuiSelect>
      </Grid>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <MuiSelect
          name="bill_type"
          label="Bill Type"
          changeHandler={(value) => handleFilter({ check: 'bill_type', value })}
          value={patientAptFilters.bill_type || ''}
        >
          <MenuItem value="">All</MenuItem>
          {billTypeList.map((item) => (
            <MenuItem key={item} value={item}>
              {item}
            </MenuItem>
          ))}
        </MuiSelect>
      </Grid>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <CustomDatePicker
          label={t('start_date')}
          selected={patientAptFilters.start_date || ''}
          onChange={(value) => {
            handleFilter({ check: 'start_date', value });
          }}
        />
      </Grid>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <CustomDatePicker
          label={t('end_date')}
          selected={patientAptFilters.end_date || ''}
          onChange={(value) => {
            handleFilter({ check: 'end_date', value });
          }}
        />
      </Grid>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <MuiSubmitBtn text="filter" marginLeft="0" onClick={() => fetchList()} />
      </Grid>
    </Grid>
  );

  const clearFilters = () => {
    dispatch(handleResetPatientAptFilters({ business_unit_id: businessUnitList[0] }));
  };
  const handleBuChange = (data) => {
    handleFilter({ check: 'business_unit_id', value: data });
    dispatch(GetPractitionerList(data?.id))
      .unwrap()
      .then(({ data: { data, success } }) => {
        if (success) {
          handleFilter({ check: 'speciality_id', value: '' });
          handleFilter({ check: 'staff_id', value: '' });
        }
      });
  };

  const downloadExcel = async () => {
    dispatch(
      ExportAppointment({
        start_date: patientAptFilters?.start_date ? moment(patientAptFilters?.start_date).format('DD-MM-YYYY') : '',
        end_date: patientAptFilters?.end_date ? moment(patientAptFilters?.end_date).format('DD-MM-YYYY') : '',
        appointment_status: patientAptFilters?.appointment_status?.id || '',
        patient_id: patientData?.id || '',
        staff_id: patientAptFilters?.staff_id?.id || '',
        business_unit_id: patientAptFilters?.business_unit_id?.id || '',
        speciality_id: patientAptFilters?.speciality_id?.id || '',
        sub_speciality_id:
          (patientAptFilters?.speciality_id &&
            patientAptFilters?.speciality_id?.sub_specialities &&
            patientAptFilters?.speciality_id?.sub_specialities.length > 0 &&
            patientAptFilters?.speciality_id?.sub_specialities[0]?.id && [
              patientAptFilters?.speciality_id?.sub_specialities[0]?.id,
            ]) ||
          '',
      })
    )
      .unwrap()
      .then(async ({ data }) => {
        // Flatten the array

        const flattenedArray =
          data?.data &&
          data?.data?.length > 0 &&
          data?.data?.reduce((result, row) => {
            result.push([
              row?.appointment_date ? getDateFormate(new Date(row?.appointment_date)) : '',
              row?.appointment_id,
              row?.doctor_name || '',
              row?.speciality_information?.speciality_name || '',
              `${row?.start_time} - ${row?.end_time}`,
              row?.appt_status_information?.name || '',
            ]);

            return result;
          }, []);

        await handleDownloadXLSX(
          [
            ['Date', 'Appointment Id', 'Practitioner', 'Speciality', 'Date And Time', 'Appointment Status'],
            ...(flattenedArray || []),
          ],
          'Appointments'
        );
      });
  };

  return (
    <>
      <TitleWrapper>
        <HeadTitle>{t('Appointments')}</HeadTitle>
        <Wrapper>
          <IconButton
            sx={{
              backgroundColor: (t) => (isShow ? t.palette.grey[300] : ''),
              color: (t) => (isShow ? t.palette.secondary.main : ''),
            }}
            onClick={() => setIsShow(!isShow)}
          >
            <FilterAltIcon />
          </IconButton>
          <IconButton onClick={() => clearFilters()}>
            <FilterAltOffIcon />
          </IconButton>

          <Button
            onClick={() => dispatch(handleOpenAptModel(true))}
            size="small"
            variant="outlined"
            sx={{ textTransform: 'capitalize' }}
            startIcon={<AddIcon />}
          >
            {t('new')}
          </Button>
          <IconButton>
            <MoreIcon onClick={(e) => setMenu(e.currentTarget)} />
          </IconButton>
          <DropDown ddlist={[]} ddWidth="8rem" control={menu} setcontrol={setMenu}>
            <MenuItem onClick={() => downloadExcel()}>{t('export')}</MenuItem>
          </DropDown>
        </Wrapper>
      </TitleWrapper>
      <PatientAppointmentTable
        tableData={appointmentList || []}
        watch={watch}
        filters={isShow ? filters : ''}
        loading={loading}
        fetchList={fetchList}
        totalRows={totalRows}
        handlePageChange={handlePageChange}
        handlePerRowsChange={handlePerRowsChange}
      />

      {openAptModel && <AddPatientUpdateApt fetchList={fetchList} />}
    </>
  );
};

export default PatientAppointmentList;
const billTypeList = ['Cash', 'Insurance', 'Credit'];
