import React, { useEffect, useState } from 'react';
import { t } from 'i18next';
import { useSelector } from 'react-redux';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Paper,
  IconButton,
  Box,
  Typography,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import NoData from '../../../../../../components/ui/NoData';
import { accountTableStyle } from 'src/features/accounts/styles';
import CustomSwitch from 'src/components/form/CustomSwitch';
import MuiModal from 'src/components/ui/MuiModal';
import SettingsIcon from '@mui/icons-material/Settings';
import CustomTableColumnsDialog, { useForceUpdate } from 'src/components/ui/CustomTableColumnsDialog';

const InsuranceServiceArchivedTable = ({ type, formik }) => {
  const [actionIndex, setActionIndex] = useState(null);
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [open, setOpen] = useState(false);

  const forceUpdate = useForceUpdate();
  const { insuranceActiveServicesList } = useSelector((state) => state.InsuranceSlice);

  useEffect(() => {
    if (isConfirm) {
      const updatedRows = [...formik.values.rows];

      if (updatedRows.length === 1) {
        formik.setFieldValue('rows', []);
      } else {
        updatedRows.splice(actionIndex, 1);
        formik.setFieldValue('rows', updatedRows);
      }

      // Reset state variables
      setIsConfirm(false);
      setOpenDelete(false);
      setActionIndex(null);
    }
  }, [isConfirm]);

  const handleRemoveRow = (index) => {
    setActionIndex(index);
    setOpenDelete(true);
  };

  const columns = [
    { titleTable: 'Code', title: 'Code', value: 'code' },
    { titleTable: 'Naphis Code', title: 'Naphis Code', value: 'nafis_code' },
    { titleTable: 'Other C.', title: 'Other Code', value: 'other_code' },
    { titleTable: 'English Desc.', title: 'English Description', value: 'english_description' },
    { titleTable: 'Arabic Desc.', title: 'Arabic Description', value: 'arabic_description' },
    { titleTable: 'Service Type', title: 'Service Type', value: 'service_type' },
    { titleTable: 'Classification', title: 'Classification', value: 'classification' },
    { titleTable: 'Price', title: 'Price', value: 'price' },
    { titleTable: 'Discount Price', title: 'Discount Percentage', value: 'discount' },
    { titleTable: 'Discount Amount', title: 'Discount Amount', value: 'discount_amount' },
    { titleTable: 'Net Amount', title: 'Net Amount', value: 'net_amount' },
    { titleTable: 'Service Duration', title: 'Service Duration', value: 'service_duration' },
    { titleTable: 'Approval', title: 'Approval', value: 'approval' },
  ];

  if (!localStorage.getItem('insuranceServiceArchivedTable')) {
    localStorage.setItem(
      'insuranceServiceArchivedTable',
      JSON.stringify({
        code: true,
        nafis_code: true,
        other_code: true,
        english_description: true,
        arabic_description: true,
        service_type: true,
        classification: true,
        price: true,
        discount: true,
        discount_amount: true,
        service_duration: true,
        approval: true,
        net_amount: true,
      })
    );
  }

  const isShowColumn = (val) => {
    const obj = JSON.parse(localStorage.getItem('insuranceServiceArchivedTable'));
    return obj[val];
  };

  return (
    <>
      <Paper sx={accountTableStyle}>
        <TableContainer sx={{ maxHeight: 440, py: 1, mx: 0.5 }} size="small">
          <Table>
            <TableHead>
              <TableRow>
                {columns &&
                  columns.length > 0 &&
                  columns.map(({ titleTable, value }, i) =>
                    isShowColumn(value) ? <TableCell key={i}>{titleTable}</TableCell> : <></>
                  )}
                <TableCell align="center" width={20}>
                  <IconButton
                    onClick={() => {
                      setOpen(!open);
                    }}
                  >
                    <SettingsIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {formik?.values?.rows &&
                formik?.values?.rows?.length > 0 &&
                formik?.values?.rows?.map((row, index) => {
                  if (row.status === 'Archived')
                    return (
                      <TableRow hover key={index}>
                        {isShowColumn('code') && (
                          <TableCell
                            width={'18.75rem'}
                            style={{
                              width: '12.5rem',
                              padding: '.25em',
                              outline: `0.0625rem solid rgb(231, 231, 231)`,
                              borderLeft: '0.0625rem solid rgb(231, 231, 231)',
                            }}
                            textAlign={'center'}
                          >
                            <Typography sx={{ textAlign: 'center' }}> {row?.code || '-'}</Typography>
                          </TableCell>
                        )}
                        {isShowColumn('nafis_code') && (
                          <TableCell
                            width={'18.75rem'}
                            style={{
                              width: '12.5rem',
                              padding: '.25em',
                              outline: `0.0625rem solid rgb(231, 231, 231)`,
                            }}
                            textAlign={'center'}
                          >
                            <Typography sx={{ textAlign: 'center' }}>{row?.nafis_code || '-'}</Typography>
                          </TableCell>
                        )}
                        {isShowColumn('other_code') && (
                          <TableCell
                            width={'18.75rem'}
                            style={{
                              width: '12.5rem',
                              padding: '.25em',
                              outline: `0.0625rem solid rgb(231, 231, 231)`,
                            }}
                            textAlign={'center'}
                          >
                            <Typography sx={{ textAlign: 'center' }}>{row?.other_code || '-'}</Typography>
                          </TableCell>
                        )}
                        {isShowColumn('english_description') && (
                          <TableCell
                            width={'25rem'}
                            style={{
                              width: '25rem',
                              padding: '.25em',
                              outline:
                                formik.touched.rows?.[index]?.english_description &&
                                Boolean(formik.errors.rows?.[index]?.english_description)
                                  ? `0.0625rem solid #d32f2f`
                                  : `0.0625rem solid rgb(231, 231, 231)`,
                            }}
                            textAlign={'center'}
                          >
                            <Typography sx={{ textAlign: 'center' }}>{row?.english_description || '-'}</Typography>
                          </TableCell>
                        )}
                        {isShowColumn('arabic_description') && (
                          <TableCell
                            width={'25rem'}
                            style={{
                              width: '25rem',
                              padding: '.25em',
                              outline: `0.0625rem solid rgb(231, 231, 231)`,
                            }}
                            textAlign={'center'}
                          >
                            <Typography sx={{ textAlign: 'center' }}>{row?.arabic_description || '-'}</Typography>
                          </TableCell>
                        )}
                        {isShowColumn('service_type') && (
                          <TableCell
                            width={'18.75rem'}
                            style={{
                              width: '12.5rem',
                              padding: '.25em',
                              outline: `0.0625rem solid rgb(231, 231, 231)`,
                            }}
                            textAlign={'center'}
                          >
                            <Typography sx={{ textAlign: 'center' }}>{row?.service_type || '-'}</Typography>
                          </TableCell>
                        )}
                        {isShowColumn('classification') && (
                          <TableCell
                            width={'18.75rem'}
                            style={{
                              width: '12.5rem',
                              padding: '.25em',
                              outline: `0.0625rem solid rgb(231, 231, 231)`,
                            }}
                            textAlign={'center'}
                          >
                            <Typography sx={{ textAlign: 'center' }}> {row?.classification_id?.name || '-'}</Typography>
                          </TableCell>
                        )}
                        {isShowColumn('price') && (
                          <TableCell
                            width={'18.75rem'}
                            style={{
                              width: '12.5rem',
                              padding: '.25em',
                              outline: `0.0625rem solid rgb(231, 231, 231)`,
                            }}
                            textAlign={'center'}
                          >
                            <Typography sx={{ textAlign: 'center' }}>
                              {(row?.price && row?.price?.toString().replace(/(?<=\d)(?=(\d{3})+(\.\d+)?$)/g, ',')) ||
                                '-'}
                            </Typography>
                          </TableCell>
                        )}

                        {isShowColumn('discount') && (
                          <TableCell
                            width={'18.75rem'}
                            style={{
                              width: '12.5rem',
                              padding: '.25em',
                              outline: `0.0625rem solid rgb(231, 231, 231)`,
                            }}
                            textAlign={'center'}
                          >
                            <Typography sx={{ textAlign: 'center' }}>{row?.discount || '-'}</Typography>
                          </TableCell>
                        )}
                        {isShowColumn('discount_amount') && (
                          <TableCell
                            width={'18.75rem'}
                            style={{
                              width: '12.5rem',
                              padding: '.25em',
                              outline: `0.0625rem solid rgb(231, 231, 231)`,
                            }}
                            textAlign={'center'}
                          >
                            <Typography sx={{ textAlign: 'center' }}>
                              {(row?.discount_amount &&
                                row?.discount_amount?.toString().replace(/(?<=\d)(?=(\d{3})+(\.\d+)?$)/g, ',')) ||
                                '-'}
                            </Typography>
                          </TableCell>
                        )}
                        {isShowColumn('net_amount') && (
                          <TableCell
                            width={'18.75rem'}
                            style={{
                              width: '12.5rem',
                              padding: '.25em',
                              outline: `0.0625rem solid rgb(231, 231, 231)`,
                            }}
                            textAlign={'center'}
                          >
                            <Typography sx={{ textAlign: 'center' }}>
                              {' '}
                              {(row?.net_amount && row?.net_amount?.replace(/(?<=\d)(?=(\d{3})+(\.\d+)?$)/g, ',')) ||
                                '0'}
                            </Typography>
                          </TableCell>
                        )}
                        {isShowColumn('service_duration') && (
                          <TableCell
                            width={'18.75rem'}
                            style={{
                              width: '12.5rem',
                              padding: '.25em',
                              outline: `0.0625rem solid rgb(231, 231, 231)`,
                            }}
                            textAlign={'center'}
                          >
                            <Typography sx={{ textAlign: 'center' }}>{row?.service_duration || '-'}</Typography>
                          </TableCell>
                        )}
                        {isShowColumn('approval') && (
                          <TableCell
                            width={'6.25rem'}
                            style={{
                              width: '6.25rem',
                              padding: '.25em',
                              outline: `0.0625rem solid rgb(231, 231, 231)`,
                              display: 'flex',
                            }}
                            textAlign={'center'}
                          >
                            <Box sx={{ m: 'auto', pt: '.3rem' }}>
                              <CustomSwitch
                                value={row?.approval_status === 'Yes' ? true : false}
                                onChange={() =>
                                  formik.setFieldValue(
                                    `rows[${index}].approval_status`,
                                    row?.approval_status === 'Yes' ? 'No' : 'Yes'
                                  )
                                }
                              />
                            </Box>
                          </TableCell>
                        )}
                        {/* Continue adding cells for the remaining fields */}
                        <TableCell
                          style={{
                            padding: '.25em',
                            outline: `0.0625rem solid rgb(231, 231, 231)`,
                            borderRight: '0.0625rem solid rgb(231, 231, 231)',
                          }}
                          textAlign={'center'}
                        >
                          <Box sx={{ display: 'flex' }}>
                            <IconButton sx={{ m: 'auto' }} onClick={() => handleRemoveRow(index)}>
                              <DeleteIcon />
                            </IconButton>
                          </Box>
                        </TableCell>
                      </TableRow>
                    );
                })}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
      {insuranceActiveServicesList?.length !== 0 ? (
        <>
          {/* <MuiTable headlist={serviceTitles}>
            {insuranceActiveServicesList?.map((item, index) => (
              <TableRow key={item?.id}>
                <TableCell>{item?.service_code}</TableCell>
                <TableCell>
                  <TableTextField
                    value={item?.other_code}
                    size="small"
                    onChange={(e) => {
                      dispatch(
                        HandleInsuranceActiveServicesList({
                          check: 'other_code',
                          newValue: e.target.value,
                          index,
                        })
                      );
                    }}
                  />
                </TableCell>
                <TableCell>{item?.service_description_english}</TableCell>
                <TableCell>{item?.service_type}</TableCell>
                <TableCell>{item?.classification}</TableCell>
                <TableCell>
                  <TableTextField
                    size="small"
                    value={item?.price}
                    onChange={(e) => {
                      dispatch(
                        HandleInsuranceActiveServicesList({
                          check: 'price',
                          newValue: e.target.value,
                          index,
                        })
                      );
                      dispatch(
                        HandleInsuranceActiveServicesList({
                          check: 'discount_amount',
                          newValue: (item?.discount / 100) * e.target.value,
                          index,
                        })
                      );
                    }}
                  />
                </TableCell>
                <TableCell>
                  <TableTextField
                    size="small"
                    value={item?.discount_amount}
                    onChange={(e) => {
                      dispatch(
                        HandleInsuranceActiveServicesList({
                          check: 'discount_amount',
                          newValue: e.target.value,
                          index,
                        })
                      );
                      dispatch(
                        HandleInsuranceActiveServicesList({
                          check: 'discount',
                          newValue: (e.target.value / item?.price) * 100,
                          index,
                        })
                      );
                    }}
                  />
                </TableCell>
                <TableCell>
                  <TableTextField
                    size="small"
                    value={item?.discount}
                    onChange={(e) => {
                      dispatch(
                        HandleInsuranceActiveServicesList({
                          check: 'discount',
                          newValue: e.target.value,
                          index,
                        })
                      );
                      dispatch(
                        HandleInsuranceActiveServicesList({
                          check: 'discount_amount',
                          newValue: (e.target.value / 100) * item?.price,
                          index,
                        })
                      );
                    }}
                  />
                </TableCell>
                <TableCell
                  sx={{
                    color: (t) => (item?.approval ? t.palette.success.light : t.palette.error.main),
                    fontWeight: 'bold',
                  }}
                >
                  {item?.approval ? 'Yes' : 'No'}
                </TableCell>
                <TableCell align="center">
                  <MuiIcon
                    statusImage={
                      <DeleteIcon
                        onClick={() => {
                          dispatch(
                            HandleInsuranceActiveServicesList({
                              check: 'delete',
                              actionId: item?.id,
                            })
                          );
                        }}
                      />
                    }
                  />
                </TableCell>
              </TableRow>
            ))}
          </MuiTable> */}
          {/* <MuiPagination
              page={page1}
              rowsPerPage={rowsPerPage1}
              setPage={setPage1}
              setRowsPerPage={setRowsPerPage1}
            label={t("services_per_page")}
            count={insuranceActiveServicesList?.length}
          /> */}
        </>
      ) : (
        <NoData value={t('active_insurance_services')} />
      )}

      {open && (
        <CustomTableColumnsDialog
          {...{
            columns,
            setOpen,
            open,
            localStorageTblName: 'insuranceServiceArchivedTable',
            handleColumn: () => forceUpdate(),
          }}
        />
      )}
      {openDelete && (
        <MuiModal size="xs" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
          <Typography align="center">{t('delete_confirmation_msg')}</Typography>
        </MuiModal>
      )}
    </>
  );
};

export default InsuranceServiceArchivedTable;
