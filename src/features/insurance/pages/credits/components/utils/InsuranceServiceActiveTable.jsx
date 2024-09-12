import React, { useEffect, useState } from 'react';
import { t } from 'i18next';
import { useSelector } from 'react-redux';
import { MenuItem, FormControl, Select, IconButton, Box, Typography } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';

import MuiModal from 'src/components/ui/MuiModal';

import { StyledDataTable, tableInputStyle, TableInputWrapper } from 'src/services/shared/sharedStyle';
import MuiTextField from 'src/components/form/MuiTextField';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { useDispatch } from 'react-redux';
import { handlePayersSelectedServices } from '../../config/CreditSlice';
import MuiSelect from 'src/components/form/MuiSelect';
import { getDiscountAmount, getFixedAmount } from 'src/constants/helper';
import { toast } from 'react-toastify';

const InsuranceServiceActiveTable = () => {
  const [actionIndex, setActionIndex] = useState(null);
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);

  const { creditActiveServicesList } = useSelector((state) => state.CreditSlice);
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

  const handleDiscType = (newValue, index) => {
    dispatch(
      handlePayersSelectedServices({
        check: 'discType',
        newValue: newValue,
        index,
      })
    );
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

  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      omit: false,
      grow: 0,
      selector: (row) => row?.code || row?.package_information?.code || '-',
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
            inputValue={row?.price}
            changehandler={(value) =>
              dispatch(
                handlePayersSelectedServices({ newValue: value, check: 'price', index, disc: row?.discount, row })
              )
            }
          />
        </Box>
      ),
    },
    {
      name: t('IG discount'),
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
    {
      name: 'Discount',
      sortable: false,
      omit: false,
      selector: (row) => row?.discount,
      cell: (row, index) => (
        <Box sx={tableInputStyle}>
          <MuiTextField
            size="small"
            inputValue={Number(row?.discount)}
            changehandler={(value) => {
              let newValue = value;
              if (!value) {
                newValue = 0;
              }
              if (Number(value) > Number(row?.max_discount)) {
                newValue = row?.max_discount;
              }
              dispatch(
                handlePayersSelectedServices({
                  check: 'disc',
                  index,
                  newValue: newValue,
                  price: row?.price,
                })
              );
            }}
          />
        </Box>
      ),
    },
    {
      name: 'Max Discount',
      sortable: false,
      omit: false,
      selector: (row) => row?.max_discount,
    },
    {
      name: 'Discount Amount',
      sortable: false,
      omit: false,
      selector: (row) => row?.discount_amount,
      cell: (row, index) => (
        <Box sx={tableInputStyle}>
          <MuiTextField
            size="small"
            inputValue={row?.discount_amount}
            changehandler={(value) => {
              let newValue = value;
              if (!value) {
                newValue = 0;
              }
              if (Number(value) > Number(row?.max_discount_amount)) {
                newValue = row?.max_discount_amount;
              }
              dispatch(
                handlePayersSelectedServices({
                  check: 'discAmt',
                  index,
                  newValue: newValue,
                  price: row?.price,
                })
              );
            }}
          />
        </Box>
      ),
    },
    {
      name: 'Max Discount Amount',
      sortable: false,
      omit: false,
      selector: (row) => row?.max_discount_amount,
    },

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
    // {
    //   name: 'Approval',
    //   sortable: false,
    //   omit: false,

    //   selector: (row) => row?.approval_status || '-',
    //   cell: (row, index) => (
    //     <CustomSwitch
    //       value={row?.approval_status === 'Yes' ? true : false}
    //       onChange={() =>
    //         dispatch(
    //           handlePayersSelectedServices({
    //             newValue: row?.approval_status === 'Yes' ? 'No' : 'Yes',
    //             check: 'approval_status',
    //             index,
    //             row,
    //           })
    //         )
    //       }
    //     />
    //   ),
    // },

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
      <Box>
        <StyledDataTable
          columns={tableColums}
          // data={creditActiveServicesList || []}
          data={creditActiveServicesList || []}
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
