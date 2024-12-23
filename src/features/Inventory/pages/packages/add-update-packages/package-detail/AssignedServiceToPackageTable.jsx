import {
  Box,
  Grid,
  IconButton,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  TableHead,
  Paper,
} from '@mui/material';
import React, { useState } from 'react';
import { StyledDataTable, tableInputStyle, TableInputWrapper } from 'src/services/shared/sharedStyle';
import DeleteIcon from '@mui/icons-material/Delete';
import { useDispatch } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { handlePackageSingleServices } from '../../config/PackagesSlice';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import MuiSelect from 'src/components/form/MuiSelect';
import { t } from 'i18next';
import { getDiscountAmount, getFixedAmount } from 'src/constants/helper';
import { KeyboardArrowUp, KeyboardArrowDown } from '@mui/icons-material';

const AssignedServiceToPackageTable = ({ tableData }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  // const [showServiceInvestigation, setShowServiceInvestigation] = useState(false);
  const [expandedRow, setExpandedRow] = useState(null);

  // Toggle function to expand/collapse a row
  const handleRowExpand = (index) => {
    setExpandedRow(expandedRow === index ? null : index);
  };

  const handleServiceDiscount = (item, index, newValue) => {
    if (newValue < 0 || newValue > 100) return;
    if (newValue <= (item?.max_discount || 0)) {
      dispatch(
        handlePackageSingleServices({
          check: 'discount',
          newValue: newValue,
          index,
        })
      );
      dispatch(
        handlePackageSingleServices({
          check: 'calc',
          discAmt: false,
        })
      );
    } else {
      toast.warn(`maximum service discount is ${item?.max_discount || 0}`);
    }
    // need to be open here in future need to keep in setting (waheed sir)
  };

  const handleServiceDiscountAmount = (item, index, newValue) => {
    if (newValue < 0 || newValue > item?.price * Number(item?.quantity || 1)) return;
    var itemMaxDiscAmt = getDiscountAmount(item?.max_discount, item?.quantity || 1, item?.price);
    if (parseFloat(newValue) <= (itemMaxDiscAmt || 0)) {
      dispatch(
        handlePackageSingleServices({
          check: 'amount',
          newValue,
          index,
        })
      );
      dispatch(
        handlePackageSingleServices({
          check: 'calc',
          discAmt: true,
        })
      );
    } else {
      toast.warn(`maximum service discount amount is ${itemMaxDiscAmt || 0}`);
    }
    // need to be open here in future need to keep in setting (waheed sir)
  };

  const handleDiscountWithType = (newValue, row, index) => {
    if (row?.discount_type === '%') {
      // console.log('%');
      handleServiceDiscount(row, index, newValue);
    } else if (row?.discount_type === 'AMT') {
      // console.log('AMT');
      handleServiceDiscountAmount(row, index, newValue);
    } else {
      console.log(t('something_went_wrong'));
    }
  };

  const handleDiscType = (newValue, index) => {
    dispatch(
      handlePackageSingleServices({
        check: 'discType',
        newValue,
        index,
      })
    );

    dispatch(
      handlePackageSingleServices({
        check: 'calc',
        discAmt: newValue === '%' ? false : true,
      })
    );
  };

  const handlePrice = (item, index, newValue) => {
    if (newValue < 1) return;

    dispatch(
      handlePackageSingleServices({
        check: 'price',
        newValue,
        index,
        item,
      })
    );
    dispatch(
      handlePackageSingleServices({
        check: 'calc',
        discAmt: false,
      })
    );
  };

  const handleQty = (item, index, newValue) => {
    if (newValue < 1) return;

    dispatch(
      handlePackageSingleServices({
        check: 'quantity',
        newValue,
        index,
        item,
      })
    );
    dispatch(
      handlePackageSingleServices({
        check: 'calc',
        discAmt: false,
      })
    );
  };

  const handleDeleteRow = (row) => {
    dispatch(
      handlePackageSingleServices({
        check: 'delete',
        actionId: row?.id,
      })
    );
    dispatch(
      handlePackageSingleServices({
        check: 'calc',
        discAmt: false,
      })
    );
  };

  // const tableColums = [
  //   {
  //     name: 'Expand',
  //     cell: (row, index) => (
  //       row?.service_type !== "Laboratory" ? null : (
  //         <IconButton onClick={() => handleRowExpand(index)}>
  //           {expandedRow === index ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
  //         </IconButton>
  //       )
  //     ),
  //     button: true,
  //   },
  //   {
  //     name: 'Code',
  //     sortable: false,
  //     selector: (row) => `SER - ${row?.code || ''}` || '-',
  //   },
  //   {
  //     name: 'Description',
  //     sortable: false,
  //     cell: (row) => <CustomTableCell value={row?.english_description || ''} />,
  //     selector: (row) => row?.english_description || '-',
  //   },
  //   {
  //     name: 'Price',
  //     sortable: false,
  //     cell: (row, index) => {
  //       const totalPrice = calculateTotalPrice(row?.lab_investigation);
  //       return (
  //         <MuiTextField
  //           label=""
  //           type="number"
  //           disabled={row.service_type === "Laboratory"}
  //           // inputValue={row.service_type === "Laboratory" ? totalPrice : row?.price}
  //           inputValue={row?.price}
  //           changehandler={(newValue) => handlePrice(row, index, newValue)}
  //         />
  //       );
  //     },
  //     // cell: (row, index) => (
  //     //   <MuiTextField
  //     //     label=""
  //     //     type="number"
  //     //     disabled={row.service_type === "Laboratory" ? true : false}
  //     //     inputValue={row?.price}
  //     //     changehandler={(newValue) => handlePrice(row, index, newValue)}
  //     //   />
  //     // ),
  //   },
  //   {
  //     name: 'Quantity',
  //     sortable: false,
  //     cell: (row, index) => (
  //       <MuiTextField
  //         label=""
  //         type="number"
  //         inputValue={row?.quantity}
  //         changehandler={(newValue) => handleQty(row, index, newValue)}
  //       />
  //     ),
  //   },
  //   {
  //     name: t('discount'),
  //     sortable: false,
  //     omit: false,
  //     selector: (row) => (row?.discount_type === '%' ? row?.discount : row?.discount_amount || 0),
  //     cell: (row, index) => (
  //       <TableInputWrapper isStyle={false}>
  //         <MuiTextField
  //           inputValue={Number(
  //             getFixedAmount(row?.discount_type === '%' ? row?.discount : row?.discount_amount)
  //           ).toString()}
  //           type="number"
  //           disabled={row.service_type === "Laboratory" ? true : false}
  //           changehandler={(newValue) => handleDiscountWithType(newValue, row, index)}
  //         />
  //         {row?.type !== 'Package' && (
  //           <Box className="discDropDown">
  //             <MuiSelect
  //               label=""
  //               name="discountType"
  //               value={row?.discount_type || '%'}
  //               disabled={row.service_type === "Laboratory" ? true : false}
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
  //   {
  //     name: 'Net Amt.',
  //     sortable: false,
  //     selector: (row) => getFixedAmount(row?.net_amount || 0) || 0,
  //   },
  //   {
  //     name: 'Action',
  //     cell: (row) => (
  //       <IconButton onClick={() => handleDeleteRow(row)}>
  //         <DeleteIcon />
  //       </IconButton>
  //     ),
  //     allowOverflow: true,
  //     button: true,
  //   },
  // ];

  // const GroupedTable = ({ data, columns, parentIndex }) => {
  //   let lastLabTestTitle = null;
  //   const isEmpty = data?.length === 0;

  //   if (isEmpty) {
  //     return null;
  //   }

  //   return (
  //     <TableContainer component={Paper} sx={inputStyle}>
  //       <Table stickyHeader>

  //         <TableBody>
  //           {data?.map((row, labInvestigationIndex) => {
  //             const isNewSection = row.lab_test_title !== lastLabTestTitle;
  //             lastLabTestTitle = row.lab_test_title;

  //             return (
  //               <React.Fragment key={row?.id}>
  //                 {isNewSection && (
  //                   <>
  //                   <TableRow>
  //                     <TableCell colSpan={columns?.length} style={{ fontWeight: 'bold', backgroundColor: '#f5f5f5' }}>
  //                       {row?.lab_test_title}
  //                     </TableCell>
  //                   </TableRow>
  //                   <TableRow>
  //                   {columns?.map((column, index) => (
  //                     <TableCell style={{ fontWeight: 'bold', backgroundColor: '#f5f5f5', width: "20%" }} key={index}>
  //                       {column.name}
  //                     </TableCell>
  //                   ))}
  //                 </TableRow>
  //                 </>
  //                 )}
  //                 <TableRow>
  //                 {columns?.map((column, colIndex) => (
  //                   <TableCell key={colIndex}>
  //                     {column?.cell ? column?.cell(row, labInvestigationIndex, parentIndex) : column?.selector(row)}
  //                   </TableCell>
  //                 ))}
  //                 </TableRow>
  //               </React.Fragment>
  //             );
  //           })}
  //         </TableBody>
  //       </Table>
  //     </TableContainer>
  //   );
  // };

  // const investigationTableColums = [
  //   {
  //     name: 'Code',
  //     sortable: false,
  //     selector: (row) => `INVG - ${row?.code}` || '',
  //   },
  //   {
  //     name: 'Name',
  //     sortable: false,
  //     selector: (row) => row?.title || '-',
  //   },
  //   {
  //     name: 'Price',
  //     sortable: false,
  //     cell: (row, labInvestigationIndex, parentIndex) => (
  //       <MuiTextField
  //         label=""
  //         type="number"
  //         inputValue={row?.price}
  //         changehandler={(newValue) =>
  //           handleInvestigationPriceChange(labInvestigationIndex, parentIndex, newValue, row?.discount, row?.discount_type)
  //         }
  //       />
  //     ),
  //   },
  //   {
  //     name: t('discount'),
  //     sortable: false,
  //     omit: false,
  //     selector: (row) => (row?.discount_type === '%' ? row?.discount : row?.discount_amount || 0),
  //     cell: (row, labInvestigationIndex, parentIndex) => (
  //       <TableInputWrapper isStyle={false}>
  //         <MuiTextField
  //           inputValue={Number(
  //             getFixedAmount(row?.discount_type === '%' ? row?.discount : row?.discount_amount)
  //           ).toString()}
  //           type="number"
  //           disabled={false}
  //           changehandler={(newDiscount) =>
  //             handleInvestigationPriceChange(labInvestigationIndex, parentIndex, row?.price, newDiscount, row?.discount_type)
  //           }
  //         />
  //           <Box className="discDropDown">
  //             <MuiSelect
  //               label=""
  //               name="discountType"
  //               value={row?.discount_type || '%'}
  //               changeHandler={(newDiscountType) =>
  //                 handleInvestigationPriceChange(labInvestigationIndex, parentIndex, row?.price, row?.discount, newDiscountType)
  //               }
  //             >
  //               {['%', 'AMT'].map((option) => (
  //                 <MenuItem key={option} value={option}>
  //                   {option}
  //                 </MenuItem>
  //               ))}
  //             </MuiSelect>
  //           </Box>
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
  //   {
  //     name: 'Net Amt.',
  //     sortable: false,
  //     selector: (row) => getFixedAmount(row?.net_amount || 0) || 0,
  //   },
  //   // {
  //   //   name: 'Action',
  //   //   cell: (row) => (
  //   //     <IconButton onClick={() => handleInvDeleteRow(row)}>
  //   //       <DeleteIcon />
  //   //     </IconButton>
  //   //   ),
  //   //   allowOverflow: true,
  //   //   button: true,
  //   // },
  // ];

  // const ExpandedComponent = ({ data, parentIndex }) => {
  //   return (
  //     <div style={{ padding: '10px' }}>
  //       <Grid item xs={12}>
  //         <GroupedTable data={data.lab_investigation} columns={investigationTableColums} parentIndex={parentIndex} />
  //       </Grid>
  //     </div>
  //   );
  // };

  const calculateTotalPrice = (lab_investigations) => {
    return lab_investigations?.reduce((total, investigation) => total + investigation.price, 0) || 0;
  };

  // const handleInvestigationPriceChange = (labInvestigationIndex, parentIndex, newValue, newDiscount, newDiscountType) => {
  //   console.log({ labInvestigationIndex, parentIndex, newValue, newDiscount, newDiscountType }, "change");

  //   if (newValue < 1) return;

  //   const updatedTableData = [...tableData].map((item, index) => {
  //     if (index === parentIndex) {
  //       return {
  //         ...item,
  //         lab_investigation: item.lab_investigation.map((investigation, invIndex) => {
  //           if (invIndex === labInvestigationIndex) {
  //             // Calculate the new net amount based on the new price and the discount
  //             const price = Number(newValue);
  //             const discount = newDiscount !== undefined ? Number(newDiscount) : investigation.discount || 0;
  //             const discountType = newDiscountType || investigation.discount_type || '%';

  //             // Calculate discount amount based on the type (Percentage or Amount)
  //             let discountAmount = 0;
  //             if (discountType === '%') {
  //               discountAmount = price * (discount / 100);
  //             } else {
  //               discountAmount = discount;
  //             }

  //             const netAmount = price - discountAmount;

  //             return {
  //               ...investigation,
  //               price: price, // Update the price here
  //               discount: discount, // Update the discount
  //               discount_type: discountType, // Update the discount type
  //               discount_amount: discountAmount.toFixed(2), // Update the discount amount
  //               net_amount: netAmount.toFixed(2) // Update the net amount
  //             };
  //           }
  //           return investigation;
  //         })
  //       };
  //     }
  //     return item;
  //   });

  //   // Calculate the new total price for all lab investigations
  //   const totalInvestigationPrice = updatedTableData[parentIndex].lab_investigation
  //     .reduce((total, item) => total + parseFloat(item.price || 0), 0);

  //   // Calculate the new total discount for all lab investigations
  //   const totalInvestigationDiscount = updatedTableData[parentIndex].lab_investigation
  //     .reduce((total, item) => total + parseFloat(item.discount || 0), 0);

  //   // Calculate the new total discount Amount for all lab investigations
  //   const totalInvestigationDiscountAmount = updatedTableData[parentIndex].lab_investigation
  //     .reduce((total, item) => total + parseFloat(item.discount_amount || 0), 0);

  //   updatedTableData[parentIndex].price = totalInvestigationPrice;
  //   updatedTableData[parentIndex].discount = totalInvestigationDiscount.toFixed(2);
  //   updatedTableData[parentIndex].discount_amount = totalInvestigationDiscountAmount.toFixed(2);

  //   // Calculate the new net_amount for the parent row
  //   const parentNetAmount = totalInvestigationPrice - totalInvestigationDiscount;
  //   updatedTableData[parentIndex].net_amount = parentNetAmount.toFixed(2);

  //   console.log(updatedTableData, "updatedTableData");

  //   // Dispatch the updated data
  //   dispatch(
  //     handlePackageSingleServices({
  //       check: 'invPrice',
  //       data: updatedTableData,
  //     })
  //   );
  //   dispatch(
  //     handlePackageSingleServices({
  //       check: 'calc',
  //       discAmt: false,
  //     })
  //   );
  // };

  const handleInvestigationChange = (row, investigation, field, value) => {
    const updatedData = tableData?.map((item) => {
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
      handlePackageSingleServices({
        check: 'invPrice',
        data: updatedData,
      })
    );
    dispatch(
      handlePackageSingleServices({
        check: 'calc',
        discAmt: false,
      })
    );
  };

  return (
    <>
      <Box sx={tableInputStyle}>
        {/* <StyledDataTable
        title=""
        columns={tableColums}
        data={tableData}
        direction="auto"
        responsive
        subHeaderAlign="right"
        subHeaderWrap
        fixedHeader
        highlightOnHover
        pointerOnHover
      /> */}
        {tableData && tableData.length > 0 ? (
          <Table>
            <TableHead>
              <TableRow>
                <TableCell></TableCell>
                <TableCell>{t('code')}</TableCell>
                <TableCell>{t('description')}</TableCell>
                <TableCell>{t('price')}</TableCell>
                <TableCell>{t('quantity')}</TableCell>
                <TableCell>{t('discount')}</TableCell>
                <TableCell>{t('net_amt')}</TableCell>
                <TableCell>{t('action')}</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {tableData?.map((row, index) => (
                <React.Fragment key={index}>
                  {/* Main row */}
                  <TableRow>
                    <TableCell>
                      {row?.service_type !== 'Laboratory' ? null : (
                        <IconButton onClick={() => handleRowExpand(index)}>
                          {expandedRow === index ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
                        </IconButton>
                      )}
                    </TableCell>
                    <TableCell style={{ width: '7rem' }}>{`SER - ${row?.code || ''}` || '-'}</TableCell>
                    <TableCell style={{ width: '12rem' }}>
                      {<CustomTableCell value={row?.english_description || ''} />}
                    </TableCell>
                    <TableCell>
                      <MuiTextField
                        label=""
                        type="number"
                        disabled={row.service_type === 'Laboratory'}
                        // inputValue={row.service_type === "Laboratory" ? totalPrice : row?.price}
                        inputValue={row?.price}
                        changehandler={(newValue) => handlePrice(row, index, newValue)}
                      />
                    </TableCell>
                    <TableCell>
                      <MuiTextField
                        label=""
                        type="number"
                        inputValue={row?.quantity}
                        changehandler={(newValue) => handleQty(row, index, newValue)}
                      />
                    </TableCell>
                    <TableCell>
                      <TableInputWrapper isStyle={false}>
                        <MuiTextField
                          inputValue={Number(
                            getFixedAmount(row?.discount_type === '%' ? row?.discount : row?.discount_amount)
                          ).toString()}
                          type="number"
                          disabled={row.service_type === 'Laboratory' ? true : false}
                          changehandler={(newValue) => handleDiscountWithType(newValue, row, index)}
                        />
                        {row?.type !== 'Package' && (
                          <Box className="discDropDown">
                            <MuiSelect
                              label=""
                              name="discountType"
                              value={row?.discount_type || '%'}
                              disabled={row.service_type === 'Laboratory' ? true : false}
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
                    <TableCell style={{ width: '8rem' }}>{getFixedAmount(row?.net_amount || 0) || 0}</TableCell>
                    <TableCell>
                      <IconButton onClick={() => handleDeleteRow(row)}>
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>

                  {/* Expanded row */}
                  {expandedRow === index && (
                    <TableRow>
                      <TableCell colSpan={7} style={{ padding: '0px' }}>
                        <div style={{ padding: '0px' }}>
                          <Table>
                            <TableHead>
                              <TableRow>
                                <TableCell>{t('code')}</TableCell>
                                <TableCell>{t('title')}</TableCell>
                                <TableCell>{t('price')}</TableCell>
                                <TableCell>{t('discount')}</TableCell>
                                <TableCell>{t('net_amt')}</TableCell>
                              </TableRow>
                            </TableHead>
                            <TableBody>
                              {row?.lab_investigation.map((investigation) => (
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
        ) : null}
      </Box>
    </>
  );
};

export default AssignedServiceToPackageTable;

// {
//   name: 'Discount',
//   sortable: false,
//   cell: (row, index) => (
//     <MuiTextField
//       label=""
//       type="number"
//       inputValue={row?.discount}
//       changehandler={(newValue) => handleServiceDiscount(row, index, newValue)}
//     />
//   ),
// },
// {
//   name: 'Disc. Amt.',
//   sortable: false,
//   cell: (row, index) => (
//     <MuiTextField
//       label=""
//       type="number"
//       inputValue={row?.discount_amount}
//       changehandler={(newValue) => handleServiceDiscountAmount(row, index, newValue)}
//     />
//   ),
// },
export const inputStyle = {
  width: '100%',
  '.MuiOutlinedInput-root': {
    paddingRight: '0px',
  },

  fieldset: {
    border: 'none',
  },
};
