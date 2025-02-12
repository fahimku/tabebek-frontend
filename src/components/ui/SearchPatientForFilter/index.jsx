import { Autocomplete, CircularProgress, InputAdornment, TextField } from '@mui/material';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import PropTypes from 'prop-types';
import { useSelector } from 'react-redux';
import { debounceFunc } from 'src/constants/helper';
import { CalendarPatient } from 'src/features/schedules/appt-calendar/config/ApptCalendarApi';
import { t } from 'i18next';

const SearchPatientForFilter = ({ pObj, onObjChange, isClear, handleKeyDown }) => {
  const dispatch = useDispatch();
  const patientRef = useRef('');
  const { calendarPatientList } = useSelector((state) => state.ApptCalendarSlice);

  const [PLoading, setPLoading] = useState(false);
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (isClear) {
      setSearch('');
      patientRef.current = null;
    }
  }, []);

  const handlePatientSearch = useCallback(
    debounceFunc(() => {
      if (patientRef.current) {
        setPLoading(true);
        return dispatch(
          CalendarPatient({
            text: patientRef.current,
          })
        ).then(() => {
          setPLoading(false);
        });
      }
    }, 1000),
    []
  );

  const handleSearchObj = (newValue) => {
    onObjChange(newValue);
  };

  const pName = (option) =>
    option?.patient_mrn
      ? `${option?.patient_mrn || ''} | ${option?.first_name || ''}${option?.middle_name || ' '}${
          option?.family_name || ''
        } | ${option?.iqama_id_no || ''} | ${option?.phone || ''} `
      : '';
  return (
    <>
      <Autocomplete
        size="small"
        id="patient_id"
        name="patient_id"
        ref={patientRef}
        options={calendarPatientList}
        getOptionLabel={(option) => pName(option) || ''}
        isOptionEqualToValue={(option, value) => option?.id === value?.id}
        value={pObj || null}
        onChange={(_, data) => handleSearchObj(data)}
        inputValue={search}
        onInputChange={(_, value) => {
          patientRef.current = value;
          setSearch(value);
        }}
        onKeyDown={(event) => {
          if (handleKeyDown) {
            handleKeyDown(event);
          }
        }}
        renderInput={(params) => {
          params.inputProps.onKeyDown = (e) => handlePatientSearch(e);
          params.InputProps.endAdornment = (
            <>
              <InputAdornment position="end">
                {PLoading && <CircularProgress color="inherit" size={20} />}
              </InputAdornment>
              {params.InputProps.endAdornment}
            </>
          );
          return (
            <TextField
              {...params}
              variant="outlined"
              size="small"
              focused
              label={t('patient')}
              placeholder={t('search_patient_by_placeholder')}
            />
          );
        }}
      />
    </>
  );
};

SearchPatientForFilter.propTypes = {
  pObj: PropTypes.object,
  onObjChange: PropTypes.func,
};

SearchPatientForFilter.defaultProps = {
  pObj: null,
  onObjChange: () => null,
};

export default SearchPatientForFilter;
