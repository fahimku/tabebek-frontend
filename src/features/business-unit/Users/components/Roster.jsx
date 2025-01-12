import React, { useState, useEffect, useRef } from 'react';
import {
  Button,
  Grid,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  Paper,
  TableBody,
  TextField,
  Typography,
  Box,
  Autocomplete,
  IconButton,
} from '@mui/material';
import { customTable, iconStyle } from '../../../comapny-profile/profile.style';
import { useDispatch, useSelector } from 'react-redux';
import {
  AddAssistance,
  GetAssistance,
  GetUserBusinessUnit,
  GetRosterClinicTiming,
  GetUserRoom,
  GetRosters,
  DeleteRoster,
  SingleViewRoster,
  UpdateRoster,
} from '../config/UsersApi';
import MuiMultiSelect from '../../../../components/form/MuiMultiselect';
import { useParams } from 'react-router-dom';
import NoData from '../../../../components/ui/NoData';
import BorderColorIcon from '@mui/icons-material/BorderColor';
import DeleteIcon from '@mui/icons-material/Delete';
import FlipCameraAndroidIcon from '@mui/icons-material/FlipCameraAndroid';
import {
  HandleClinicalRosterArr,
  HandleClinicalRoster,
  initSingleClinicRoster,
  removeRosterAllBreak,
  storeRosterOld,
  handleRosterActivityLogs,
} from '../config/UsersSlice';
import { toast } from 'react-toastify';
import moment from 'moment';
import MuiCheckBox from '../../../../components/form/MuiCheckBox';
import MuiModal from '../../../../components/ui/MuiModal';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import MuiTable from '../../../../components/ui/MuiTable';
import MuiDatePicker from '../../../../components/form/MuiDatePicker';
import { getDateFormate, getToday } from '../../../../constants/helper';
import MuiSubmitBtn from '../../../../components/form/MuiSubmitBtn';
import SpecialCaseDialog from './SpecialCaseDialog';
import RosterRow from './RosterRow';
import AddIcon from '@mui/icons-material/Add';
import ActiveTableAction from './RosterActionTable';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import i18n from 'src/i18n/i18n';
import { backIconStyle } from 'src/services/shared/sharedStyle';
import ActivityLogs from './ActivityLogs';
import DataTable from 'react-data-table-component';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import { MoreVert, Settings } from '@mui/icons-material';

