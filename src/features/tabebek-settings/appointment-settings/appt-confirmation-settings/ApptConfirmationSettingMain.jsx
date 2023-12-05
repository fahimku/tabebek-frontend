import React, { useCallback } from 'react';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import { useState } from 'react';
import AddUpdateEmailConfirmationSetting from './add-update-confirmation-settings/AddUpdateEmailConfirmationSetting';
import ApptConfirmationSettingTable from './appt-confirmation-setting-table/ApptConfirmationSettingTable';
import ApptConfirmationMenu from './appt-confirmation-setting-table/ApptConfirmationMenu';
import { useDispatch, useSelector } from 'react-redux';
import { GetApptConfirmationTemplates } from '../config/ApptSettingApi';
import { useEffect } from 'react';
import { Grid, MenuItem } from '@mui/material';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiSelect from 'src/components/form/MuiSelect';
import { useRef } from 'react';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { debounceFunc } from 'src/constants/helper';
import AddUpdateSmsConfirmationSetting from './add-update-confirmation-settings/AddUpdateSmsConfirmationSetting';

const ApptConfirmationSettingMain = () => {
  const dispatch = useDispatch();
  const searchRef = useRef();
  const fetchRef = useRef();
  const { control, watch, setValue } = useForm({
    defaultValues: {
      search: '',
      type: '',
      template_type: '',
    },
  });
  const { ApptConfirmationTemplatesList, isConfirmType } = useSelector((state) => state.ApptSettingSlice);

  // const [confirmationList, setConfirmationList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);
  const [isShow, setIsShow] = useState(true);
  // console.log(ApptConfirmationTemplatesList);

  const body = {
    start_point: 0,
    limit: 10,
    search: watch('search'),
    type: watch('type'),
    template_type: watch('template_type'),
  };

  const fetchList = () => {
    setLoading(true);
    body.search = watch('search');
    body.type = watch('type');
    body.template_type = watch('template_type');

    dispatch(GetApptConfirmationTemplates(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          // setConfirmationList(data?.data);
          setLoading(false);
          setTotalRows(data?.total_rows);
        }
      });
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    fetchList();
  }, []);

  const handleSearchChange = useCallback(
    debounceFunc((newValue) => {
      searchRef.current = newValue;
      body.search = searchRef.current;
      return fetchList();
    }, 1000),
    []
  );

  const handleType = (newValue) => {
    body.type = newValue;
    fetchList();
  };

  const handleTempType = (newValue) => {
    body.temp_type = newValue;
    fetchList();
  };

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

  const filters = (
    <Grid container spacing={2} marginTop marginBottom component="form" noValidate>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiTextField
          innerRef={searchRef}
          name="search"
          label={t('Search')}
          required={false}
          changehandler={(newValue) => handleSearchChange(newValue)}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiSelect
          name="type"
          label="Type"
          changeHandler={(newValue) => handleType(newValue)}
          control={control}
          rules={{
            required: false,
          }}
        >
          <MenuItem value="">All</MenuItem>
          {['Email', 'SMS'].map((item) => (
            <MenuItem key={item} value={item}>
              {item}
            </MenuItem>
          ))}
        </MuiSelect>
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiSelect
          name="temp_type"
          label="Template Type"
          changeHandler={(newValue) => handleTempType(newValue)}
          control={control}
          rules={{
            required: false,
          }}
        >
          <MenuItem value="">All</MenuItem>
          {[1, 2, 3].map((item) => (
            <MenuItem key={item} value={item}>
              {item}
            </MenuItem>
          ))}
        </MuiSelect>
      </Grid>
    </Grid>
  );

  return (
    <>
      {isConfirmType === 'Email' ? (
        <AddUpdateEmailConfirmationSetting />
      ) : isConfirmType === 'Sms' ? (
        <AddUpdateSmsConfirmationSetting />
      ) : (
        <AddUpdateEmailConfirmationSetting />
        // <>
        //   <TitleWrapper>
        //     <HeadTitle></HeadTitle>
        //     <Wrapper>
        //       {/* <IconButton
        //       sx={{
        //         marginLeft: '5px',
        //         ':hover': {
        //           backgroundColor: (t) => t.palette.primary.main,
        //           color: (t) => t.palette.common.white,
        //         },
        //       }}
        //       onClick={() => setIsShow(!isShow)}
        //     >
        //       <FilterAltIcon />
        //     </IconButton> */}
        //       <ApptConfirmationMenu />
        //     </Wrapper>
        //   </TitleWrapper>
        //   <ApptConfirmationSettingTable
        //     tableData={ApptConfirmationTemplatesList}
        //     filters={isShow ? filters : ''}
        //     loading={loading}
        //     totalRows={totalRows}
        //     handlePerRowsChange={handlePerRowsChange}
        //     handlePageChange={handlePageChange}
        //     fetchList={fetchList}
        //   />
        // </>
      )}
    </>
  );
};

export default ApptConfirmationSettingMain;
