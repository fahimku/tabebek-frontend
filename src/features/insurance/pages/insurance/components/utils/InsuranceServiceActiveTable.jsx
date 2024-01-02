import React from 'react';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Paper,
  Autocomplete,
  IconButton,
  Box,
} from '@mui/material';
import { useForm } from 'react-hook-form';
import DeleteIcon from '@mui/icons-material/Delete';
import MuiIcon from '../../../../../../components/ui/MuiIcon';
import MuiTable from '../../../../../../components/ui/MuiTable';
// import MuiPagination from "../../../../../../components/form/MuiPagination";
import NoData from '../../../../../../components/ui/NoData';
import { HandleInsuranceActiveServicesList } from '../../config/InsuranceSlice';
import { TableTextField } from '../../../../../Inventory/styles';
import { accountTableStyle } from 'src/features/accounts/styles';
import CustomSwitch from 'src/components/form/CustomSwitch';

const InsuranceServiceActiveTable = ({ type, formik }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const { insuranceActiveServicesList } = useSelector((state) => state.InsuranceSlice);
  //   console.log(insuranceActiveServicesList);
  //{
  //   code: '',
  //   nafis_code: '',
  //   other_code: '', // Default code to show
  //   english_description: '', // Editable
  //   arabic_description: '', // Editable
  //   type: '', // Service type
  //   classification_id: '', // Classification
  //   price: '', // Editable
  //   discount_percentage: '', // Editable, depends on maxDiscount          discountAmount: '', // Editable
  //   service_duration: '', // Editable, in time format
  //   approval: false, // Custom switch, yes/no option
  // }

  return (
    <>
      <Paper sx={accountTableStyle}>
        <TableContainer sx={{ maxHeight: 440, py: 1, mx: 0.5 }} size="small">
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Code</TableCell>
                <TableCell>Nafis Code</TableCell>
                <TableCell>Other Code</TableCell>
                <TableCell>English Description</TableCell>
                <TableCell>Arabic Description</TableCell>
                <TableCell>Service Type</TableCell>
                <TableCell>Classification</TableCell>
                <TableCell>Price</TableCell>
                <TableCell>Discount Percentage</TableCell>
                <TableCell>Discount Amount</TableCell>
                <TableCell>Service Duration</TableCell>
                <TableCell>Approval</TableCell>
                <TableCell>Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {formik.values.rows.map((row, index) => (
                <TableRow hover key={index}>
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
                    {' '}
                    {formik?.values?.code || '-'}
                  </TableCell>
                  <TableCell
                    width={'18.75rem'}
                    style={{
                      width: '12.5rem',
                      padding: '.25em',
                      outline: `0.0625rem solid rgb(231, 231, 231)`,
                    }}
                    textAlign={'center'}
                  >
                    {' '}
                    {formik?.values?.nafis_code || '-'}
                  </TableCell>
                  <TableCell
                    width={'18.75rem'}
                    style={{
                      width: '12.5rem',
                      padding: '.25em',
                      outline:
                        formik.touched.rows?.[index]?.other_code && Boolean(formik.errors.rows?.[index]?.other_code)
                          ? `0.0625rem solid #d32f2f`
                          : `0.0625rem solid rgb(231, 231, 231)`,
                    }}
                    textAlign={'center'}
                  >
                    <TextField
                      name={`rows[${index}].other_code`}
                      sx={{
                        fieldset: {
                          border: 'none',
                        },
                      }}
                      variant="outlined"
                      fullWidth
                      size="small"
                      type="text"
                      value={row?.qty}
                      onChange={(e) => {
                        e.target.value = e.target.value.replace(/[^0-9.]/g, '');
                        formik.setFieldValue(`rows[${index}].other_code`, e.target.value);
                      }}
                    />
                  </TableCell>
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
                    <TextField
                      name={`rows[${index}].english_description`}
                      sx={{
                        fieldset: {
                          border: 'none',
                        },
                      }}
                      variant="outlined"
                      fullWidth
                      size="small"
                      type="text"
                      value={row?.qty}
                      onChange={(e) => {
                        formik.setFieldValue(`rows[${index}].english_description`, e.target.value);
                      }}
                    />
                  </TableCell>
                  <TableCell
                    width={'25rem'}
                    style={{
                      width: '25rem',
                      padding: '.25em',
                      outline:
                        formik.touched.rows?.[index]?.arabic_description &&
                        Boolean(formik.errors.rows?.[index]?.arabic_description)
                          ? `0.0625rem solid #d32f2f`
                          : `0.0625rem solid rgb(231, 231, 231)`,
                    }}
                    textAlign={'center'}
                  >
                    <TextField
                      name={`rows[${index}].arabic_description`}
                      sx={{
                        fieldset: {
                          border: 'none',
                        },
                      }}
                      variant="outlined"
                      fullWidth
                      size="small"
                      type="text"
                      value={row?.arabic_description}
                      onChange={(e) => {
                        formik.setFieldValue(`rows[${index}].arabic_description`, e.target.value);
                      }}
                    />
                  </TableCell>
                  <TableCell
                    width={'18.75rem'}
                    style={{
                      width: '12.5rem',
                      padding: '.25em',
                      outline: `0.0625rem solid rgb(231, 231, 231)`,
                    }}
                    textAlign={'center'}
                  >
                    {/* {row?.service_duration || '-'} */}
                    service type
                  </TableCell>
                  <TableCell
                    width={'18.75rem'}
                    style={{
                      width: '12.5rem',
                      padding: '.25em',
                      outline: `0.0625rem solid rgb(231, 231, 231)`,
                    }}
                    textAlign={'center'}
                  >
                    {row.classification_information?.name || '-'}
                  </TableCell>
                  <TableCell
                    width={'18.75rem'}
                    style={{
                      width: '12.5rem',
                      padding: '.25em',
                      outline:
                        formik.touched.rows?.[index]?.price && Boolean(formik.errors.rows?.[index]?.price)
                          ? `0.0625rem solid #d32f2f`
                          : `0.0625rem solid rgb(231, 231, 231)`,
                    }}
                    textAlign={'center'}
                  >
                    <TextField
                      name={`rows[${index}].price`}
                      sx={{
                        direction: 'rtl',
                        fieldset: {
                          border: 'none',
                        },
                      }}
                      variant="outlined"
                      fullWidth
                      size="small"
                      type="text"
                      value={row.price.replace(/(?<=\d)(?=(\d{3})+(\.\d+)?$)/g, ',')}
                      onChange={(e) => {
                        e.target.value = e.target.value.replace(/[^0-9.]/g, '');
                        formik.setFieldValue(`rows[${index}].price`, e.target.value);
                      }}
                      error={formik.touched.rows?.[index]?.price && Boolean(formik.errors.rows?.[index]?.price)}
                    />
                  </TableCell>
                  <TableCell
                    width={'18.75rem'}
                    style={{
                      width: '12.5rem',
                      padding: '.25em',
                      outline:
                        formik.touched.rows?.[index]?.discount_percentage &&
                        Boolean(formik.errors.rows?.[index]?.discount_percentage)
                          ? `0.0625rem solid #d32f2f`
                          : `0.0625rem solid rgb(231, 231, 231)`,
                    }}
                    textAlign={'center'}
                  >
                    <TextField
                      name={`rows[${index}].discount_percentage`}
                      sx={{
                        direction: 'rtl',
                        fieldset: {
                          border: 'none',
                        },
                      }}
                      variant="outlined"
                      fullWidth
                      size="small"
                      type="text"
                      value={row.discount_percentage.replace(/(?<=\d)(?=(\d{3})+(\.\d+)?$)/g, ',')}
                      onChange={(e) => {
                        e.target.value = e.target.value.replace(/[^0-9.]/g, '');
                        formik.setFieldValue(`rows[${index}].discount_percentage`, e.target.value);
                      }}
                      error={
                        formik.touched.rows?.[index]?.discount_percentage &&
                        Boolean(formik.errors.rows?.[index]?.discount_percentage)
                      }
                    />
                  </TableCell>
                  <TableCell
                    width={'18.75rem'}
                    style={{
                      width: '12.5rem',
                      padding: '.25em',
                      outline:
                        formik.touched.rows?.[index]?.discount_amount &&
                        Boolean(formik.errors.rows?.[index]?.discount_amount)
                          ? `0.0625rem solid #d32f2f`
                          : `0.0625rem solid rgb(231, 231, 231)`,
                    }}
                    textAlign={'center'}
                  >
                    <TextField
                      name={`rows[${index}].discount_amount`}
                      sx={{
                        direction: 'rtl',
                        fieldset: {
                          border: 'none',
                        },
                      }}
                      variant="outlined"
                      fullWidth
                      size="small"
                      type="text"
                      value={row.discount_amount.replace(/(?<=\d)(?=(\d{3})+(\.\d+)?$)/g, ',')}
                      onChange={(e) => {
                        e.target.value = e.target.value.replace(/[^0-9.]/g, '');
                        formik.setFieldValue(`rows[${index}].discount_amount`, e.target.value);
                      }}
                      error={
                        formik.touched.rows?.[index]?.discount_amount &&
                        Boolean(formik.errors.rows?.[index]?.discount_amount)
                      }
                    />
                  </TableCell>
                  <TableCell
                    width={'18.75rem'}
                    style={{
                      width: '12.5rem',
                      padding: '.25em',
                      outline:
                        formik.touched.rows?.[index]?.service_duration &&
                        Boolean(formik.errors.rows?.[index]?.service_duration)
                          ? `0.0625rem solid #d32f2f`
                          : `0.0625rem solid rgb(231, 231, 231)`,
                    }}
                    textAlign={'center'}
                  >
                    <TextField
                      name={`rows[${index}].service_duration`}
                      sx={{
                        direction: 'rtl',
                        fieldset: {
                          border: 'none',
                        },
                      }}
                      variant="outlined"
                      fullWidth
                      size="small"
                      type="text"
                      value={row.service_duration}
                      onChange={(e) => {
                        formik.setFieldValue(`rows[${index}].service_duration`, e.target.value);
                      }}
                      error={
                        formik.touched.rows?.[index]?.service_duration &&
                        Boolean(formik.errors.rows?.[index]?.service_duration)
                      }
                    />
                  </TableCell>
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
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
      {insuranceActiveServicesList?.length !== 0 ? (
        <>
          <MuiTable headlist={serviceTitles}>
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
          </MuiTable>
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
    </>
  );
};

export default InsuranceServiceActiveTable;

const serviceTitles = [
  'code',
  'other_code',
  'description',
  'type',
  'classification',
  'price',
  'discount_amount',
  'discoun%',
  'approval',
  'action',
];
