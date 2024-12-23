import React, { useCallback, useEffect, useState } from 'react';
import { Box, Grid, IconButton, MenuItem } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import { useRef } from 'react';
import { HeadTitle, TitleWrapper, Wrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import AddIcon from '@mui/icons-material/Add';
import { useNavigate } from 'react-router-dom';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import UsersTable from './UsersTable';
import { GetAllUsers } from '../config/UsersApi';
import { UserCloneStatus, handleSingleUser } from '../config/UsersSlice';
import DropDown from 'src/components/ui/DropDown';
import ImportFileModel from 'src/components/ui/ImportFileModel';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';
import { UserCards } from '../user-cards';
import GoBack from 'src/components/ui/GoBack';

const Users = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const fetchData = useRef(false);
  const { allusersList } = useSelector((state) => state.UsersSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { users } = roleHasPermissionList;

  const [isShow, setIsShow] = useState(true);
  const [show, setShow] = useState(false);
  const [search, setSearch] = useState('');
  const [importShow, setImportShow] = useState(false);
  const [successData, setSuccessData] = useState({ disabled: true, data: [] });
  const [failedData, setFailedData] = useState({ disabled: true, data: [] });

  const body = {
    start_point: 0,
    limit: 1000,
    search: '',
  };
  const fetchList = () => {
    setSearch('');
    dispatch(GetAllUsers(body));
    dispatch(UserCloneStatus(null));
    dispatch(handleSingleUser());
  };

  useEffect(() => {
    if (fetchData.current) return;
    fetchData.current = true;
    fetchList();
  }, []);

  const filters = (
    <MuiTextField
      name="search"
      label={t('search')}
      placeholder={t('search_by_name_phone_email')}
      inputValue={search}
      changehandler={(newValue) => setSearch(newValue)}
    />
  );

  const filteredArr = allusersList?.data?.filter((user) => {
    if (search === '') {
      return user;
    } else if (user.name?.toLowerCase().includes(search?.toLowerCase())) {
      return user;
    } else if (user.phone?.toLowerCase().includes(search?.toLowerCase())) {
      return user;
    } else if (user.email?.toLowerCase().includes(search?.toLowerCase())) {
      return user;
    } else if (user.role?.toLowerCase().includes(search?.toLowerCase())) {
      return user;
    }
  });

  const handleExportData = async () => {
    // Flatten the array
    const flattenedArray =
      allusersList?.data &&
      allusersList?.data?.length > 0 &&
      allusersList?.data?.reduce((result, item) => {
        // Add speciality to the result array
        result.push([
          item.name,
          item.email,
          item.phone,
          item.role,
          item.user_type,
          item.last_login,
          item.factor_authentication,
          item.status,
        ]);

        return result;
      }, []);

    await handleDownloadXLSX(
      [
        ['First Name', 'email', 'Contact', 'Role', 'Post User', 'Last Login', '2 fa', 'Status'],
        ...(flattenedArray || []),
      ],
      'Users_List'
    );
  };

  return (
    <>
      <UserCards />
      <Box sx={boxWrapper}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TitleWrapper>
              <HeadTitle>
                <GoBack to="/settings" />
                {`${t('users')}`}
              </HeadTitle>
              <Wrapper>
                {users?.add && (
                  <MuiSubmitBtn
                    text={t('new')}
                    type="button"
                    width="5rem"
                    height="2rem"
                    textSize="16px"
                    startIcon={<AddIcon />}
                    onClick={() => navigate('/users/create')}
                  />
                )}
                <IconButton onClick={(event) => setShow(event.currentTarget)}>
                  <MoreVertIcon />
                </IconButton>
              </Wrapper>
            </TitleWrapper>
          </Grid>
          <Grid item xs={12}>
            {isShow ? filters : ''}
          </Grid>
          <Grid item xs={12}>
            <UsersTable tableData={filteredArr} setSearch={setSearch} />
          </Grid>
        </Grid>
      </Box>

      <DropDown ddWidth="7rem" control={show} setcontrol={setShow}>
        <MenuItem onClick={() => navigate('/users/roles')}>{t('manage_roles')}</MenuItem>
        {/* <MenuItem onClick={() => setImportShow(true)}>{t('Import')}</MenuItem> */}
        <MenuItem onClick={() => handleExportData()}>{t('export')}</MenuItem>
      </DropDown>
      {importShow && (
        <ImportFileModel
          downloadFileName={'Users'}
          successData={successData}
          failedFileHeaderArr={[]}
          successFileHeaderArr={[]}
          failedData={failedData}
          fileHeaderArr={[
            'Nphies Code',
            'English Description',
            'Arabic Description',
            'Service Type',
            'Classification',
            'Sub Classification',
            'Service Duration',
            'Price',
            'Max Discount',
            'Max Discount Amount',
            'Minimum Price',
            'Discount',
            'Discount Amount',
            'Net Amount',
            'Tax',
            'Number Of Session',
            'Nphies Url',
          ]}
          open={importShow}
          close={() => {
            setSuccessData({ disabled: true, data: [] });
            setFailedData({ disabled: true, data: [] });
            setImportShow(false);
          }}
          name="users_format"
          type="users"
          onFileUpload={() => {
            setSuccessData({ disabled: true, data: [] });
            setFailedData({ disabled: true, data: [] });
          }}
          getRecords={(data, err) => {
            if (err) {
              return;
            }

            const [, ...bodyData] = data;
            const finalObj =
              bodyData &&
              bodyData?.length > 0 &&
              bodyData.map(
                ([
                  nphies_code,
                  english_description,
                  arabic_description,
                  service_type,
                  classification,
                  sub_classification,
                  service_duration,
                  price,
                  max_discount,
                  max_discount_amount,
                  minmum_price,
                  discoun,
                  discount_amount,
                  net_amount,
                  tax,
                  no_of_session,
                  commission,
                  special_url,
                ]) => {
                  return {
                    nphies_code,
                    english_description,
                    arabic_description,
                    service_type,
                    classification,
                    sub_classification,
                    service_duration,
                    price,
                    max_discount,
                    max_discount_amount,
                    minmum_price,
                    discoun,
                    discount_amount,
                    net_amount,
                    tax,
                    no_of_session,
                    commission,
                    special_url,
                  };
                }
              );

            // dispatch(ImportInventoryServices(finalObj)).then(({ payload: { data } }) => {
            //   if (data.success) {
            //     if (data?.success_data.length > 0) {
            //       setSuccessData(() => {
            //         return {
            //           disabled: false,
            //           data: data?.success_data?.map(
            //             ({ nphies_code, english_description, arabic_description, message }) => [
            //               nphies_code,
            //               english_description,
            //               arabic_description,
            //               message,
            //             ]
            //           ),
            //         };
            //       });
            //       dispatch(GetClassifications());
            //     }
            //     if (data?.error_data.length > 0) {
            //       setFailedData(() => {
            //         return {
            //           disabled: false,
            //           data: data?.error_data?.map(
            //             ({ nphies_code, english_description, arabic_description, message }) => [
            //               nphies_code,
            //               english_description,
            //               arabic_description,
            //               message,
            //             ]
            //           ),
            //         };
            //       });
            //     }
            //   }
            // });
          }}
        />
      )}
    </>
  );
};

export default Users;
