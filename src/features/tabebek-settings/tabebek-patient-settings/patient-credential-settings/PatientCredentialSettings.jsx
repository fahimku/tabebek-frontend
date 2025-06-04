import { Add } from '@mui/icons-material';
import { Button, Grid } from '@mui/material';
import { t } from 'i18next';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import { debounceFunc } from 'src/constants/helper';
import { useForm } from 'react-hook-form';
import AddUpdatePCSettings from './add-update-form/AddUpdatePCSettings';
import PCSettingTable from './pc-setting-table/PCSettingTable';
import { GetglobalPCs } from '../config/TabebekPatientSettingsApi';
import { handlePCUsersTable } from '../config/TabebekPatientSettingSlice';

const PatientCredentialSettings = () => {
  const dispatch = useDispatch();
  const { globalPCList } = useSelector((state) => state.TabebekPatientSettingSlice);
  const { control, watch } = useForm({
    defaultValues: {
      search: '',
    },
  });

  const [show, setShow] = useState(false);
  const [data, setData] = useState([]);
  const searchRef = useRef();
  const handleSearchChange = useCallback(
    debounceFunc((newValue) => {
      searchRef.current = newValue;
    }, 1000),
    []
  );

  useEffect(() => {
    dispatch(GetglobalPCs());
  }, [dispatch, show]);

  useEffect(() => {
    const searchValue = watch('search')?.trim()?.toLowerCase() || '';

    if (searchValue) {
      const filteredData = globalPCList.filter((item) =>
        item?.user_information?.name?.toLowerCase().includes(searchValue)
      );
      setData(filteredData);
    } else {
      setData(globalPCList || []);
    }
  }, [watch('search'), globalPCList]);

  const filters = (
    <Grid container spacing={2} marginTop marginBottom component="form" noValidate>
      <Grid item xs={12} sx={6} md={6} lg={4}>
        <MuiTextField
          innerRef={searchRef}
          name="search"
          label={t('search')}
          placeholder={t('search')}
          required={false}
          changehandler={(newValue) => handleSearchChange(newValue)}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
    </Grid>
  );
  return (
    <>
      {show ? (
        <AddUpdatePCSettings setShow={setShow} />
      ) : (
        <>
          <TitleWrapper>
            <HeadTitle></HeadTitle>
            <Wrapper>
              <Button
                size="small"
                variant="outlined"
                sx={{ textTransform: 'capitalize' }}
                startIcon={<Add />}
                onClick={() => {
                  setShow(true);
                  dispatch(
                    handlePCUsersTable({
                      check: 'RESET',
                    })
                  );
                }}
              >
                {t('new')}
              </Button>
            </Wrapper>
          </TitleWrapper>
          <PCSettingTable filters={filters} tableData={data} setShow={setShow} />
        </>
      )}
    </>
  );
};

export default PatientCredentialSettings;
