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
import KeyboardArrowUp from '@mui/icons-material/KeyboardArrowUp';
import KeyboardArrowDown from '@mui/icons-material/KeyboardArrowDown';

const InsuranceServiceActiveTable = () => {
  const [actionIndex, setActionIndex] = useState(null);
  const [openDelete, setOpenDelete] = useState(false);
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const [isConfirm, setIsConfirm] = useState(false);
  const [open, setOpen] = useState(false);

  const forceUpdate = useForceUpdate();
  const { insuranceActiveServicesList } = useSelector((state) => state.InsuranceSlice);
  const dispatch = useDispatch();
  const [expandedRow, setExpandedRow] = useState(null);

  // Toggle function to expand/collapse a row
  const handleRowExpand = (index) => {
    setExpandedRow(expandedRow === index ? null : index);
  };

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

    // Maximum allowed discount percentage is 100%
    if (newValue > 100) {
      toast.warn("Maximum discount cannot exceed 100% of the item price");
      return;
    }

    dispatch(
      handlePayersSelectedServices({
        check: 'disc',
        index,
        newValue: newValue,
        price: row?.price,
      })
    );
  };

  const handleDiscAmount = (newValue, row, index) => {
    if (newValue < 0) return;

    const quantity = row?.quantity || 1;
    const maxAllowed = row.price * quantity;

    // Ensure discount amount doesn't exceed total price
    if (newValue > maxAllowed) {
      toast.warn(`Maximum discount amount cannot exceed ${maxAllowed} (item price x quantity)`);
      return;
    }

    dispatch(
      handlePayersSelectedServices({
        check: 'discAmt',
        index,
        newValue: newValue,
        price: row?.price,
      })
    );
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

  // const tableColums = [
  //   {
  //     name: 'Code',
  //     sortable: false,
  //     omit: false,
  //     grow: 0,
  //     selector: (row) => row?.code || row?.package_information?.code || '-',
  //   },
  //   {
  //     name: 'Naphis code',
  //     sortable: false,
  //     omit: false,
  //     grow: 0,
  //     selector: (row) => row?.nafis_code || '-',
  //   },
  //   {
  //     name: 'Other Code',
  //     sortable: false,
  //     omit: false,
  //     grow: 3,
  //     cell: (row, index) => (
  //       <Box sx={tableInputStyle}>
  //         <MuiTextField
  //           size="small"
  //           inputValue={row?.other_code}
  //           changehandler={(value) =>
  //             dispatch(handlePayersSelectedServices({ newValue: value, check: 'other_code', index, row }))
  //           }
  //         />
  //       </Box>
  //     ),
  //     selector: (row) => row?.other_code || '-',
  //   },
  //   {
  //     name: 'Desc.',
  //     sortable: false,
  //     omit: false,
  //     grow: 3,
  //     cell: (row, index) => (
  //       <Box sx={tableInputStyle}>
  //         <MuiTextField
  //           size="small"
  //           inputValue={row?.english_description}
  //           changehandler={(value) =>
  //             dispatch(handlePayersSelectedServices({ newValue: value, check: 'english_description', index, row }))
  //           }
  //         />
  //       </Box>
  //     ),
  //     selector: (row) => row?.english_description || '-',
  //   },
  //   {
  //     name: 'Other Desc.',
  //     sortable: false,
  //     omit: false,
  //     grow: 3,
  //     cell: (row, index) => (
  //       <Box sx={tableInputStyle}>
  //         <MuiTextField
  //           size="small"
  //           inputValue={row?.arabic_description}
  //           changehandler={(value) =>
  //             dispatch(handlePayersSelectedServices({ newValue: value, check: 'arabic_description', index, row }))
  //           }
  //         />
  //       </Box>
  //     ),
  //     selector: (row) => row?.arabic_description || '-',
  //   },

  //   {
  //     name: 'Classification',
  //     sortable: false,
  //     omit: false,
  //     grow: 3,

  //     selector: (row) => row?.classification_id?.name || row?.classification_information?.name || '-',
  //     cell: (row, index) => (
  //       <CustomTableCell value={row?.classification_id?.name || row?.classification_information?.name || '-'} />
  //     ),
  //   },
  //   {
  //     name: 'Price',
  //     sortable: false,
  //     omit: false,
  //     selector: (row) => row?.price,
  //     cell: (row, index) => (
  //       <Box sx={tableInputStyle}>
  //         <MuiTextField
  //           size="small"
  //           type="number"
  //           inputValue={row?.price}
  //           changehandler={(value) => {
  //             let newValue = parseInt(value);
  //             if (!value) {
  //               newValue = 0;
  //             }

  //             dispatch(
  //               handlePayersSelectedServices({
  //                 check: 'price',
  //                 newValue,
  //                 index,
  //                 disc: row?.discount,
  //                 row,
  //               })
  //             );
  //           }}
  //         />
  //       </Box>
  //     ),
  //   },
  //   {
  //     name: 'Max Discount (%)',
  //     sortable: false,
  //     omit: false,
  //     selector: (row) => row?.max_discount + '%',
  //   },
  //   // {
  //   //   name: 'Discount',
  //   //   sortable: false,
  //   //   omit: false,
  //   //   selector: (row) => row?.discount,
  //   //   cell: (row, index) => (
  //   //     <Box sx={tableInputStyle}>
  //   //       <MuiTextField
  //   //         size="small"
  //   //         type="number"
  //   //         inputValue={Number(row?.discount)}
  //   //         changehandler={(value) => {
  //   //           let newValue = parseInt(value);
  //   //           if (!value) {
  //   //             newValue = 0;
  //   //           }
  //   //           // if (!value) {
  //   //           //   newValue = 0;
  //   //           // }
  //   //           if (Number(value) > Number(row?.max_discount)) {
  //   //             newValue = row?.max_discount;
  //   //           }
  //   //           dispatch(
  //   //             handlePayersSelectedServices({
  //   //               check: 'disc',
  //   //               index,
  //   //               newValue: newValue,
  //   //               price: row?.price,
  //   //             })
  //   //           );
  //   //         }}
  //   //       />
  //   //     </Box>
  //   //   ),
  //   // },

  //   {
  //     name: t('discount'),
  //     sortable: false,
  //     omit: false,
  //     selector: (row) => (row?.discount_type === '%' ? row?.discount : row?.discount_amount || 0),
  //     cell: (row, index) => (
  //       <TableInputWrapper isStyle={row?.type === 'Package'}>
  //         <MuiTextField
  //           inputValue={Number(
  //             getFixedAmount(row?.discount_type === '%' ? row?.discount : row?.discount_amount)
  //           ).toString()}
  //           type="number"
  //           disabled={row?.type === 'Package'}
  //           changehandler={(newValue) => handleDiscountWithType(newValue, row, index)}
  //         />
  //         {row?.type !== 'Package' && (
  //           <Box className="discDropDown">
  //             <MuiSelect
  //               label=""
  //               name="discountType"
  //               value={row?.discount_type || '%'}
  //               changeHandler={(newValue) => handleDiscType(newValue, index)}
  //             >
  //               {['%', 'AMT'].map((option) => (
  //                 <MenuItem key={option} value={option}>
  //                   {option}
  //                 </MenuItem>
  //               ))}
  //             </MuiSelect>
  //           </Box>
  //         )}
  //       </TableInputWrapper>
  //     ),
  //     conditionalCellStyles: [
  //       {
  //         when: (row) => row?.discount >= 0 || !row?.discount,
  //         style: {
  //           padding: '0',
  //           minWidth: '12rem',
  //         },
  //       },
  //     ],
  //   },
  //   // {
  //   //   name: 'Max Discount Amount',
  //   //   sortable: false,
  //   //   omit: false,
  //   //   selector: (row) => row?.max_discount_amount,
  //   // },
  //   // {
  //   //   name: 'Discount Amount',
  //   //   sortable: false,
  //   //   omit: false,
  //   //   selector: (row) => row?.discount_amount,
  //   //   cell: (row, index) => (
  //   //     <Box sx={tableInputStyle}>
  //   //       <MuiTextField
  //   //         size="small"
  //   //         inputValue={row?.discount_amount}
  //   //         changehandler={(value) => {
  //   //           let newValue = value;
  //   //           if (!value) {
  //   //             newValue = 0;
  //   //           }
  //   //           if (Number(value) > Number(row?.price)) {
  //   //             newValue = row?.price;
  //   //           } else if (Number(value) > Number(row?.max_discount_amount)) {
  //   //             newValue = row?.max_discount_amount;
  //   //           }
  //   //           dispatch(
  //   //             handlePayersSelectedServices({
  //   //               check: 'discAmt',
  //   //               index,
  //   //               newValue: newValue,
  //   //               price: row?.price,
  //   //             })
  //   //           );
  //   //         }}
  //   //       />
  //   //     </Box>
  //   //   ),
  //   // },
  //   {
  //     name: 'Service Duration',
  //     sortable: false,
  //     omit: false,

  //     selector: (row) => row?.service_duration || '-',
  //     cell: (row, index) => (
  //       <FormControl fullWidth>
  //         <Select
  //           sx={{
  //             fieldset: {
  //               border: 'none',
  //             },
  //           }}
  //           labelId="time-dropdown-label"
  //           id="time-dropdown"
  //           size="small"
  //           value={row?.service_duration}
  //           onChange={(e) => {
  //             row?.service_duration;
  //             dispatch(
  //               handlePayersSelectedServices({
  //                 newValue: e.target.value,
  //                 check: 'service_duration',
  //                 index,
  //                 row,
  //               })
  //             );
  //           }}
  //         >
  //           {[
  //             { label: '15', value: '00:15:00' },
  //             { label: '30', value: '00:30:00' },
  //             { label: '45', value: '00:45:00' },
  //             { label: '60', value: '01:00:00' },
  //             { label: '75', value: '01:15:00' },
  //             { label: '90', value: '01:30:00' },
  //             { label: '120', value: '02:00:00' },
  //           ].map(({ label, value }) => (
  //             <MenuItem key={label} value={value}>
  //               {label}
  //             </MenuItem>
  //           ))}
  //         </Select>
  //       </FormControl>
  //     ),
  //   },
  //   {
  //     name: 'Approval',
  //     sortable: false,
  //     omit: false,

  //     selector: (row) => row?.approval_status || '-',
  //     cell: (row, index) => (
  //       <CustomSwitch
  //         value={row?.approval_status === 'Yes' ? true : false}
  //         onChange={() =>
  //           dispatch(
  //             handlePayersSelectedServices({
  //               newValue: row?.approval_status === 'Yes' ? 'No' : 'Yes',
  //               check: 'approval_status',
  //               index,
  //               row,
  //             })
  //           )
  //         }
  //       />
  //     ),
  //   },

  //   {
  //     name: 'Action',
  //     cell: (row, index) => (
  //       <IconButton
  //         onClick={() => {
  //           setActionIndex(index);
  //           setOpenDelete(true);
  //         }}
  //       >
  //         <DeleteIcon />
  //       </IconButton>
  //     ),
  //     allowOverflow: true,
  //     button: true,
  //   },
  // ];

  const handleInvestigationChange = (row, investigation, field, value) => {
    const updatedData = insuranceActiveServicesList?.map((item) => {
      if (item === row) {
        // Update the individual lab investigation
        const updatedInvestigations = item.lab_investigation.map((inv) => {
          if (inv === investigation) {
            const newPrice = field === 'price' ? value : inv.price;
            const newDiscount = field === 'discount' ? value : inv.discount;
            const newDiscountType = field === 'discType' ? value : inv.discount_type;

            // Calculate discount_amount based on discount type
            let newDiscountAmount;
            if (newDiscountType === '%') {
              newDiscountAmount = (newDiscount / 100) * newPrice;
            } else if (newDiscountType === 'AMT') {
              newDiscountAmount = newDiscount;
            }

            const newNetAmount = newPrice - newDiscountAmount;

            return {
              ...inv,
              [field]: value,
              discount_type: newDiscountType,
              discount_amount: newDiscountAmount,
              net_amount: newNetAmount,
            };
          }
          return inv;
        });

        // Calculate new totals for the row
        const totalPrice = updatedInvestigations.reduce((sum, inv) => sum + Number(inv.price), 0);
        const totalDiscount = updatedInvestigations.reduce((sum, inv) => sum + Number(inv.discount), 0);
        const totalDiscountAmount = updatedInvestigations.reduce((sum, inv) => sum + inv.discount_amount, 0);
        const totalNetAmount = updatedInvestigations.reduce((sum, inv) => sum + inv.net_amount, 0);

        // Return updated row with new totals
        return {
          ...item,
          lab_investigation: updatedInvestigations,
          price: totalPrice,
          discount: totalDiscount,
          discount_amount: totalDiscountAmount,
          net_amount: parseFloat(totalNetAmount.toFixed(2)),
        };
      }
      return item;
    });

    // Dispatch the updated data
    dispatch(
      handlePayersSelectedServices({
        check: 'invPrice',
        data: updatedData,
      })
    );
  };

  console.log(insuranceActiveServicesList,"insuranceActiveServicesList");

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
        {/* <StyledDataTable
          columns={tableColums}
          data={insuranceActiveServicesList || []}
          direction="auto"
          responsive
          subHeaderAlign="right"
          subHeaderWrap
          fixedHeader
          highlightOnHover
          pointerOnHover
        /> */}
        {insuranceActiveServicesList && insuranceActiveServicesList.length > 0 ? (
          <Paper sx={ServiceTableStyle}>
            <TableContainer size="small">
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell style={{ minWidth: '4rem' }}><Box sx={{marginLeft:"4px"}}>#</Box></TableCell>
                    <TableCell>Naphis code</TableCell>
                    <TableCell>Other Code</TableCell>
                    <TableCell>Code</TableCell>
                    <TableCell>Desc.</TableCell>
                    <TableCell>Other Desc.</TableCell>
                    <TableCell>Classification</TableCell>
                    <TableCell>Price</TableCell>
                    {/* <TableCell>Max Discount (%)</TableCell> */}
                    <TableCell>{t('discount')}</TableCell>
                    <TableCell>Net Amt.</TableCell>
                    <TableCell>Service Duration</TableCell>
                    <TableCell>Approval</TableCell>
                    <TableCell>Action</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {insuranceActiveServicesList?.map((row, index) => (
                    <React.Fragment key={index}>
                      <TableRow>
                        <TableCell>
                        <Box sx={{display: "flex", alignItems:"center"}}>
                          {index + 1}
                          {row?.service_type !== 'Laboratory' ? null : (
                            <IconButton onClick={() => handleRowExpand(index)}>
                              {expandedRow === index ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
                            </IconButton>
                          )}
                          </Box>
                        </TableCell>
                        
                        <TableCell className="tableDiscDropDown" sx={{minWidth:"15rem"}}>
                          <Box sx={tableInputStyle}>
                            <MuiTextField
                              size="small"
                              inputValue={row?.nphies_code} 
                              changehandler={(value) =>
                                dispatch(
                                  handlePayersSelectedServices({ newValue: value, check: 'nphies_code', index, row })
                                )
                              }
                              />
                          </Box>
                        </TableCell>
                        <TableCell className="tableDiscDropDown" sx={{minWidth:"15rem"}}>
                          <Box sx={tableInputStyle}>
                            <MuiTextField
                              size="small"
                              inputValue={row?.other_code}
                              changehandler={(value) =>
                                dispatch(
                                  handlePayersSelectedServices({ newValue: value, check: 'other_code', index, row })
                                )
                              }
                              />
                          </Box>
                        </TableCell>
                              <TableCell>{`SER - ${row?.code || row?.package_information?.code}` || '-'}</TableCell>
                        <TableCell className="tableDiscDropDown" sx={{minWidth:"20rem"}}>
                          <Box sx={tableInputStyle}>
                            <MuiTextField
                              size="small"
                              inputValue={row?.english_description}
                              changehandler={(value) =>
                                dispatch(
                                  handlePayersSelectedServices({
                                    newValue: value,
                                    check: 'english_description',
                                    index,
                                    row,
                                  })
                                )
                              }
                            />
                          </Box>
                        </TableCell>
                        <TableCell className="tableDiscDropDown" sx={{ minWidth: "20rem" }}>
                          <Box sx={tableInputStyle}>
                            <MuiTextField
                              size="small"
                              inputValue={row?.arabic_description}
                              changehandler={(value) =>
                                dispatch(
                                  handlePayersSelectedServices({
                                    newValue: value,
                                    check: 'arabic_description',
                                    index,
                                    row,
                                  })
                                )
                              }
                            />
                          </Box>
                        </TableCell>
                        <TableCell>
                          <CustomTableCell
                            value={row?.classification_id?.name || row?.classification_information?.name || '-'}
                          />
                        </TableCell>
                        <TableCell className='tableDiscDropDown' sx={{ minWidth: "10rem" }}>
                          <Box sx={tableInputStyle}>
                            <MuiTextField
                              size="small"
                              type="text"
                              inputValue={row?.price}
                              disabled={row.service_type === 'Laboratory'}
                              changehandler={(value) => {
                                let newValue = value;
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
                        </TableCell>
                        {/* <TableCell>{row?.max_discount + '%'}</TableCell> */}
                        <TableCell className="tableDiscDropDown" sx={{ minWidth: "14rem" }} >
                          <TableInputWrapper isStyle={row?.type === 'Package' || row.service_type === 'Laboratory'}>
                            <MuiTextField
                              inputValue={Number(
                                getFixedAmount(row?.discount_type === '%' ? row?.discount : row?.discount_amount)
                              ).toString()}
                              type="number"
                              disabled={row?.type === 'Package' || row.service_type === 'Laboratory'}
                              changehandler={(newValue) => handleDiscountWithType(newValue, row, index)}
                            />
                            {row?.type !== 'Package' && (
                              <Box className="discDropDown">
                                <MuiSelect
                                  label=""
                                  name="discountType"
                                  disabled={row.service_type === 'Laboratory'}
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
                        </TableCell>
                        <TableCell>
                          {getFixedAmount(row?.net_amount || 0)}
                        </TableCell>

                        <TableCell className="tableDiscDropDown" sx={{ minWidth: "10rem" }}>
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
                              MenuProps={{
                                PaperProps: {
                                  style: {
                                    maxHeight: 250, // Adjust height limit
                                    overflowY: 'auto',
                                  },
                                },
                              }}
                            >
                              {/* {[
                                { label: '15', value: '00:15:00' },
                                { label: '30', value: '00:30:00' },
                                { label: '45', value: '00:45:00' },
                                { label: '60', value: '01:00:00' },
                                { label: '75', value: '01:15:00' },
                                { label: '90', value: '01:30:00' },
                                { label: '120', value: '02:00:00' },
                                { label: '150', value: '02:30:00' },
                                { label: '180', value: '03:00:00' },
                                { label: '210', value: '03:30:00' },
                                { label: '240', value: '04:00:00' },
                              ].map(({ label, value }) => (
                                <MenuItem key={label} value={value}>
                                  {label}
                                </MenuItem>
                              ))} */}
                              {[...Array(Math.floor(1000 / 15))].map((_, i) => {
                                const minutes = (i + 1) * 15;
                                const hours = Math.floor(minutes / 60)
                                  .toString()
                                  .padStart(2, '0');
                                const mins = (minutes % 60).toString().padStart(2, '0');
                                const value = `${hours}:${mins}:00`;

                                return (
                                  <MenuItem key={minutes} value={value}>
                                    {minutes}
                                  </MenuItem>
                                );
                              })}
                            </Select>
                          </FormControl>
                        </TableCell>
                        <TableCell>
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
                        </TableCell>
                        <TableCell>
                          <IconButton
                            onClick={() => {
                              setActionIndex(index);
                              setOpenDelete(true);
                            }}
                          >
                            <DeleteIcon />
                          </IconButton>
                        </TableCell>
                      </TableRow>

                      {expandedRow === index && (
                        <TableRow>
                          <TableCell colSpan={14} style={{ padding: '0px' }}>
                            <div style={{ padding: '0px' }}>
                              <Table>
                                <TableHead>
                                  <TableRow>
                                    <TableCell>Code</TableCell>
                                    <TableCell>Title</TableCell>
                                    <TableCell>Price</TableCell>
                                    <TableCell>Discount</TableCell>
                                    <TableCell>Net Amt.</TableCell>
                                  </TableRow>
                                </TableHead>
                                <TableBody>
                                  {row?.lab_investigation?.map((investigation) => (
                                    <TableRow key={investigation.id}>
                                      <TableCell style={{ width: '10rem' }}>{`INVG-${investigation.code}`}</TableCell>
                                      <TableCell style={{ width: '15rem' }}>{investigation.title}</TableCell>
                                      <TableCell style={{ width: '15rem' }}>
                                        <MuiTextField
                                          label="Price"
                                          type="number"
                                          inputValue={investigation.price}
                                          changehandler={(newValue) =>
                                            handleInvestigationChange(row, investigation, 'price', newValue)
                                          }
                                        />
                                      </TableCell>
                                      <TableCell style={{ width: '15rem' }}>
                                        <TableInputWrapper isStyle={false}>
                                          <MuiTextField
                                            inputValue={Number(
                                              getFixedAmount(
                                                investigation?.discount_type === '%'
                                                  ? investigation?.discount
                                                  : investigation?.discount_amount
                                              )
                                            ).toString()}
                                            type="number"
                                            disabled={false}
                                            changehandler={(newValue) =>
                                              handleInvestigationChange(row, investigation, 'discount', newValue)
                                            }
                                          />
                                          <Box className="discDropDown">
                                            <MuiSelect
                                              label=""
                                              name="discountType"
                                              value={investigation?.discount_type || '%'}
                                              changeHandler={(newValue) =>
                                                handleInvestigationChange(row, investigation, 'discType', newValue)
                                              }
                                            >
                                              {['%', 'AMT'].map((option) => (
                                                <MenuItem key={option} value={option}>
                                                  {option}
                                                </MenuItem>
                                              ))}
                                            </MuiSelect>
                                          </Box>
                                        </TableInputWrapper>
                                      </TableCell>
                                      <TableCell style={{ width: '12rem' }}>
                                        {getFixedAmount(investigation?.net_amount || 0) || 0}
                                      </TableCell>
                                    </TableRow>
                                  ))}
                                </TableBody>
                              </Table>
                            </div>
                          </TableCell>
                        </TableRow>
                      )}
                    </React.Fragment>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        ) : null}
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

export const ServiceTableStyle = {
  boxShadow: 'none',
  '.MuiTableContainer-root': {
    borderRadius: '10px 10px 0 0',
  },
  '.MuiTableHead-root': {
    backgroundColor: 'rgb(244, 246, 248)',
    height: '52px',
    '& .MuiTableCell-head': {
      backgroundColor: 'rgb(244, 246, 248)',
      color: (t) => t.palette.common.black,
      fontWeight: 'bold',
      padding: '5px 16px !important',
      // borderBottom: 'none !important',
      // borderColor: '#fff',
      border: '0.5px solid #eee',
      fontSize: '13px',
      textTransform: 'Capitalize',
      minWidth: '7rem',
    },
    '& :first-of-type': {
      paddingLeft: '5px !important',
      boxShadow: 'none',
    },
    '& :last-of-type': {
      boxShadow: 'none',
    },
  },

  '& .MuiTableBody-root': {
    fontSize: '13px',
    '& .MuiTableRow-root': {
      height: '48px',
      cursor: 'pointer',
    },
    '& .MuiTableCell-root': {
      border: '0.5px solid #eee',
      // borderColor: '#f1f1f1',
      // borderColor: '#fff',
      padding: '4px 16px',
      fontSize: '13px',
    },
    '& .tableDiscDropDown input': {
      minWidth: '30px',
    },
    '& .tableDiscDropDown > .MuiBox-root': {
      border: '.3px solid #c5c5c5',
      borderRadius: '8px',
    },
    '& #time-dropdown': {
      border: '.3px solid #c5c5c5',
    },
  },
};
