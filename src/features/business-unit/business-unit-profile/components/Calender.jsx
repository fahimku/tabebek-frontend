import React, { useState, useEffect } from 'react';
import { Typography, Grid, IconButton, MenuItem } from '@mui/material';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import { useDispatch, useSelector } from 'react-redux';
import AddIcon from '@mui/icons-material/Add';
import { DeleteClinicalTime, GetClinicalTime } from '../config/BusinessUnitApi';
import PublicHolidayModal from './PublicHolidayModal';
import MuiModal from '../../../../components/ui/MuiModal';
import NoData from '../../../../components/ui/NoData';
import { t } from 'i18next';
import { HeadTitle, TableWrapper, TitleWrapper } from '../../../../services/shared/sharedStyle';
import MuiSubmitBtn from '../../../../components/form/MuiSubmitBtn';
import { getDateFormate } from '../../../../constants/helper';
import { useParams } from 'react-router-dom';
import AddUpdateCalendar from './utils/add-update-calendar/AddUpdateCalendar';
import { useRef } from 'react';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import DropDown from 'src/components/ui/DropDown';

const Calender = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const fetchRef = useRef(false);
  const { singleBusinessUnitData, clinicTimingList, dateRangeList } = useSelector(
    (state) => state.BusinessUnitProfileSlice
  );
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { business_unit_calendar } = roleHasPermissionList;
  // console.log(clinicTimingList);

  const [open, setOpen] = useState(false);
  const [formShow, setFormShow] = useState(false);
  const [actionId, setActionId] = useState(null);
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    dispatch(GetClinicalTime(singleBusinessUnitData?.id));
  }, []);

  useEffect(() => {
    if (isConfirm) {
      dispatch(DeleteClinicalTime(actionId?.id)).then(() => {
        dispatch(GetClinicalTime(singleBusinessUnitData?.id));
        setIsConfirm(false);
        setOpenDelete(false);
      });
    }
  }, [isConfirm]);

  return (
    <>
      {formShow ? (
        <AddUpdateCalendar setFormShow={setFormShow} actionId={actionId} setActionId={setActionId} />
      ) : (
        <Grid container spacing={2} marginBottom={2}>
          <Grid item xs={12}>
            <TitleWrapper>
              <HeadTitle></HeadTitle>
              {business_unit_calendar?.add && (
                <MuiSubmitBtn
                  text="new"
                  type="button"
                  variant="contained"
                  width="5rem"
                  height="2rem"
                  textSize="16px"
                  startIcon={<AddIcon />}
                  onClick={() => setFormShow(true)}
                />
              )}
            </TitleWrapper>
          </Grid>
          <Grid item xs={12}>
            {clinicTimingList?.clinic_timing?.length !== 0 ? (
              <TableWrapper>
                <Table aria-label="simple table">
                  <TableHead>
                    <TableRow>
                      <TableCell>{t('special_timing')}</TableCell>
                      <TableCell>{t('description')}</TableCell>
                      <TableCell>{t('start_date')}</TableCell>
                      <TableCell>{t('end_date')}</TableCell>
                      <TableCell>{t('start_time')}</TableCell>
                      <TableCell>{t('end_time')}</TableCell>
                      <TableCell align="center">{t('action')}</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {clinicTimingList?.clinic_timing?.map((item) => (
                      <TableRow hover key={item.id}>
                        <TableCell>
                          {/* <FormControlLabel
                      control={
                        <Checkbox
                          size="sm"
                          name="special_timing"
                          checked={item.special_timing || ""}
                        />
                      }
                      label={t("special_timing")}
                    /> */}
                          special timing
                        </TableCell>
                        <TableCell>{item.description}</TableCell>
                        <TableCell>{getDateFormate(new Date(item?.start_date))}</TableCell>
                        <TableCell>{getDateFormate(new Date(item?.end_date))}</TableCell>
                        <TableCell>{item.start_time}</TableCell>
                        <TableCell>{item.end_time}</TableCell>
                        <TableCell align="center">
                          <IconButton
                            onClick={(event) => {
                              setActionId(item);
                              setMenu(event.currentTarget);
                            }}
                          >
                            <MoreVertIcon />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableWrapper>
            ) : (
              <NoData value={t('clinical_timings')} />
            )}
          </Grid>
        </Grid>
      )}

      <MuiModal open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
        <Typography align="center" fontSize={18}>
          {t('delete_confirmation_msg')}
        </Typography>
      </MuiModal>
      {open && <PublicHolidayModal open={open} close={() => setOpen(false)} />}

      {menu && (
        <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
          {business_unit_calendar?.edit && (
            <MenuItem
              onClick={() => {
                setFormShow(true);
                setMenu(null);
              }}
            >
              Edit
            </MenuItem>
          )}
          {business_unit_calendar?.delete && (
            <MenuItem
              onClick={() => {
                setOpenDelete(true);
                setMenu(null);
              }}
            >
              Delete
            </MenuItem>
          )}
        </DropDown>
      )}
    </>
  );
};

export default Calender;

{
  /* <Grid container spacing={2} marginBottom={2}>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('calendar')}</HeadTitle>
            {roleHasPermissionList?.business_unit_calendar?.add && (
              <MuiSubmitBtn type="button" variant="contained" onClick={() => setFormShow(true)} text={t('add_new')} />
            )}
            <MuiSubmitBtn
              type="button"
              variant="contained"
              width="9rem"
              onClick={() => setOpen(true)}
              text={t('pub_holidays')}
            />
          </TitleWrapper>
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiSelect
            label={t('minutes_per_row')}
            value={minutes_per_row}
            changeHandler={(newValue) => setMinutes_per_row(newValue)}
          >
            {minutesPerRows.map((item) => (
              <MenuItem value={item}>{item}</MenuItem>
            ))}
          </MuiSelect>
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiSelect
            label={t('default_view_calendar')}
            value={default_view_calendar}
            changeHandler={(newValue) => setDefault_view_calendar(newValue)}
          >
            {defaultViewCalender.map((item) => (
              <MenuItem value={item}>{item}</MenuItem>
            ))}
          </MuiSelect>
        </Grid>
      </Grid> */
}
{
  /* {formShow ? (
        <Grid container spacing={2} marginBottom={2}>
          <Grid item xs={12} md={6}>
            <HeadTitle>{t('calendar_timings')}</HeadTitle>
          </Grid>
          <Grid item xs={12} md={6} textAlign="right">
            <FormControlLabel
              control={
                <Checkbox
                  size="sm"
                  name="special_timing"
                  checked={special_timing || false}
                  onChange={(e) => setSpecial_timing(e.target.checked)}
                />
              }
              label={t('special timings')}
            />
          </Grid>
          <Grid item xs={12} lg={3}>
            <TextField
              fullWidth
              focused
              sx={customInput}
              label={t('description')}
              variant="outlined"
              size="small"
              name="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DatePicker
                label={t('start_date')}
                name="start_date"
                // disablePast
                inputFormat="DD-MM-YYYY"
                maxDate={startMax}
                // minDate={startMin}
                value={start_date}
                onChange={(newValue) => handleStartDate(newValue)}
                renderInput={(params) => (
                  <TextField
                    sx={customInput}
                    fullWidth
                    size="small"
                    focused
                    onKeyDown={(e) => {
                      e.preventDefault();
                    }}
                    {...params}
                  />
                )}
                renderDay={customDayRenderer}
              />
            </LocalizationProvider>
          </Grid>
          <Grid item xs={12} md={3}>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DatePicker
                label={t('end_date')}
                name="end_date"
                // disablePast
                inputFormat="dd-MM-yyyy"
                disabled={start_date ? false : true}
                maxDate={endMax}
                minDate={endMin}
                value={end_date}
                onChange={(newValue) => handleEndDate(newValue)}
                renderInput={(params) => (
                  <TextField
                    sx={customInput}
                    fullWidth
                    size="small"
                    focused
                    onKeyDown={(e) => {
                      e.preventDefault();
                    }}
                    {...params}
                  />
                )}
                renderDay={customDayRenderer}
              />
            </LocalizationProvider>
          </Grid>
          <Grid item xs={12} md={3}>
            <TextField
              fullWidth
              type="time"
              focused
              label={t('start_time')}
              variant="outlined"
              size="small"
              sx={customInput}
              name="start_time"
              value={start_time}
              onChange={(e) => {
                const { value } = e.target;
                console.log('value', value);
                if ((!special_timing && value <= end_time) || end_time === '') {
                  setStart_time(value);
                } else if (special_timing) {
                  setStart_time(value);
                }
              }}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <TextField
              focused
              fullWidth
              type="time"
              sx={customInput}
              label={t('end_time')}
              variant="outlined"
              size="small"
              name="end_time"
              value={end_time}
              onChange={(e) => {
                const { value } = e.target;
                if ((!special_timing && value >= start_time) || start_time === '') {
                  setEnd_time(value);
                } else if (special_timing) {
                  setEnd_time(value);
                }
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <Autocomplete
              fullWidth
              multiple
              sx={customInput}
              variant="outlined"
              id="tags-filled"
              size="sm"
              name="duration"
              options={[]}
              onChange={(event, newValue) => {
                setDurationValue([...newValue]);
                console.log('d', durationValue);
              }}
              defaultValue={fixedOptions}
              freeSolo
              renderInput={(params) => (
                <TextField
                  {...params}
                  focused
                  sx={customInput}
                  size="small"
                  variant="filled"
                  label="Duration"

                  // placeholder="Duration"
                />
              )}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <MuiSubmitBtn
              variant="contained"
              text={updateMode ? t('update') : t('save')}
              onClick={() => handleCalender()}
            />
            <MuiSubmitBtn
              variant="contained"
              text={t('reset')}
              bgColor="#FF706F"
              endIcon={<FlipCameraAndroidIcon />}
              onClick={() => handleReset()}
            />
          </Grid>
        </Grid>
      ) : null} */
}
