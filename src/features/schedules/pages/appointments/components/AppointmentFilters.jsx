import React, { useEffect } from 'react';
import Box from '@mui/material/Box';
import {
  Autocomplete,
  Checkbox,
  Chip,
  FormControl,
  FormControlLabel,
  Grid,
  IconButton,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from '@mui/material';
import MuiIcon from '../../../../../components/ui/MuiIcon';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import { DateGrid, doctorList, spClasStyle } from '../../../styles';
import { useDispatch, useSelector } from 'react-redux';
import { t } from 'i18next';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { handleAppointmentData, handleAptData, handleAptFilters } from '../config/AppointmentSlice';
import { getDateFormate, getToday } from '../../../../../constants/helper';
import { AptInfo, AptSpFromFilter, GetAptPractitioners } from '../config/AppointmentApi';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';

const Tags = (tagValue, getTagProps) =>
  tagValue?.slice(0, 1)?.map((option, index) => {
    return (
      <>
        <Chip {...getTagProps({ index })} label={option.name} />
        {tagValue?.length > 1 ? `+${tagValue?.length - 1}..` : null}
      </>
    );
  });

const CustomOptions = (props, option, { selected }) => {
  return (
    <li {...props}>
      <FormControlLabel label={option.name} control={<Checkbox size="sm" checked={selected} />} />
    </li>
  );
};

const InputField = (params) => <TextField focused {...params} label="Doctors" placeholder="Choose" />;

const AppointmentFilters = ({ getLoading }) => {
  const dispatch = useDispatch();
  const { subspecialitiesWithIdList, businessUnitStaffList, aptFilters, aptSpecialitiesList } = useSelector(
    (state) => state.AppointmentSlice
  );

  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { appointment } = roleHasPermissionList;
  // console.log(roleHasPermissionList)

  // useEffect(() => {
  //   dispatch(
  //     handleAptFilters({
  //       check: 'doc',
  //       newValue: aptFilters?.staff_id,
  //     })
  //   );
  // }, [businessUnitStaffList]);

  const handleCalendarDate = (newValue) => {
    dispatch(
      handleAptFilters({
        check: 'doc',
        newValue: [],
        isChecked: false,
      })
    );
    dispatch(
      handleAppointmentData({
        check: 'reset',
      })
    );
    dispatch(
      handleAptData({
        check: '0',
      })
    );
    getLoading(true);

    dispatch(AptSpFromFilter(getDateFormate(new Date(newValue))))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          dispatch(
            handleAptFilters({
              check: 'calDate',
              newValue: new Date(newValue),
            })
          );
          dispatch(
            GetAptPractitioners({
              sub_speciality_id: aptFilters.sub_speciality_id || '',
              appointment_date: getDateFormate(new Date(newValue)),
            })
          )
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                dispatch(
                  AptInfo({
                    date: getDateFormate(new Date(newValue)),
                    day_count: aptFilters?.day_count,
                    speciality_id: aptFilters.speciality_id || '',
                    sub_speciality_id: aptFilters.sub_speciality_id || '',
                    staff_id: [],
                  })
                )
                  .unwrap()
                  .then(({ data }) => {
                    if (data?.success) {
                      dispatch(
                        handleAptData({
                          check: '1',
                        })
                      );
                      getLoading(false);
                    }
                  });
              }
            });
        }
      });
  };

  const handleNxtPevDate = (type) => {
    dispatch(
      handleAptFilters({
        check: 'doc',
        newValue: [],
        isChecked: false,
      })
    );
    dispatch(
      handleAppointmentData({
        check: 'reset',
      })
    );
    dispatch(
      handleAptData({
        check: '0',
      })
    );
    getLoading(true);
    const existingDate = aptFilters?.date;
    const newDay = new Date(existingDate).setDate(
      type === 'next' ? new Date(existingDate).getDate() + 1 : new Date(existingDate).getDate() - 1
    );

    dispatch(AptSpFromFilter(getDateFormate(new Date(newDay))))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          dispatch(
            handleAptFilters({
              check: 'date',
              newValue: new Date(newDay),
            })
          );
          dispatch(
            GetAptPractitioners({
              sub_speciality_id: aptFilters.sub_speciality_id || '',
              appointment_date: getDateFormate(newDay),
            })
          )
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                dispatch(
                  AptInfo({
                    date: getDateFormate(newDay),
                    day_count: aptFilters?.day_count,
                    speciality_id: aptFilters.speciality_id || '',
                    sub_speciality_id: aptFilters.sub_speciality_id || '',
                    staff_id: [],
                  })
                )
                  .unwrap()
                  .then(({ data }) => {
                    if (data?.success) {
                      dispatch(
                        handleAptData({
                          check: '1',
                        })
                      );
                      getLoading(false);
                    }
                  });
              }
            });
        }
      });
  };

  const handleToday = () => {
    dispatch(
      handleAptFilters({
        check: 'doc',
        newValue: [],
        isChecked: false,
      })
    );
    getLoading(true);

    dispatch(AptSpFromFilter(getDateFormate(getToday())))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          dispatch(
            handleAptFilters({
              check: 'calDate',
              newValue: getToday(),
            })
          );
          dispatch(
            GetAptPractitioners({
              sub_speciality_id: aptFilters.sub_speciality_id || '',
              appointment_date: getDateFormate(getToday()),
            })
          )
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                dispatch(
                  AptInfo({
                    date: getDateFormate(getToday()),
                    day_count: aptFilters?.day_count,
                    speciality_id: aptFilters.speciality_id || '',
                    sub_speciality_id: aptFilters.sub_speciality_id || '',
                    staff_id: [],
                  })
                )
                  .unwrap()
                  .then(({ data }) => {
                    if (data?.success) {
                      dispatch(
                        handleAptData({
                          check: '1',
                        })
                      );
                      getLoading(false);
                    }
                  });
              }
            });
        }
      });
  };

  const handleSpeciality = (newValue) => {
    dispatch(
      handleAptFilters({
        check: 'doc',
        newValue: [],
        isChecked: false,
      })
    );
    getLoading(true);
    dispatch(
      handleAptFilters({
        check: 'sp',
        newValue,
      })
    );
    const findObj = aptSpecialitiesList?.find((i) => i?.id === newValue);
    dispatch(
      GetAptPractitioners({
        sub_speciality_id: findObj?.sub_specialities[0]?.id,
        appointment_date: getDateFormate(aptFilters?.date) || getToday(),
      })
    )
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          dispatch(
            AptInfo({
              date: getDateFormate(aptFilters?.date) || getToday(),
              day_count: aptFilters?.day_count,
              speciality_id: newValue,
              sub_speciality_id: findObj?.sub_specialities[0]?.id,
              staff_id: [],
            })
          )
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                dispatch(
                  handleAptData({
                    check: '1',
                  })
                );
                getLoading(false);
              }
            });
        }
      });
  };

  const handleSubSpeciality = (newValue) => {
    dispatch(
      handleAptFilters({
        check: 'doc',
        newValue: [],
        isChecked: false,
      })
    );
    getLoading(true);
    dispatch(
      handleAptFilters({
        check: 'sub',
        newValue,
      })
    );
    dispatch(
      GetAptPractitioners({
        sub_speciality_id: newValue,
        appointment_date: getDateFormate(aptFilters?.date) || getToday(),
      })
    )
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          dispatch(
            AptInfo({
              date: getDateFormate(aptFilters?.date) || getToday(),
              day_count: aptFilters?.day_count,
              speciality_id: aptFilters?.speciality_id,
              sub_speciality_id: newValue,
              staff_id: aptFilters?.staff_id,
            })
          ).then(({ data }) => {
            if (data?.success) {
              dispatch(
                handleAptData({
                  check: '1',
                })
              );

              getLoading(false);
            }
          });
        }
      });
  };

  const handleDoctor = (e, newValue) => {
    dispatch(
      handleAptFilters({
        check: 'doc',
        newValue,
        isChecked: e.target.checked,
      })
    );
    dispatch(
      handleAptData({
        check: '1',
      })
    );
  };

  return (
    <>
      <Grid
        container
        spacing={1}
        className="apptFilters"
        sx={{
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <DateGrid item xs={12} md={3}>
          <IconButton
            sx={{
              '.MuiSvgIcon-root': {
                fontSize: '1rem',
              },
            }}
            className=""
            onClick={() => handleNxtPevDate('previous')}
          >
            <ArrowBackIosNewIcon color="primary" />
          </IconButton>
          <IconButton
            sx={{
              '.MuiSvgIcon-root': {
                fontSize: '1rem',
              },
            }}
            className=""
            marginLeft={0.1}
            onClick={() => handleNxtPevDate('next')}
          >
            <ArrowForwardIosIcon color="primary" />
          </IconButton>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DatePicker
              inputFormat="DD-MM-YYYY"
              value={aptFilters?.date}
              onChange={(newValue) => handleCalendarDate(newValue)}
              renderInput={({ inputRef, inputProps, InputProps }) => (
                <Box className="dateBox">
                  <input size="small" ref={inputRef} {...inputProps} onKeyDown={(e) => e.preventDefault()} />
                  {InputProps?.endAdornment}
                </Box>
              )}
            />
          </LocalizationProvider>
          <MuiSubmitBtn text="Today" width="4rem" height="2rem" onClick={() => handleToday()}>
            Today
          </MuiSubmitBtn>
        </DateGrid>
        {/* <Grid item xs={12} md={1}></Grid> */}
        <Grid item xs={12} md={3}>
          <FormControl focused fullWidth sx={spClasStyle}>
            <InputLabel>Speciality</InputLabel>
            <Select
              label="speciality"
              size="small"
              value={aptFilters?.speciality_id}
              onChange={(e) => handleSpeciality(e.target.value)}
            >
              {aptSpecialitiesList?.map((item) => (
                <MenuItem value={item?.id}>{item?.speciality_name}</MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} md={3}>
          <FormControl focused fullWidth sx={spClasStyle}>
            <InputLabel>{t('Sub Speciality')}</InputLabel>
            <Select
              label={t('Sub Speciality')}
              size="small"
              value={aptFilters?.sub_speciality_id}
              onChange={(e) => handleSubSpeciality(e.target.value)}
            >
              {subspecialitiesWithIdList?.map((item) => (
                <MenuItem value={item?.id}>{item?.name}</MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} md={3}>
          <Autocomplete
            multiple
            sx={doctorList}
            limitTags={1}
            size="small"
            options={businessUnitStaffList || []}
            disableCloseOnSelect
            value={aptFilters?.staff_id}
            onChange={(e, newValue) => handleDoctor(e, newValue)}
            renderTags={Tags}
            getOptionLabel={(option) => option?.name}
            renderOption={CustomOptions}
            renderInput={InputField}
          />
        </Grid>
      </Grid>
    </>
  );
};

export default AppointmentFilters;

// dispatch(AptSpecialities(getDateFormate(newDay)))
//   .unwrap()
//   .then(({ data: { data } }) => {
//     dispatch(
//       AptInfo({
//         date: getDateFormate(newDay),
//         day_count: aptFilters?.day_count,
//         speciality_id: data[0]?.id || '',
//         sub_speciality_id: data[0]?.sub_specialities[0]?.id || '',
//         staff_id: [],
//       })
//     ).then(() => {
//       dispatch(
//         handleAptData({
//           check: '1',
//         })
//       );

//       getLoading(false);
//     });
//   });

// dispatch(AptSpecialities(getDateFormate(new Date(newValue))))
//   .unwrap()
//   .then(({ data: { data } }) => {
//     dispatch(
//       AptInfo({
//         date: getDateFormate(new Date(newValue)),
//         day_count: aptFilters?.day_count,
//         speciality_id: data[0]?.id || '',
//         sub_speciality_id: data[0]?.sub_specialities[0]?.id || '',
//         staff_id: [],
//       })
//     ).then(() => {
//       dispatch(
//         handleAptData({
//           check: '1',
//         })
//       );

//       getLoading(false);
//     });
//   });

// const scheduleList = ["2 days", "5 days"];

// dispatch(AptSpecialities(getDateFormate(getToday())))
//   .unwrap()
//   .then(({ data: { data } }) => {
//     dispatch(
//       AptInfo({
//         date: getDateFormate(getToday()),
//         day_count: aptFilters?.day_count,
//         speciality_id: data[0]?.id || '',
//         sub_speciality_id: data[0]?.sub_specialities[0]?.id || '',
//         staff_id: [],
//       })
//     ).then(() => {
//       dispatch(
//         handleAptData({
//           check: '1',
//         })
//       );

//       getLoading(false);
//     });
//   });

{
  /* <Grid item xs={12} md={2} xl={1}>
<FormControl focused fullWidth>
  <InputLabel>Schedule</InputLabel>
  <Select
    label="schedule"
    size="small"
    value={day_count}
    onChange={(e) => setDay_count(e.target.value)}
  >
    {scheduleList?.map((item) => (
      <MenuItem value={item}>{item}</MenuItem>
    ))}
  </Select>
</FormControl>
</Grid> */
}

{
  /* <IconButton onClick={() => handleNxtPevDate('previous')}>
<ArrowBackIosNewIcon color="primary" className="menuIconStyle" />
</IconButton>
<IconButton onClick={() => handleNxtPevDate('previous')}>
<ArrowForwardIosIcon color="primary" className="menuIconStyle" />
</IconButton> */
}
