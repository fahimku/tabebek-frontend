import React, { useState, useEffect } from 'react';
import { Box, Grid, IconButton, MenuItem, TableCell, TableRow, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import BorderColorIcon from '@mui/icons-material/BorderColor';
import DeleteIcon from '@mui/icons-material/Delete';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { DeleteUser, GetAllUsers } from './config/UsersApi';
import { handleSingleUser, UserCloneStatus } from './config/UsersSlice';
import NoData from '../../../components/ui/NoData';
import MuiModal from '../../../components/ui/MuiModal';
import { t } from 'i18next';
import { HeadTitle, SvgIconStyle, TitleWrapper, Wrapper, boxWrapper } from '../../../services/shared/sharedStyle';
import MuiSubmitBtn from '../../../components/form/MuiSubmitBtn';
import MuiTextField from '../../../components/form/MuiTextField';
import MuiTable from '../../../components/ui/MuiTable';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import DropDown from 'src/components/ui/DropDown';
import ImportFileModel from 'src/components/ui/ImportFileModel';

const Users = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { allusersList } = useSelector((state) => state.UsersSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { users } = roleHasPermissionList;
  // console.log(roleHasPermissionList);

  const [actionId, setActionId] = useState('');
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [importShow, setImportShow] = useState(false);
  const [search, setSearch] = useState('');
  const [show, setShow] = useState(null);
  const [successData, setSuccessData] = useState({ disabled: true, data: [] });
  const [failedData, setFailedData] = useState({ disabled: true, data: [] });
  // const [filterList, setFilterList] = useState([]);

  let body = {
    start_point: 0,
    limit: 1000,
    search: '',
  };

  useEffect(() => {
    setSearch('');
    dispatch(GetAllUsers(body));
    dispatch(UserCloneStatus(null));
    dispatch(handleSingleUser());
  }, []);

  useEffect(() => {
    if (isConfirm) {
      dispatch(DeleteUser(actionId)).then(() => {
        dispatch(GetAllUsers(body));
        setIsConfirm(false);
        setOpenDelete(false);
        setSearch('');
      });
    }
  }, [isConfirm]);

  const handleSearch = (newValue) => {
    setSearch(newValue);
    // const newList = allusersList?.filter((user) => {
    //   if (search === "") {
    //     return user;
    //   } else if (user.name?.toLowerCase().includes(search?.toLowerCase())) {
    //     return user;
    //   } else if (user.phone?.toLowerCase().includes(search?.toLowerCase())) {
    //     return user;
    //   } else if (user.email?.toLowerCase().includes(search?.toLowerCase())) {
    //     return user;
    //   }
    // });
    // setFilterList(newList)
  };

  return (
    <>
      <Box sx={boxWrapper}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TitleWrapper>
              <HeadTitle>{`${t('users')} (${allusersList?.length})`}</HeadTitle>
              <Wrapper>
                {users?.add && (
                  <MuiSubmitBtn
                    text="new"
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
            <MuiTextField
              name="search"
              label={t('')}
              placeholder="Search by Name/Phone/Email"
              inputValue={search}
              changehandler={(newValue) => handleSearch(newValue)}
            />
          </Grid>
          <Grid item xs={12}>
            {allusersList?.length !== 0 ? (
              <MuiTable headlist={userTitles}>
                {allusersList
                  ?.filter((user) => {
                    if (search === '') {
                      return user;
                    } else if (user.name?.toLowerCase().includes(search?.toLowerCase())) {
                      return user;
                    } else if (user.phone?.toLowerCase().includes(search?.toLowerCase())) {
                      return user;
                    } else if (user.email?.toLowerCase().includes(search?.toLowerCase())) {
                      return user;
                    }
                  })
                  .map((item) => (
                    <TableRow hover key={item?.id}>
                      <TableCell
                        sx={{
                          ':hover': {
                            color: (t) => t.palette.primary.main,
                            cursor: 'pointer',
                          },
                        }}
                        onClick={() => {
                          if (item?.user_type !== 'Company') {
                            dispatch(UserCloneStatus(item?.id));
                            navigate(`/users/update/${item.id}`);
                          }
                        }}
                      >
                        {item?.name}
                      </TableCell>
                      {/* <TableCell>{item?.other_name}</TableCell> */}
                      <TableCell>{item?.email}</TableCell>
                      <TableCell>{item?.phone}</TableCell>
                      <TableCell>{item?.role}</TableCell>
                      <TableCell>{item?.user_type}</TableCell>
                      <TableCell>{item?.last_login}</TableCell>
                      <TableCell
                        sx={{
                          color: (t) =>
                            item?.factor_authentication === 'Active' ? 'green !important' : 'red !important',
                        }}
                      >
                        {item?.factor_authentication}
                      </TableCell>
                      <TableCell
                        sx={{
                          color: (t) => (item?.status === 'Active' ? 'green !important' : 'red !important'),
                        }}
                      >
                        {item?.status}
                      </TableCell>
                      <TableCell align="center" sx={{ width: '10rem' }}>
                        {users?.add && (
                          <ContentCopyIcon
                            sx={SvgIconStyle}
                            onClick={() => {
                              if (item?.user_type !== 'Company') {
                                dispatch(UserCloneStatus(item?.id));
                                navigate(`/users/create`);
                              }
                            }}
                          />
                        )}
                        {users?.edit && (
                          <BorderColorIcon
                            sx={SvgIconStyle}
                            onClick={() => {
                              if (item?.user_type !== 'Company') {
                                dispatch(UserCloneStatus(item?.id));
                                navigate(`/users/update/${item.id}`);
                              }
                            }}
                          />
                        )}
                        {users?.delete && (
                          <DeleteIcon
                            sx={SvgIconStyle}
                            onClick={() => {
                              if (item?.user_type !== 'Company') {
                                setActionId(item?.id);
                                setOpenDelete(true);
                              }
                            }}
                          />
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
              </MuiTable>
            ) : (
              <NoData value={t('users')} />
            )}
          </Grid>
        </Grid>
      </Box>
      {openDelete && (
        <MuiModal size="xs" isdelete={setIsConfirm} open={openDelete} close={() => setOpenDelete(false)}>
          <Typography align="center" fontSize={18}>
            {t('delete_confirmation_msg')}
          </Typography>
        </MuiModal>
      )}
      <DropDown ddWidth="7rem" control={show} setcontrol={setShow}>
        <MenuItem onClick={() => navigate('/users/roles')}>{t('Manage Roles')}</MenuItem>
        {/* <MenuItem onClick={() => setImportShow(true)} disabled>
          {t('Import')}
        </MenuItem> */}  
        <MenuItem
          onClick={async () => {
            // Flatten the array
            const flattenedArray =
              data &&
              data.length > 0 &&
              data.reduce((result, item) => {
                // Add speciality to the result array
                result.push([
                  item.nphies_code,
                  item.english_description,
                  item.arabic_description,
                  item.service_type,
                  item.classification_information?.name,
                  item.sub_classification_information?.name,
                  item.price,
                  item.max_discount,
                  item.max_discount_amount,
                  item.minmum_price,
                  item.discount,
                  item.discount_amount,
                  item.net_amount,
                  item.tax_information?.description,
                  'Number Of Session',
                  item.special_url,
                ]);

                return result;
              }, []);

            await handleDownloadXLSX(
              [
                [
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
                ],
                ...(flattenedArray || []),
              ],
              'ServiceList'
            );
          }}
        >
          Export
        </MenuItem>
      </DropDown>
      {importShow && (
        <ImportFileModel
          downloadFileName={'Users'}
          successData={successData}
          failedFileHeaderArr={['Nphies Code', 'English Description', 'Arabic Description', 'Message']}
          successFileHeaderArr={['Nphies Code', 'English Description', 'Arabic Description', 'Message']}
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
          name="services"
          type="inventory_classification"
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

            dispatch(ImportInventoryServices(finalObj)).then(({ payload: { data } }) => {
              if (data.success) {
                if (data?.success_data.length > 0) {
                  setSuccessData(() => {
                    return {
                      disabled: false,
                      data: data?.success_data?.map(
                        ({ nphies_code, english_description, arabic_description, message }) => [
                          nphies_code,
                          english_description,
                          arabic_description,
                          message,
                        ]
                      ),
                    };
                  });
                  dispatch(GetClassifications());
                }
                if (data?.error_data.length > 0) {
                  setFailedData(() => {
                    return {
                      disabled: false,
                      data: data?.error_data?.map(
                        ({ nphies_code, english_description, arabic_description, message }) => [
                          nphies_code,
                          english_description,
                          arabic_description,
                          message,
                        ]
                      ),
                    };
                  });
                }
              }
            });
          }}
        />
      )}
    </>
  );
};

export default Users;

const userTitles = [
  'first_name',
  // "other_name",
  'email',
  'contact',
  'role',
  'post_user',
  'last_login',
  '2fa',
  'status',
  'action',
];