const Roster = () => {
  const { id } = useParams();
  const dataFetchedRef = useRef(false);
  const { control } = useForm();
  const dispatch = useDispatch();
  const {
    singleUserData,
    userBusinessUnitList,
    RosterClinicTimingList,
    singleClinicRoster,
    assistanceList,
    roster_activity_log,
    rosterList,
    userRoomList,
    singleRoster,
    rosterOld,
  } = useSelector((state) => state.UsersSlice);
  const { userData } = useSelector((state) => state.AuthSlice);

  const [rosterMode, setRosterMode] = useState(null);
  const [addBtn, setAddBtn] = useState(true);

  const [start_date, setStart_date] = useState(getToday());
  const [end_date, setEnd_date] = useState(getToday());
  const [business_unit_id, setBusiness_unit_id] = useState({});
  const [clinic_timing_id, setClinic_timing_id] = useState({});
  const [appointmentBreak, setAppointmentBreak] = useState(false);

  const [isConfirmSpecialTimings, setIsConfirmSpecialTimings] = useState(false);
  const [openSpecialTimingsDialog, setOpenSpecialTimingsDialog] = useState(false);

  const [bannedDates, setBannedDates] = useState([]);
  const [bannedTimes, setBannedTimes] = useState([]);

  // console.log(clinic_timing_id)
  const rosterTitles = [t('name'), t('description'), t('start_date'), t('end_date'), t('action')];

  useEffect(() => {
    if (dataFetchedRef.current) return;
    dataFetchedRef.current = true;
    if (singleUserData?.id || id) {
      dispatch(GetUserBusinessUnit(singleUserData?.id || id));
      dispatch(GetRosters(singleUserData?.id || id));
      // dispatch(GetUserRoom(singleUserData?.id || id));
      // dispatch(GetUserClinicalRole(body));
    }
    dispatch(
      handleRosterActivityLogs({
        check: '',
      })
    );
  }, []);

  const handleStartEndDate = ({ value, name }, item) => {
    dispatch(
      HandleClinicalRosterArr({
        value: value,
        name: name,
        selectedItem: item,
      })
    );
    dispatch(
      removeRosterAllBreak({
        day: item.day,
      })
    );

    if (singleRoster?.id) {
      let prevValue = '';
      rosterOld &&
        rosterOld?.roster.length > 0 &&
        rosterOld?.roster?.map((val) => {
          if (val.day === item?.day) {
            prevValue = val && val[name];
          }
        });
      dispatch(
        handleRosterActivityLogs({
          check: 'addUpdate',
          id: `Change ${name === 'start_time' ? 'Start Time' : 'End Time'} For Day ${item?.day}`,
          newLog: value,
          updatedBy: userData?.name,
          prevValue,
        })
      );
    }

    // if (`${value}:00` <= clinic_timing_id?.end_time && `${value}:00` >= clinic_timing_id?.start_time) {
    //   dispatch(
    //     HandleClinicalRosterArr({
    //       value: value,
    //       name: name,
    //       selectedItem: item,
    //     })
    //   );
    // } else {
    //   toast.warning('Please add vaild time');
    // }
  };

  const handleAssistance = (selectedItem, type) => {
    const body = {
      shiftType: type,
      assistanceObj: {
        start_date: clinic_timing_id?.start_date,
        end_date: clinic_timing_id?.end_date,
        day: selectedItem?.day,
        start_time: selectedItem?.start_time,
        end_time: selectedItem?.end_time,
        user_id: singleUserData?.id || id,
        business_unit_id: business_unit_id?.id,
        break_start_time: selectedItem?.break_start_time,
        break_end_time: selectedItem?.break_start_time,
      },
    };
    dispatch(GetAssistance(body));
  };

  const handleUpdateRosterView = (selectedId) => {
    dispatch(SingleViewRoster(selectedId))
      .unwrap()
      .then(({ data: { data } }) => {
        dispatch(GetRosterClinicTiming(data?.business_unit_infromation?.id)); // added now
        setBusiness_unit_id(data?.business_unit_infromation);
        setClinic_timing_id(data?.clinic_timing_information);
        setStart_date(data?.clinic_timing_information.start_date);
        setEnd_date(data?.clinic_timing_information.end_date);
        dispatch(HandleClinicalRoster(data));
        dispatch(storeRosterOld(data));
      });
    setRosterMode(selectedId);
  };

  const handleReset = () => {
    setBusiness_unit_id({});
    setClinic_timing_id({});
    setStart_date('');
    setEnd_date('');
    dispatch(GetRosters(singleUserData?.id || id));
    dispatch(HandleClinicalRoster(initSingleClinicRoster));
    setRosterMode(null);
    dispatch(
      handleRosterActivityLogs({
        check: '',
      })
    );
  };


  const handleRoster = () => {
    const rosters = singleClinicRoster.roster.map((item) => {
      return {
        id: item.id,
        available_status: item.available_status,
        start_time: item.start_time,
        end_time: item.end_time,
        allow_appt_in_break: item.allow_appt_in_break,
        // break_end_time: item.break_end_time,
        // break_start_time: item.break_start_time,
        day: item.day,
        break_time: item.break_time,
      };
    });

    const convertedStartDate = moment(start_date).format('DD-MM-YYYY');
    const convertedEndDate = moment(end_date).format('DD-MM-YYYY');

    const body = {
      id: rosterMode,
      rosterObj: {
        user_id: singleUserData?.id || id,
        business_unit_id: business_unit_id.id,
        clinic_timing_id: clinic_timing_id.id,
        start_date: convertedStartDate,
        end_date: convertedEndDate,
        allow_appt_in_break: appointmentBreak || false,
        roster: rosters,
        custom_roster: singleClinicRoster.custom_roster,
      },
    };

    if (rosterMode !== null) {
      body.rosterObj.comment = '';
      body.rosterObj.activity_log = roster_activity_log;

      return dispatch(UpdateRoster(body)).then(() => {
        handleReset();
        setAddBtn(true);
      });
    }
    return dispatch(AddAssistance(body)).then(() => {
      handleReset();
      setAddBtn(true);
    });
  };

  const handleCreateRoster = ([clinic_timing_id] = data, rosters = null) => {
    dispatch(
      HandleClinicalRoster({
        user_id: singleUserData?.id || id,
        business_unit_id: business_unit_id?.id,
        clinic_timing_id: clinic_timing_id?.id,
        start_date: start_date,
        end_date: end_date,
        allow_appt_in_break: singleUserData?.allow_appt_in_break,
        roster:
          rosters !== null
            ? rosters
            : [
                {
                  id: '',
                  day: 'Sunday',
                  available_status: true,
                  start_time: clinic_timing_id?.start_time,
                  end_time: clinic_timing_id?.end_time,
                  break_time: [],
                },
                {
                  id: '',
                  day: 'Monday',
                  available_status: true,
                  start_time: clinic_timing_id?.start_time,
                  end_time: clinic_timing_id?.end_time,
                  break_time: [],
                },
                {
                  id: '',
                  day: 'Tuesday',
                  available_status: true,
                  start_time: clinic_timing_id?.start_time,
                  end_time: clinic_timing_id?.end_time,
                  break_time: [],
                },
                {
                  id: '',
                  day: 'Wednesday',
                  available_status: true,
                  start_time: clinic_timing_id?.start_time,
                  end_time: clinic_timing_id?.end_time,
                  break_time: [],
                },
                {
                  id: '',
                  day: 'Thursday',
                  available_status: true,
                  start_time: clinic_timing_id?.start_time,
                  end_time: clinic_timing_id?.end_time,
                  break_time: [],
                },
                {
                  id: '',
                  day: 'Friday',
                  available_status: false,
                  start_time: clinic_timing_id?.start_time,
                  end_time: clinic_timing_id?.end_time,
                  break_time: [],
                },
                {
                  id: '',
                  day: 'Saturday',
                  available_status: false,
                  start_time: clinic_timing_id?.start_time,
                  end_time: clinic_timing_id?.end_time,
                  break_time: [],
                },
              ],
        custom_roster: [],
      })
    );
  };

  const tableColumns = [
    {
      name: "Name",
      sortable: false,
      omit: false,
      selector: row => <Box className="styledLink" onClick={() => {
        handleUpdateRosterView(row?.id);
        setAddBtn(false);
      }} >
        {row?.name}
      </Box>
    },
    {
      name: "Description",
      sortable: false,
      omit: false,
      selector:row => row?.description ||""
    },
    {
      name: "Start Date",
      sortable: false,
      omit: false,
      selector:row => moment(row?.start_date).format("DD-MM-YYYY"),
    },
    {
      name: "End Date",
      sortable: false,
      omit: false,
      selector:row => moment(row?.end_date).format("DD-MM-YYYY"),
    },
    {
      name: <IconButton>
        <Settings />
      </IconButton>,
      button: true,
      allowOverflow: true,
      selector: row => <ActiveTableAction
        selectedItem={row}
        singleUserData={singleUserData}
        id={id}
        updateRosterFun={() => {
          handleUpdateRosterView(row?.id);
          setAddBtn(false);
        }}
      />
    }
  ]

  return (
    <>
      <Grid container spacing={addBtn ? 0 : 2} marginBottom>
        {addBtn ? (
          <Grid item xs={12} display={'flex'} justifyContent={'end'} mb={2}>
            <Button
              variant="outlined"
              onClick={() => setAddBtn(false)}
              startIcon={<AddIcon sx={{ fontSize: '1.25rem' }} />}
            >
              New
            </Button>
          </Grid>
        ) : (
          <>
            <Grid item xs={12}>
              <Typography component="span" sx={backIconStyle} onClick={() => setAddBtn(true)}>
                {i18n.dir() === 'ltr' ? <ArrowBackIcon /> : <ArrowForwardIcon />}
              </Typography>
            </Grid>
            <Grid item xs={12} lg={4}>
              <MuiMultiSelect
                list={userBusinessUnitList}
                label={t('business_unit')}
                disableClearable={true}
                value={business_unit_id || userBusinessUnitList[0]}
                defaultValue={business_unit_id || userBusinessUnitList[0]}
                getOptionLabel={(option) => option?.name || ''}
                handleChange={(value) => {
                  setBusiness_unit_id(value);

                  dispatch(HandleClinicalRoster({ name: 'roster', value: [] }));

                  dispatch(GetRosterClinicTiming(value.id))
                    .unwrap()
                    .then(({ data: { data, success } }) => {
                      if (success) {
                        handleCreateRoster(data);
                      }
                      // setClinic_timing_id(data[0]);
                      // setStart_date(new Date(data[0]?.start_date));
                      // setEnd_date(new Date(data[0]?.end_date));
                    });
                  if (singleRoster?.id) {
                    dispatch(
                      handleRosterActivityLogs({
                        check: 'addUpdate',
                        id: `Business Unit`,
                        newLog: value.name,
                        updatedBy: userData?.name,
                        prevValue: rosterOld?.business_unit_infromation?.name,
                      })
                    );
                  }
                }}
              />
            </Grid>

            <Grid item xs={12} lg={4}>
              {/* <MuiAutoComplete
                list={RosterClinicTimingList || []}
                label={t('clinical_timings')}
                disableClearable={true}
                value={clinic_timing_id}
                defaultValue={clinic_timing_id}
                getOptionLabel={(option) => option?.description || ''}
                changehandler={(value) => {
                  console.log('value:comming herer', value, RosterClinicTimingList);
                  setClinic_timing_id(value);

                  setStart_date(value?.start_date);
                  setEnd_date(value?.end_date);

                  const newArr =
                    singleRoster &&
                    singleRoster?.roster &&
                    singleRoster?.roster.length > 0 &&
                    singleRoster?.roster.map((val) => {
                      return {
                        id: val.id,
                        day: val.day,
                        available_status: val.day === 'Saturday' || val.day === 'Friday' ? false : true,
                        start_time: value?.start_time,
                        end_time: value?.end_time,
                        break_time: [],
                      };
                    });
                  handleCreateRoster([value], newArr);
                }}
              /> */}

              <Autocomplete
                options={RosterClinicTimingList || []}
                getOptionLabel={(option) => option?.description || ''}
                size="small"
                value={clinic_timing_id}
                onChange={(event, value) => {
                  console.log('value', value);
                  setStart_date(value?.start_date);
                  setEnd_date(value?.end_date);

                  if (singleRoster?.id) {
                    dispatch(
                      handleRosterActivityLogs({
                        check: 'addUpdate',
                        id: `Clinical Timings`,
                        newLog: value?.description,
                        updatedBy: userData?.name,
                        prevValue: rosterOld?.clinic_timing_information?.description,
                      })
                    );
                  }

                  const newArr =
                    singleRoster &&
                    singleRoster?.roster &&
                    singleRoster?.roster.length > 0 &&
                    singleRoster?.roster.map((val) => {
                      return {
                        id: val.id,
                        day: val.day,
                        available_status: val.day === 'Saturday' || val.day === 'Friday' ? false : true,
                        start_time: value?.start_time,
                        end_time: value?.end_time,
                        break_time: [],
                      };
                    });
                  handleCreateRoster([value], newArr);
                  setClinic_timing_id(value);
                }}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label={t('clinical_timings')}
                    variant="outlined"
                    fullWidth
                    InputLabelProps={{
                      shrink: true,
                    }}
                    // error={formik.touched.clinicTimingId && Boolean(formik.errors.clinicTimingId)}
                    // helperText={formik.touched.clinicTimingId && formik.errors.clinicTimingId}
                  />
                )}
              />
            </Grid>

            {clinic_timing_id?.start_date && clinic_timing_id?.end_date && (
              <>
                <Grid item xs={12} lg={4}>
                  <MuiDatePicker
                    name="account_start_date"
                    label={t('start_date')}
                    minDate={clinic_timing_id?.start_date}
                    maxDate={clinic_timing_id?.end_date}
                    inputFormat="dd-MM-yyyy"
                    value={new Date(clinic_timing_id?.start_date)}
                    handleChange={(newValue) => {
                      setStart_date(newValue);
                      if (singleRoster?.id) {
                        dispatch(
                          handleRosterActivityLogs({
                            check: 'addUpdate',
                            id: `Start Date`,
                            newLog: getDateFormate(newValue),
                            updatedBy: userData?.name,
                            prevValue: rosterOld?.start_date,
                          })
                        );
                      }
                    }}
                    // disabled
                    // readOnly={true}
                  />
                </Grid>
                <Grid item xs={12} lg={4}>
                  <MuiDatePicker
                    // readOnly={true}
                    name="account_closure_date"
                    label={t('end_date')}
                    minDate={clinic_timing_id?.start_date}
                    maxDate={clinic_timing_id?.end_date}
                    inputFormat="dd-MM-yyyy"
                    value={new Date(clinic_timing_id?.end_date)}
                    handleChange={(newValue) => {
                      setEnd_date(newValue);
                      if (singleRoster?.id) {
                        dispatch(
                          handleRosterActivityLogs({
                            check: 'addUpdate',
                            id: `End Date`,
                            newLog: getDateFormate(newValue),
                            updatedBy: userData?.name,
                            prevValue: getDateFormate(rosterOld?.end_date),
                          })
                        );
                      }
                    }}
                  />
                </Grid>
              </>
            )}

            <Grid item xs={12} lg={2}>
              <MuiCheckBox
                label={t('allow_appointment_in_break')}
                name="allow_appt_in_break"
                changehandler={(value) => {
                  console.log('value:::', value);
                  if (value) {
                    setAppointmentBreak(value.target.checked);

                    if (singleRoster?.id) {
                      dispatch(
                        handleRosterActivityLogs({
                          check: 'addUpdate',
                          id: `Allow Appointment In Break`,
                          newLog: value.target.checked ? `active` : 'inactive',
                          updatedBy: userData?.name,
                          prevValue: rosterOld?.allow_appt_in_break ? `active` : 'inactive',
                        })
                      );
                    }
                  }
                }}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            {clinic_timing_id && Object.keys(clinic_timing_id).length > 0 && (
              <>
                {singleClinicRoster.roster?.length !== 0 && (
                  <Grid item xs={12} lg={2}>
                    <Button
                      variant="contained"
                      onClick={() => {
                        setOpenSpecialTimingsDialog(true);
                      }}
                    >
                      {t('add special timings')}
                    </Button>
                  </Grid>
                )}
                <Grid item xs={12}>
                  {singleClinicRoster.roster?.length !== 0 ? (
                    <TableContainer sx={customTable} component={Paper}>
                      <Table aria-label="simple table">
                        <TableHead>
                          <TableRow>
                            <TableCell>{t('days')}</TableCell>
                            <TableCell align="center">{t('available')}</TableCell>
                            <TableCell align="center">{t('avail_start_time')}</TableCell>
                            <TableCell align="center">{t('avail_end_time')}</TableCell>
                            <TableCell align="center">{t('Break Time')}</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {singleClinicRoster.roster?.map((item, index) => (
                            <RosterRow
                              index={index}
                              key={item.day}
                              item={item}
                              clinic_timing_id={clinic_timing_id}
                              handleStartEndDate={handleStartEndDate}
                              assistanceList={assistanceList}
                              appointmentBreak={appointmentBreak}
                              userRoomList={userRoomList}
                              customRoster={singleClinicRoster.custom_roster}
                              handleAssistance={handleAssistance}
                              setBannedDates={setBannedDates}
                              setBannedTimes={setBannedTimes}
                            />
                          ))}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  ) : (
                    <NoData value={t('roster')} />
                  )}
                </Grid>

                <Grid item xs={12} textAlign="right">
                    <Button 
                      type="button"
                      sx={{mr:1}}
                    variant="contained"
                    text={rosterMode !== null ? t('update') : t('save')}
                    onClick={() => handleRoster()}
                    >
                      {rosterMode !== null ? t('update') : t('save')}
                  </Button>

                    <Button
                      size="medium"
                      sx={{ ml: 1, bgcolor:"#FF706F" }}
                    variant="contained"
                    
                    endIcon={<FlipCameraAndroidIcon />}
                    onClick={() => {
                      handleReset();
                      setAddBtn(true);
                    }}
                    >{t('reset')}</Button>
                </Grid>
              </>
            )}
          </>
        )}

        {addBtn && (
          <Grid item xs={12}>
            <DataTable
              columns={tableColumns}
              data={rosterList}
              customStyles={customStyles}
            />
            {/* {rosterList?.length !== 0 ? (
              <MuiTable headlist={rosterTitles}>
                {rosterList?.map((item) => (
                  <TableRow key={item?.id}>
                    <TableCell>
                      <Box
                        className="styledLink"
                        onClick={() => {
                          handleUpdateRosterView(item?.id);
                          setAddBtn(false);
                        }}
                      >
                        {item?.name}
                      </Box>
                    </TableCell>
                    <TableCell>{item?.description}</TableCell>
                    <TableCell>{moment(item.start_date).format('DD-MM-yyyy')}</TableCell>
                    <TableCell>{moment(item.end_date).format('DD-MM-yyyy')}</TableCell>
                    <TableCell>
                      <ActiveTableAction
                        selectedItem={item}
                        singleUserData={singleUserData}
                        id={id}
                        updateRosterFun={() => {
                          handleUpdateRosterView(item?.id);
                          setAddBtn(false);
                        }}
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </MuiTable>
            ) : (
              <NoData value={t('rosters')} />
            )} */}
          </Grid>
        )}
      </Grid>

      {openSpecialTimingsDialog && (
        <SpecialCaseDialog
          open={openSpecialTimingsDialog}
          setOpen={setOpenSpecialTimingsDialog}
          isConfirm={isConfirmSpecialTimings}
          setIsConfirm={setIsConfirmSpecialTimings}
          endTime={clinic_timing_id && clinic_timing_id?.end_time}
          startTime={clinic_timing_id && clinic_timing_id?.start_time}
          startDate={clinic_timing_id && clinic_timing_id?.start_date}
          endDate={clinic_timing_id && clinic_timing_id?.end_date}
          bannedDates={bannedDates}
          setBannedDates={setBannedDates}
        />
      )}
    </>
  );
};

export default Roster;
