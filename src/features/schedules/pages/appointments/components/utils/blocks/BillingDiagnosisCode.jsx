import { Box, CircularProgress, Skeleton, Typography } from '@mui/material';
import { t } from 'i18next';
import React, { useState } from 'react';
import DeleteIcon from '@mui/icons-material/Delete';
import { PatientHistoryBox } from '../../../../../../clinical/styles';
import { Wrapper } from '../../../../../../../services/shared/sharedStyle';
import { useDispatch, useSelector } from 'react-redux';
import { GetICDCode } from '../../../config/AppointmentApi';
import MuiAutoComplete from '../../../../../../../components/form/MuiAutoComplete';
import { handleIcdCode } from '../../../config/AppointmentSlice';
import { CreateInvoiceChip } from '../../../../../styles';

const BillingDiagnosisCode = ({ dataloading }) => {
  const dispatch = useDispatch();
  const { icdList, icdCodeList } = useSelector((state) => state.AppointmentSlice);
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
      handleIcdCode({
        check: 'add',
        item: newValue,
      })
    );
    // setCode("");
    // if (newValue.length > 1) {
    //   dispatch(GetICDCode(newValue)).then(() => {
    //   });
    // }
  };

  const handleCodeSearch = (newValue) => {
    setSearch(newValue);
    if (newValue.length > 1) {
      setLoading(true);
      dispatch(GetICDCode(newValue)).then(() => {
        setLoading(false);
      });
    }
  };

  return (
    <PatientHistoryBox>
      {!dataloading ? (
        <Box className="body" sx={{ border: 'none !important', padding: '12px 0 !important' }}>
          <MuiAutoComplete
            label={t('Diagnosis Code')}
            placeholder="search code"
            disabled={!appointment_diagnosis_code?.add || true}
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
                          handleIcdCode({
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

{
  /* {code !== "" ? (
            <IconButton
              aria-label="icon"
              onClick={() => {
                if (code !== "") {
                  dispatch(
                    handleIcdCode({
                      check: "add",
                      item: code,
                    })
                  );
                  setCode("");
                  setSearch("");
                }
              }}
              edge="end"
            >
              <AddIcon />
            </IconButton>
          ) : (
            ""
          )} */
}
