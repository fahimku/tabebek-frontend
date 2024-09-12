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
  MenuItem,
  FormControl,
  Select,
  InputLabel,
  TextField,
  Paper,
  IconButton,
  Box,
  Typography,
  Tooltip,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import NoData from '../../../../../../components/ui/NoData';
import { accountTableStyle } from 'src/features/accounts/styles';
import CustomSwitch from 'src/components/form/CustomSwitch';
import MuiModal from 'src/components/ui/MuiModal';
import SettingsIcon from '@mui/icons-material/Settings';
import CustomTableColumnsDialog, { useForceUpdate } from 'src/components/ui/CustomTableColumnsDialog';
import { StyledDataTable, tableInputStyle, TableInputWrapper } from 'src/services/shared/sharedStyle';
import MuiTextField from 'src/components/form/MuiTextField';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { useDispatch } from 'react-redux';
import { handlePayersSelectedServices } from '../../config/InsuranceSlice';
import MuiSelect from 'src/components/form/MuiSelect';
import { getDiscountAmount, getFixedAmount } from 'src/constants/helper';
import { toast } from 'react-toastify';

const InsuranceServiceActiveTable = () => {
  const [actionIndex, setActionIndex] = useState(null);
  const [openDelete, setOpenDelete] = useState(false);
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const [isConfirm, setIsConfirm] = useState(false);
  const [open, setOpen] = useState(false);

  const userMaxDisc = parseFloat(userData?.maximum_discount_percentage) || 0;

  const forceUpdate = useForceUpdate();
  const { insuranceActiveServicesList } = useSelector((state) => state.InsuranceSlice);
  const dispatch = useDispatch();

  useEffect(() => {
    if (isConfirm) {
      dispatch(handlePayersSelectedServices({ check: 'delete', index: actionIndex }));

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

  const handleDiscount = (newValue, row, index) => {
    if (newValue < 0) return;
    var itemMaxDisc = parseFloat(row?.max_discount) || 0;

    if (newValue > itemMaxDisc) toast.warn(`Maximum discount limit on this Item is ${itemMaxDisc}%.`);
    else {
      dispatch(
        handlePayersSelectedServices({
          check: 'disc',
          index,
          newValue: newValue,
          price: row?.price,
        })
      );
    }
  };

  const handleDiscAmount = (newValue, row, index) => {
    if (newValue < 0) return;
    var itemMaxDisc = parseFloat(row?.max_discount) || 0;
    var itemMaxDiscAmt = getDiscountAmount(itemMaxDisc, row?.quantity || 1, row?.price);

    // parseFloat(row?.max_discount_amount) || 0;
    var totalDiscAmt = getDiscountAmount(row?.max_discount, row?.quantity || 1, row?.price);
    console.log('totalDiscAmt', totalDiscAmt);
    if (itemMaxDiscAmt < row?.max_discount) totalDiscAmt = itemMaxDiscAmt;

    if (newValue > totalDiscAmt) toast.warn(`Maximum discount Amount limit on this Item is ${totalDiscAmt}.`);
    else {
      dispatch(
        handlePayersSelectedServices({
          check: 'discAmt',
          index,
          newValue: newValue,
          price: row?.price,
        })
      );
    }
  };

  const handleDiscountWithType = (newValue, row, index) => {
    if (row?.discount_type === '%') {
      console.log('%');
      handleDiscount(newValue, row, index);
    } else if (row?.discount_type === 'AMT') {
      console.log('AMT');
      handleDiscAmount(newValue, row, index);
    } else {
      console.log(t('something_went_wrong'));
    }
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
    { titleTable: 'Discount Amount', title: 'Discount Amont', value: 'discount_amount' },
    { titleTable: 'Max Discount', title: 'Max Discount', value: 'max_discount' },
    { titleTable: 'Max Discount Amount', title: 'Max Discount Amount', value: 'max_discount_amount' },
    { titleTable: 'Net Amount', title: 'Net Amount', value: 'net_amount' },
    { titleTable: 'Service Duration', title: 'Service Duration', value: 'service_duration' },
    { titleTable: 'Approval', title: 'Approval', value: 'approval' },
  ];

  if (!localStorage.getItem('insuranceServiceActiveTable')) {
    localStorage.setItem(
      'insuranceServiceActiveTable',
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
        max_discount: true,
        max_discount_amount: true,
      })
    );
  }

  const handleDiscType = (newValue, index) => {
    // dispatch(handleServiceOrderStatus(true));
    dispatch(
      handlePayersSelectedServices({
        check: 'discType',
        value: newValue,
        index,
      })
    );
  };

  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      omit: false,
      grow: 0,
      selector: (row) => row?.code || row?.package_information?.code || '-',
    },
    {
      name: 'Naphis code',
      sortable: false,
      omit: false,
      grow: 0,
      selector: (row) => row?.nafis_code || '-',
    },
    {
      name: 'Other Code',
      sortable: false,
      omit: false,
      grow: 3,
      cell: (row, index) => (
        <Box sx={tableInputStyle}>
          <MuiTextField
            size="small"
            inputValue={row?.other_code}
            changehandler={(value) =>
              dispatch(handlePayersSelectedServices({ newValue: value, check: 'other_code', index, row }))
            }
          />
        </Box>
      ),
      selector: (row) => row?.other_code || '-',
    },
    {
      name: 'Desc.',
      sortable: false,
      omit: false,
      grow: 3,
      cell: (row, index) => (
        <Box sx={tableInputStyle}>
          <MuiTextField
            size="small"
            inputValue={row?.english_description}
            changehandler={(value) =>
              dispatch(handlePayersSelectedServices({ newValue: value, check: 'english_description', index, row }))
            }
          />
        </Box>
      ),
      selector: (row) => row?.english_description || '-',
    },
    {
      name: 'Other Desc.',
      sortable: false,
      omit: false,
      grow: 3,
      cell: (row, index) => (
        <Box sx={tableInputStyle}>
          <MuiTextField
            size="small"
            inputValue={row?.arabic_description}
            changehandler={(value) =>
              dispatch(handlePayersSelectedServices({ newValue: value, check: 'arabic_description', index, row }))
            }
          />
        </Box>
      ),
      selector: (row) => row?.arabic_description || '-',
    },

    {
      name: 'Classification',
      sortable: false,
      omit: false,
      grow: 3,

      selector: (row) => row?.classification_id?.name || row?.classification_information?.name || '-',
      cell: (row, index) => (
        <CustomTableCell value={row?.classification_id?.name || row?.classification_information?.name || '-'} />
      ),
    },
    {
      name: 'Price',
      sortable: false,
      omit: false,
      selector: (row) => row?.price,
      cell: (row, index) => (
        <Box sx={tableInputStyle}>
          <MuiTextField
            size="small"
            type="number"
            inputValue={row?.price}
            changehandler={(value) => {
              let newValue = parseInt(value);
              if (!value) {
                newValue = 0;
              }

              dispatch(
                handlePayersSelectedServices({
                  check: 'price',
                  newValue,
                  index,
                  disc: row?.discount,
                  row,
                })
              );
            }}
          />
        </Box>
      ),
    },
    {
      name: 'Max Discount (%)',
      sortable: false,
      omit: false,
      selector: (row) => row?.max_discount + '%',
    },
    // {
    //   name: 'Discount',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.discount,
    //   cell: (row, index) => (
    //     <Box sx={tableInputStyle}>
    //       <MuiTextField
    //         size="small"
    //         type="number"
    //         inputValue={Number(row?.discount)}
    //         changehandler={(value) => {
    //           let newValue = parseInt(value);
    //           if (!value) {
    //             newValue = 0;
    //           }
    //           // if (!value) {
    //           //   newValue = 0;
    //           // }
    //           if (Number(value) > Number(row?.max_discount)) {
    //             newValue = row?.max_discount;
    //           }
    //           dispatch(
    //             handlePayersSelectedServices({
    //               check: 'disc',
    //               index,
    //               newValue: newValue,
    //               price: row?.price,
    //             })
    //           );
    //         }}
    //       />
    //     </Box>
    //   ),
    // },

    {
      name: t('discount'),
      sortable: false,
      omit: false,
      selector: (row) => (row?.discount_type === '%' ? row?.discount : row?.discount_amount || 0),
      cell: (row, index) => (
        <TableInputWrapper isStyle={row?.type === 'Package'}>
          <MuiTextField
            inputValue={Number(
              getFixedAmount(row?.discount_type === '%' ? row?.discount : row?.discount_amount)
            ).toString()}
            type="number"
            disabled={row?.type === 'Package'}
            changehandler={(newValue) => handleDiscountWithType(newValue, row, index)}
          />
          {row?.type !== 'Package' && (
            <Box className="discDropDown">
              <MuiSelect
                label=""
                name="discountType"
                value={row?.discount_type || '%'}
                changeHandler={(newValue) => handleDiscType(newValue, index)}
              >
                {['%', 'AMT'].map((option) => (
                  <MenuItem key={option} value={option}>
                    {option}
                  </MenuItem>
                ))}
              </MuiSelect>
            </Box>
          )}
        </TableInputWrapper>
      ),
      conditionalCellStyles: [
        {
          when: (row) => row?.discount >= 0 || !row?.discount,
          style: {
            padding: '0',
            minWidth: '12rem',
          },
        },
      ],
    },
    // {
    //   name: 'Max Discount Amount',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.max_discount_amount,
    // },
    // {
    //   name: 'Discount Amount',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.discount_amount,
    //   cell: (row, index) => (
    //     <Box sx={tableInputStyle}>
    //       <MuiTextField
    //         size="small"
    //         inputValue={row?.discount_amount}
    //         changehandler={(value) => {
    //           let newValue = value;
    //           if (!value) {
    //             newValue = 0;
    //           }
    //           if (Number(value) > Number(row?.price)) {
    //             newValue = row?.price;
    //           } else if (Number(value) > Number(row?.max_discount_amount)) {
    //             newValue = row?.max_discount_amount;
    //           }
    //           dispatch(
    //             handlePayersSelectedServices({
    //               check: 'discAmt',
    //               index,
    //               newValue: newValue,
    //               price: row?.price,
    //             })
    //           );
    //         }}
    //       />
    //     </Box>
    //   ),
    // },
    {
      name: 'Service Duration',
      sortable: false,
      omit: false,

      selector: (row) => row?.service_duration || '-',
      cell: (row, index) => (
        <FormControl fullWidth>
          <Select
            sx={{
              fieldset: {
                border: 'none',
              },
            }}
            labelId="time-dropdown-label"
            id="time-dropdown"
            size="small"
            value={row?.service_duration}
            onChange={(e) => {
              row?.service_duration;
              dispatch(
                handlePayersSelectedServices({
                  newValue: e.target.value,
                  check: 'service_duration',
                  index,
                  row,
                })
              );
            }}
          >
            {[
              { label: '15', value: '00:15:00' },
              { label: '30', value: '00:30:00' },
              { label: '45', value: '00:45:00' },
              { label: '60', value: '01:00:00' },
              { label: '75', value: '01:15:00' },
              { label: '90', value: '01:30:00' },
              { label: '120', value: '02:00:00' },
            ].map(({ label, value }) => (
              <MenuItem key={label} value={value}>
                {label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      ),
    },
    {
      name: 'Approval',
      sortable: false,
      omit: false,

      selector: (row) => row?.approval_status || '-',
      cell: (row, index) => (
        <CustomSwitch
          value={row?.approval_status === 'Yes' ? true : false}
          onChange={() =>
            dispatch(
              handlePayersSelectedServices({
                newValue: row?.approval_status === 'Yes' ? 'No' : 'Yes',
                check: 'approval_status',
                index,
                row,
              })
            )
          }
        />
      ),
    },

    {
      name: 'Action',
      cell: (row, index) => (
        <IconButton
          onClick={() => {
            setActionIndex(index);
            setOpenDelete(true);
          }}
        >
          <DeleteIcon />
        </IconButton>
      ),
      allowOverflow: true,
      button: true,
    },
  ];

  return (
    <>
      {open && (
        <CustomTableColumnsDialog
          {...{
            columns,
            setOpen,
            open,
            localStorageTblName: 'insuranceServiceActiveTable',
            handleColumn: () => forceUpdate(),
          }}
        />
      )}

      <Box>
        <StyledDataTable
          columns={tableColums}
          data={insuranceActiveServicesList || []}
          direction="auto"
          responsive
          subHeaderAlign="right"
          subHeaderWrap
          fixedHeader
          highlightOnHover
          pointerOnHover
        />
      </Box>

      {openDelete && (
        <MuiModal size="xs" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
          <Typography align="center">{t('delete_confirmation_msg')}</Typography>
        </MuiModal>
      )}
    </>
  );
};

export default InsuranceServiceActiveTable;
