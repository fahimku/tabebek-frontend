import React, { useState, useEffect } from 'react';
import {
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
  Autocomplete,
  Grid,
  FormControlLabel,
  Checkbox,
} from '@mui/material';
import { customInput, customTable, iconStyle, tableCellIcons } from '../profile.style';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import FlipCameraAndroidIcon from '@mui/icons-material/FlipCameraAndroid';
import Paper from '@mui/material/Paper';
import { useDispatch, useSelector } from 'react-redux';
import { AddTaxApplied, DeleteTaxApplied, GetTaxApplied, UpdateTaxApplied } from '../config/CompanyProfileApi';
import BorderColorIcon from '@mui/icons-material/BorderColor';
import DeleteIcon from '@mui/icons-material/Delete';
import { toast } from 'react-toastify';
import MuiModal from '../../../components/ui/MuiModal';
import NoData from '../../../components/ui/NoData';
import { t } from 'i18next';
import MuiPagination from '../../../components/form/MuiPagination';
import PermissionsGate from '../../../routes/permissions/PermissionsGate';
import { HeadTitle, TitleWrapper } from '../../../services/shared/sharedStyle';
import { country_list } from 'src/services/shared/SharedObjects';
import { onMessageListener } from 'src/fireBase/FireBaseConfig';

const AddTax = () => {
  const dispatch = useDispatch();
  const { taxAppliedList } = useSelector((state) => state.CompanyProfileSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { taxes } = roleHasPermissionList;

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [taxMode, setTaxMode] = useState(null);
  const [actionId, setActionId] = useState('');
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [addTaxObj, setAddTaxObj] = useState({
    precentage: '',
    description: '',
    exclude_nationality: [],
    account_type: '',
    is_inclusive: false,
  });

  const body = {
    start_point: page,
    limit: rowsPerPage,
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    /^\s/.test(value)
      ? (value = '')
      : name === 'precentage'
      ? value <= 100
        ? setAddTaxObj({ ...addTaxObj, [name]: value })
        : toast.warning('please enter with in 100 percent tax number')
      : setAddTaxObj({ ...addTaxObj, [name]: value });
  };

  // useEffect(() => {
  //   if (notification?.title) {
  //     notify();
  //   }
  // }, [notification]);

  // requestForToken();

  // onMessageListener()
  //   .then((payload) => {
  //     if (payload?.notification) {
  //       dispatch(GetTaxApplied(body));
  //     }
  //   })
  //   .catch((err) => console.log('failed: ', err));

  useEffect(() => {
    dispatch(GetTaxApplied(body));
  }, [page, rowsPerPage]);

  useEffect(() => {
    if (isConfirm) {
      dispatch(DeleteTaxApplied(actionId)).then(() => {
        dispatch(GetTaxApplied(body));
        setAddTaxObj({
          precentage: '',
          description: '',
          exclude_nationality: [],
          account_type: '',
        });
        setIsConfirm(false);
        setOpenDelete(false);
      });
    }
  }, [isConfirm]);

  const handleTax = () => {
    if (addTaxObj.precentage !== '' && addTaxObj.description !== '' && addTaxObj.account_type !== '') {
      if (taxMode !== null) {
        dispatch(
          UpdateTaxApplied({
            taxMode,
            addTaxObj,
          })
        ).then(() => {
          dispatch(GetTaxApplied(body));
          setAddTaxObj({
            precentage: '',
            description: '',
            exclude_nationality: [],
            account_type: '',
            is_inclusive: false,
          });
          setTaxMode(null);
        });
      } else {
        dispatch(AddTaxApplied(addTaxObj)).then(() => {
          setAddTaxObj({
            precentage: '',
            description: '',
            exclude_nationality: [],
            account_type: '',
            is_inclusive: false,
          });
          dispatch(GetTaxApplied(body));
          setTaxMode(null);
        });
      }
    } else {
      toast.warning('please fill all fields');
    }
  };

  const handleUpdateTax = (taxItem) => {
    setAddTaxObj({
      precentage: taxItem?.precentage,
      description: taxItem?.description,
      exclude_nationality: taxItem?.exclude_nationality_object,
      account_type: taxItem?.account_type,
      is_inclusive: taxItem?.is_inclusive,
    });
    setTaxMode(taxItem?.id);
  };

  // const handleChangePage = (event, newPage) => {
  //   setPage(newPage);
  //   const body1 = {
  //     start_point: newPage,
  //     limit: rowsPerPage,
  //   };
  //   dispatch(GetTaxApplied(body1));
  // };

  // const handleChangeRowsPerPage = (event) => {
  //   setRowsPerPage(parseInt(event.target.value));
  //   setPage(0);
  //   const body1 = {
  //     start_point: page,
  //     limit: parseInt(event.target.value),
  //   };
  //   dispatch(GetTaxApplied(body1));
  // };

  return (
    <>
      <TitleWrapper>
        <HeadTitle>tax</HeadTitle>
      </TitleWrapper>
      <PermissionsGate access={taxes?.edit || taxes?.add}>
        <Grid container spacing={2} marginBottom>
          <Grid item xs={12} md={3}>
            <TextField
              fullWidth
              focused
              sx={customInput}
              label={t('tax_description')}
              variant="outlined"
              size="small"
              name="description"
              value={addTaxObj.description}
              onChange={handleChange}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <TextField
              fullWidth
              focused
              inputProps={{ inputMode: 'numeric', pattern: '[0-9]*' }}
              sx={customInput}
              label={t('tax_percentage')}
              variant="outlined"
              size="small"
              name="precentage"
              value={addTaxObj.precentage}
              onChange={handleChange}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <FormControl sx={customInput} focused fullWidth>
              <InputLabel id="account">{t('account')}</InputLabel>
              <Select
                labelId="account"
                label={t('account')}
                size="small"
                name="account_type"
                defaultValue={addTaxObj.account_type | ''}
                value={addTaxObj.account_type}
                onChange={handleChange}
              >
                <MenuItem value={20}>Twenty</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={3}>
            <Autocomplete
              multiple
              name="exclude_nationality"
              label={t('exclude_nationality')}
              size="small"
              filterSelectedOptions
              getOptionLabel={(option) => option?.label || ''}
              sx={customInput}
              options={country_list}
              defaultValue={addTaxObj?.exclude_nationality || []}
              value={addTaxObj.exclude_nationality || []}
              onChange={(e, value) => {
                setAddTaxObj({
                  ...addTaxObj,
                  exclude_nationality: value,
                });
              }}
              renderInput={(params) => (
                <TextField
                  {...params}
                  focused
                  label={t('exclude_nationality')}
                  inputProps={{
                    ...params.inputProps,
                    autoComplete: 'new-password',
                  }}
                />
              )}
            />
          </Grid>
          <Grid item xs={12} md={2}>
            <FormControlLabel
              label={t('is_inclusive')}
              control={
                <Checkbox
                  size="sm"
                  checked={addTaxObj.is_inclusive || false}
                  onChange={(e) =>
                    setAddTaxObj({
                      ...addTaxObj,
                      is_inclusive: e.target.checked,
                    })
                  }
                />
              }
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <Button
              variant="contained"
              size="small"
              sx={{
                fontSize: '12px',
                height: '40px',
                marginRight: { xs: '0', md: '1rem' },
                width: { xs: '100%', md: '8rem' },
                float: 'left',
              }}
              onClick={handleTax}
            >
              {taxMode ? t('update') : t('save')}
            </Button>
            <Button
              variant="contained"
              sx={{
                fontSize: '12px',
                height: '40px',
                width: { xs: '100%', md: '8rem' },
                float: 'left',
                backgroundColor: '#FF706F',
              }}
              endIcon={<FlipCameraAndroidIcon />}
              onClick={() => {
                setAddTaxObj({
                  precentage: '',
                  description: '',
                  exclude_nationality: '',
                  account_type: '',
                });
                setTaxMode(null);
              }}
            >
              {t('reset')}
            </Button>
          </Grid>
        </Grid>
      </PermissionsGate>
      <PermissionsGate access={taxes?.view}>
        {taxAppliedList?.total_rows !== 0 ? (
          <>
            <TableContainer sx={customTable} component={Paper}>
              <Table aria-label="simple table">
                <TableHead>
                  <TableRow>
                    <TableCell>{t('tax_description')}</TableCell>
                    <TableCell>{t('tax_percentage')}</TableCell>
                    <TableCell>{t('account')}</TableCell>
                    <TableCell>{t('exclude_nationality')}</TableCell>
                    <TableCell align="center">{t('action')}</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {taxAppliedList?.data?.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>{item.description}</TableCell>
                      <TableCell>{`${item.precentage}%`}</TableCell>
                      <TableCell>{item.account_type}</TableCell>
                      <TableCell>{item.exclude_nationality}</TableCell>
                      {/* {item.exclude_nationality?.map((exValue) => (
                        <TableCell key={exValue?.value}>
                          {exValue?.label}
                        </TableCell>
                      ))} */}
                      <TableCell sx={tableCellIcons}>
                        {taxes?.delete && (
                          <DeleteIcon
                            sx={iconStyle}
                            onClick={() => {
                              setActionId(item.id);
                              setOpenDelete(true);
                            }}
                          />
                        )}
                        {taxes?.edit && <BorderColorIcon sx={iconStyle} onClick={() => handleUpdateTax(item)} />}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
            <MuiPagination
              page={page}
              rowsPerPage={rowsPerPage}
              setPage={setPage}
              setRowsPerPage={setRowsPerPage}
              label={t('documents_per_page')}
              count={taxAppliedList?.total_rows}
            />
          </>
        ) : (
          <NoData value={t('taxes')} />
        )}
      </PermissionsGate>
      {openDelete && (
        <MuiModal open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
          <Typography align="center">{t('delete_confirmation_msg')}</Typography>
        </MuiModal>
      )}
    </>
    // </PermissionsGate>
  );
};

export default AddTax;
