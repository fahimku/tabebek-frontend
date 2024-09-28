import { Box, CircularProgress, Skeleton, Typography } from '@mui/material';
import { t } from 'i18next';
import React, { useState } from 'react';
import DeleteIcon from '@mui/icons-material/Delete';
import { useDispatch, useSelector } from 'react-redux';
import { PatientHistoryBox } from 'src/features/clinical/styles';
import { Wrapper } from 'src/services/shared/sharedStyle';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { GetApptICDCode } from '../config/AddUpdateApptApi';
import { handleApptIcdCode } from '../config/AddUpdateApptSlice';
import { CreateInvoiceChip } from '../../styles';

const BillingDiagnosisCode = ({ dataloading }) => {
  const dispatch = useDispatch();
  const { icdList, icdCodeList } = useSelector((state) => state.AddUpdateApptSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { appointment_diagnosis_code } = roleHasPermissionList;

  const [search, setSearch] = useState('');
  const [code, setCode] = useState();
  const [loading, setLoading] = useState(false);
  // console.log(code,search);

  const handleCode = (newValue) => {
    setCode('');
    setSearch('');
    setLoading(false);
    dispatch(
      handleApptIcdCode({
        check: 'add',
        item: newValue,
      })
    );
    // setCode("");
    // if (newValue.length > 1) {
    //   dispatch(GetApptICDCode(newValue)).then(() => {
    //   });
    // }
  };

  const handleCodeSearch = (newValue) => {
    setSearch(newValue);
    if (newValue.length > 1) {
      setLoading(true);
      dispatch(GetApptICDCode(newValue)).then(() => {
        setLoading(false);
      });
    }
  };

  return (
    <PatientHistoryBox>
      {!dataloading ? (
        <Box className="body" sx={{ border: 'none !important' }}>
          <MuiAutoComplete
            label={t('Diagnosis Code')}
            placeholder="search code"
            disabled={!appointment_diagnosis_code?.add}
            disableClearable={true}
            list={icdList || []}
            getOptionLabel={(option) => option?.code_description || ''}
            inputValue={search}
            onInputChange={(newValue) => handleCodeSearch(newValue)}
            value={code}
            changehandler={(newValue) => handleCode(newValue)}
            endIcon={loading && <CircularProgress color="inherit" size={20} />}
          />
          {appointment_diagnosis_code?.view && (
            <Box className="ListWrapper" sx={{ height: '3.7rem !important', overflow: 'scroll' }}>
              {icdCodeList.map((item) => (
                <Box
                  className="addNew"
                  sx={{
                    marginTop: '5px',
                  }}
                >
                  <Typography>
                    <CreateInvoiceChip label={item?.icd_code} />:{item?.icd_description?.slice(0, 60)}...
                  </Typography>
                  <Wrapper>
                    <DeleteIcon
                      className="addIcons"
                      onClick={() =>
                        dispatch(
                          handleApptIcdCode({
                            check: 'remove',
                            item: item,
                          })
                        )
                      }
                    />
                  </Wrapper>
                </Box>
              ))}
            </Box>
          )}
        </Box>
      ) : (
        <>
          <Skeleton variant="text" sx={{ fontSize: '2.8rem' }} />
          <Skeleton variant="rectangular" height={70} />
        </>
      )}
    </PatientHistoryBox>
  );
};

export default BillingDiagnosisCode;
