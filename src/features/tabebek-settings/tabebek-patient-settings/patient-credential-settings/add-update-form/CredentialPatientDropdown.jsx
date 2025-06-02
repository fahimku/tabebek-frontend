import React, { useState, useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { t } from 'i18next';
import { CircularProgress } from '@mui/material';
import { debounceFunc } from 'src/constants/helper';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import Label from 'src/components/Label';
import { SearchApptPatient } from '../../../../schedules/add-update-appt/config/AddUpdateApptApi';
import { handlePCUsersTable } from '../../config/TabebekPatientSettingSlice';
import { fPatientName } from '../../../../../utils/formatPatientName';

const CredentialPatientDropdown = ({ row, index }) => {
  const dispatch = useDispatch();
  const searchRef = useRef('');
  const { apptPatientSearchList } = useSelector((state) => state.AddUpdateApptSlice);

  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState(fPatientName(row?.patientObj) || '');

  useEffect(() => {
    setSearch(fPatientName(row?.patientObj) || '');
  }, [row?.patientObj]);

  //  call debounce callback for search
  const handlePatientSearch = React.useCallback(
    debounceFunc(() => {
      if (searchRef.current) {
        setLoading(true);
        return dispatch(SearchApptPatient(searchRef.current)).then(() => {
          setLoading(false);
        });
      }
    }, 1000),
    []
  );

  const handlePatient = (newValue) => {
    dispatch(
      handlePCUsersTable({
        check: 'patient_obj',
        value: newValue,
        index,
      })
    );
  };

  return (
    <>
      <MuiAutoComplete
        name="patient_id"
        label={t('patient')}
        placeholder={t('search_patient_by_placeholder')}
        loading={loading}
        getOptionDisabled={(option) => option?.patient_settings?.in_active || false}
        list={apptPatientSearchList}
        isOptionEqualToValue={(option, value) => option?.id === value?.id}
        getOptionLabel={(option) => fPatientName(option) || ''}
        renderOption={(props, option, { inputValue }) => {
          return (
            <li {...props} key={option?.id}>
              <div>
                <div>
                  {option?.patient_mrn} - {option?.first_name || ''} {option?.middle_name || ''}{' '}
                  {option?.family_name || ''}
                </div>
                <div>
                  {option?.iqama_id_no || ''} | {option?.phone || ''}{' '}
                  {option?.patient_settings?.in_active && (
                    <Label variant="outlined" color="error" className="lableStyle">
                      Inactive
                    </Label>
                  )}
                </div>
              </div>
            </li>
          );
        }}
        inputValue={search}
        onInputChange={(newValue) => {
          setSearch(newValue);
          searchRef.current = newValue;
        }}
        handleKeyDown={(e) => handlePatientSearch(e)}
        value={row?.patientObj}
        changehandler={(newValue) => handlePatient(newValue)}
        endIcon={loading && <CircularProgress color="inherit" size={20} />}
      />
    </>
  );
};

export default CredentialPatientDropdown;
