import React, { useEffect, useState } from 'react';
import { t } from 'i18next';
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
  Tooltip,
} from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';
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

  useEffect(() => {
    if (isConfirm) {
      const updatedRows = [...formik?.values?.rows];

      updatedRows[actionIndex].status = 'Active';
      formik.setFieldValue('rows', updatedRows);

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
    { titleTable: 'Other Code', title: 'Other Code', value: 'other_code' },
    { titleTable: 'English Description', title: 'English Description', value: 'english_description' },
    { titleTable: 'Arabic Description', title: 'Arabic Description', value: 'arabic_description' },
    { titleTable: 'Service Type', title: 'Service Type', value: 'service_type' },
    { titleTable: 'Classification', title: 'Classification', value: 'classification' },
    { titleTable: 'Price', title: 'Price', value: 'price' },
    { titleTable: 'Discount', title: 'Discount Percentage', value: 'discount' },
    { titleTable: 'Discount Amount', title: 'Discount Amount', value: 'discount_amount' },
    { titleTable: 'Max Discount', title: 'Max Discount', value: 'max_discount' },
    { titleTable: 'Max Discount Amount', title: 'Max Discount Amount', value: 'max_discount_amount' },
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
        max_discount_amount: true,
        max_discount: true,
      })
    );
  }

  const isShowColumn = (val) => {
    const obj = JSON.parse(localStorage.getItem('insuranceServiceArchivedTable'));
    return obj[val];
  };

  const styleElps = {
    p: '.25rem',
    display: '-webkit-box',
    WebkitBoxOrient: 'vertical',
    WebkitLineClamp: '2',
    overflow: 'hidden',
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
                            <Typography sx={{ textAlign: 'center', ...styleElps }}> {row?.code || '-'}</Typography>
                          </TableCell>
                        )}
                        {isShowColumn('nafis_code') && (
                          <TableCell
                            style={{
                              padding: '.25em',
                              outline: `0.0625rem solid rgb(231, 231, 231)`,
                            }}
                            textAlign={'center'}
                          >
                            <Tooltip title={row?.nafis_code || '-'} arrow>
                              <Typography
                                sx={{
                                  width: '9.375rem',
                                  p: '.25rem',
                                  ...styleElps,
                                }}
                              >
                                {row?.nafis_code || '-'}
                              </Typography>
                            </Tooltip>
                          </TableCell>
                        )}
                        {isShowColumn('other_code') && (
                          <TableCell
                            style={{
                              padding: '.25em',
                              outline: `0.0625rem solid rgb(231, 231, 231)`,
                            }}
                            textAlign={'center'}
                          >
                            <Typography
                              sx={{
                                textAlign: 'center',
                                width: '9.375rem',
                                p: '.25rem',
                                ...styleElps,
                              }}
                            >
                              {row?.other_code || '-'}
                            </Typography>
                          </TableCell>
                        )}
                        {isShowColumn('english_description') && (
                          <TableCell
                            style={{
                              padding: '.25em',
                              outline:
                                formik.touched.rows?.[index]?.english_description &&
                                Boolean(formik.errors.rows?.[index]?.english_description)
                                  ? `0.0625rem solid #d32f2f`
                                  : `0.0625rem solid rgb(231, 231, 231)`,
                            }}
                            textAlign={'center'}
                          >
                            <Typography sx={{ textAlign: 'center', width: '9.375rem', ...styleElps }}>
                              {row?.english_description || '-'}
                            </Typography>
                          </TableCell>
                        )}
                        {isShowColumn('arabic_description') && (
                          <TableCell
                            style={{
                              padding: '.25em',
                              outline: `0.0625rem solid rgb(231, 231, 231)`,
                            }}
                            textAlign={'center'}
                          >
                            <Typography sx={{ textAlign: 'center', width: '9.375rem', ...styleElps }}>
                              {row?.arabic_description || '-'}
                            </Typography>
                          </TableCell>
                        )}
                        {isShowColumn('service_type') && (
                          <TableCell
                            style={{
                              padding: '.25em',
                              outline: `0.0625rem solid rgb(231, 231, 231)`,
                            }}
                            textAlign={'center'}
                          >
                            <Typography sx={{ width: '9.375rem', textAlign: 'center', ...styleElps }}>
                              {row?.service_type || '-'}
                            </Typography>
                          </TableCell>
                        )}
                        {isShowColumn('classification') && (
                          <TableCell
                            style={{
                              padding: '.25em',
                              outline: `0.0625rem solid rgb(231, 231, 231)`,
                            }}
                            textAlign={'center'}
                          >
                            <Typography sx={{ width: '9.375rem', textAlign: 'center', ...styleElps }}>
                              {row?.classification_id?.name || '-'}
                            </Typography>
                          </TableCell>
                        )}
                        {isShowColumn('price') && (
                          <TableCell
                            style={{
                              padding: '.25em',
                              outline: `0.0625rem solid rgb(231, 231, 231)`,
                            }}
                            textAlign={'center'}
                          >
                            <Typography sx={{ width: '5rem', textAlign: 'center', ...styleElps }}>
                              {(row?.price && row?.price?.toString().replace(/(?<=\d)(?=(\d{3})+(\.\d+)?$)/g, ',')) ||
                                '-'}
                            </Typography>
                          </TableCell>
                        )}

                        {isShowColumn('discount') && (
                          <TableCell
                            style={{
                              padding: '.25em',
                              outline: `0.0625rem solid rgb(231, 231, 231)`,
                            }}
                            textAlign={'center'}
                          >
                            <Typography sx={{ width: '5rem', textAlign: 'center', ...styleElps }}>
                              {row?.discount || '-'}
                            </Typography>
                          </TableCell>
                        )}
                        {isShowColumn('discount_amount') && (
                          <TableCell
                            style={{
                              padding: '.25em',
                              outline: `0.0625rem solid rgb(231, 231, 231)`,
                            }}
                            textAlign={'center'}
                          >
                            <Typography sx={{ width: '5rem', textAlign: 'center', ...styleElps }}>
                              {(row?.discount_amount &&
                                row?.discount_amount?.toString().replace(/(?<=\d)(?=(\d{3})+(\.\d+)?$)/g, ',')) ||
                                '-'}
                            </Typography>
                          </TableCell>
                        )}

                        {isShowColumn('max_discount') && (
                          <TableCell
                            style={{
                              padding: '.25em',
                              outline: `0.0625rem solid rgb(231, 231, 231)`,
                            }}
                            textAlign={'center'}
                          >
                            <Typography sx={{ width: '5rem', textAlign: 'center', ...styleElps }}>
                              {row?.max_discount || '-'}
                            </Typography>
                          </TableCell>
                        )}
                        {isShowColumn('max_discount_amount') && (
                          <TableCell
                            style={{
                              padding: '.25em',
                              outline: `0.0625rem solid rgb(231, 231, 231)`,
                            }}
                            textAlign={'center'}
                          >
                            <Typography sx={{ width: '6.25rem', textAlign: 'center', ...styleElps }}>
                              {row?.max_discount_amount || '-'}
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
                              {(row?.net_amount &&
                                row?.net_amount?.toString()?.replace(/(?<=\d)(?=(\d{3})+(\.\d+)?$)/g, ',')) ||
                                '0'}
                            </Typography>
                          </TableCell>
                        )}
                        {isShowColumn('service_duration') && (
                          <TableCell
                            style={{
                              padding: '.25em',
                              outline: `0.0625rem solid rgb(231, 231, 231)`,
                            }}
                            textAlign={'center'}
                          >
                            <Typography sx={{ width: '6.25rem', textAlign: 'center', ...styleElps }}>
                              {row?.service_duration || '-'}
                            </Typography>
                          </TableCell>
                        )}
                        {isShowColumn('approval') && (
                          <TableCell
                            width={'6.25rem'}
                            style={{
                              width: '6.25rem',

                              outline: `0.0625rem solid rgb(231, 231, 231)`,
                            }}
                            textAlign={'center'}
                          >
                            <CustomSwitch
                              disabled
                              value={row?.approval_status === 'Yes' ? true : false}
                              onChange={() =>
                                formik.setFieldValue(
                                  `rows[${index}].approval_status`,
                                  row?.approval_status === 'Yes' ? 'No' : 'Yes'
                                )
                              }
                            />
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
                              <RefreshIcon />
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

      {!formik?.values?.rows ||
        formik?.values?.rows?.length === 0 ||
        (formik?.values?.rows.filter(({ status }) => status !== 'Active').length === 0 && (
          <Box pb={1}>
            <NoData value={t('archive_insurance_services')} />
          </Box>
        ))}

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
        <MuiModal
          size="xs"
          text2="Restore"
          open={openDelete}
          close={() => setOpenDelete(false)}
          isdelete={setIsConfirm}
        >
          <Typography align="center">{t('Are you sure to reactive this servise ?')}</Typography>
        </MuiModal>
      )}
    </>
  );
};

export default InsuranceServiceArchivedTable;
