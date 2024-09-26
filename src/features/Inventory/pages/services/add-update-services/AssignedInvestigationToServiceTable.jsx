import React, {useState, useEffect } from 'react';
import { Box, IconButton, MenuItem,Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';
import { StyledDataTable, tableInputStyle, TableInputWrapper } from 'src/services/shared/sharedStyle';
import DeleteIcon from '@mui/icons-material/Delete';
import { useDispatch } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { handleServiceSingleInvestigation } from '../config/ServiceSlice';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import MuiSelect from 'src/components/form/MuiSelect';
import { t } from 'i18next';
import { getFixedAmount } from 'src/constants/helper';
import { labInvestigationDeleteServices } from '../config/ServicesApi';
import MuiModal from 'src/components/ui/MuiModal';

// const groupByLabTest = (data) => {
//   return data.reduce((groups, item) => {
//     const labTestTitle = item?.lab_test_information?.title;
//     if (!groups[labTestTitle]) {
//       groups[labTestTitle] = [];
//     }
//     groups[labTestTitle].push(item);
//     return groups;
//   }, {});
// };

// const groupDataByLabTest = (data) => {
//   return data.reduce((acc, currentItem) => {
//     const { lab_test_id, lab_test_information } = currentItem;
//     const labTestTitle = lab_test_information?.title;

//     if (!acc[labTestTitle]) {
//       acc[labTestTitle] = [];
//     }
//     acc[labTestTitle].push(currentItem);
//     return acc;
//   }, {});
// };

const AssignedInvestigationToServiceTable = ({ tableData }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [selectedItem, setSelectedItem] = useState();

  useEffect(() => {
    if (isConfirm) {
      dispatch(
        labInvestigationDeleteServices({id : selectedItem})
      )
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            // dispatch(
            //   handleServicesTable({
            //     sId: selectedItem?.id,
            //     flag: 'Active',
            //   })
            // );
            
            dispatch(
              handleServiceSingleInvestigation({
                check: 'delete',
                actionId: selectedItem,
              })
            );
            dispatch(
              handleServiceSingleInvestigation({
                check: 'calc',
                discAmt: false,
              })
            );
            setSelectedItem();
            setIsConfirm(false);
            setOpenDelete(false);
          }
        });
    }
  }, [isConfirm]);
  

  const handleServiceDiscount = (item, index, newValue) => {
    if (newValue < 0 || newValue > 100) return;
    // if (newValue <= (item?.max_discount || 0)) {
    dispatch(
      handleServiceSingleInvestigation({
        check: 'discount',
        newValue: newValue,
        id: item.id,
        // index,
      })
    );
    dispatch(
      handleServiceSingleInvestigation({
        check: 'calc',
        discAmt: false,
      })
    );
    // } else {
    //   toast.warn(`maximum service discount is ${item?.max_discount || 0}`);
    // }
    // need to be open here in future need to keep in setting (waheed sir)
  };

  const handleServiceDiscountAmount = (item, index, newValue) => {
    if (newValue < 0 || newValue > item?.net_amount) return;
    // if (newValue <= (item?.max_discount_amount || 0)) {
    dispatch(
      handleServiceSingleInvestigation({
        check: 'amount',
        newValue,
        id: item.id,
        // index,
      })
    );
    dispatch(
      handleServiceSingleInvestigation({
        check: 'calc',
        discAmt: true,
      })
    );
    // } else {
    //   toast.warn(`maximum service discount amount is ${item?.max_discount_amount || 0}`);
    // }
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

  const handleDiscType = (newValue, index, item) => {
    dispatch(
      handleServiceSingleInvestigation({
        check: 'discType',
        newValue,
        id: item.id,
        // index,
      })
    );

    dispatch(
      handleServiceSingleInvestigation({
        check: 'calc',
        discAmt: newValue === '%' ? false : true,
      })
    );
  };

  const handlePrice = (item, index, newValue) => {
    if (newValue < 1) return;

    dispatch(
      handleServiceSingleInvestigation({
        check: 'price',
        newValue,
        id: item.id,  // Use item.id instead of index
      })
    );
    
    dispatch(
      handleServiceSingleInvestigation({
        check: 'calc',
        discAmt: false,
      })
    );
  };

  const handleQty = (item, index, newValue) => {
    if (newValue < 1) return;

    dispatch(
      handleServiceSingleInvestigation({
        check: 'quantity',
        newValue,
        index,
        item,
      })
    );
    dispatch(
      handleServiceSingleInvestigation({
        check: 'calc',
        discAmt: false,
      })
    );
  };

  const handleDeleteRow = (row) => {    
    if(id) {
      setSelectedItem(row?.id)
      setOpenDelete(true);
    } else {
      dispatch(
        handleServiceSingleInvestigation({
          check: 'delete',
          actionId: row?.id,
        })
      );
      dispatch(
        handleServiceSingleInvestigation({
          check: 'calc',
          discAmt: false,
        })
      );
    }
  };

  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      selector: (row) => `INVG - ${row?.code}` || '',
    },
    {
      name: 'Name',
      sortable: false,
      cell: (row) => <CustomTableCell value={row?.title || ''} />,
      selector: (row) => row?.title || '-',
    },
    {
      name: 'Price',
      sortable: false,
      cell: (row, index) => (
        <MuiTextField
          label=""
          type="number"
          // disabled={true}
          inputValue={row?.price}
          changehandler={(newValue) => handlePrice(row, index, newValue)}
        />
      ),
    },
    {
      name: t('discount'),
      sortable: false,
      omit: false,
      selector: (row) => (row?.discount_type === '%' ? row?.discount : row?.discount_amount || 0),
      cell: (row, index) => (
        <TableInputWrapper isStyle={false}>
          <MuiTextField
            inputValue={Number(
              getFixedAmount(row?.discount_type === '%' ? row?.discount : row?.discount_amount)
            ).toString()}
            type="number"
            disabled={false}
            changehandler={(newValue) => handleDiscountWithType(newValue, row, index)}
          />
            <Box className="discDropDown">
              <MuiSelect
                label=""
                name="discountType"
                value={row?.discount_type || '%'}
                changeHandler={(newValue) => handleDiscType(newValue, index, row)}
              >
                {['%', 'AMT'].map((option) => (
                  <MenuItem key={option} value={option}>
                    {option}
                  </MenuItem>
                ))}
              </MuiSelect>
            </Box>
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
      name: 'Net Amt.',
      sortable: false,
      selector: (row) => getFixedAmount(row?.net_amount || 0) || 0,
    },
    {
      name: 'Action',
      cell: (row) => (
        <IconButton onClick={() => handleDeleteRow(row)}>
          <DeleteIcon />
        </IconButton>
      ),
      allowOverflow: true,
      button: true,
    },
  ];  

  const GroupedTable = ({ data, columns }) => {
    let lastLabTestTitle = null;
    const isEmpty = data?.length === 0;
  
    if (isEmpty) {
      return null;
    }    
  
    return (
      <TableContainer component={Paper}>
        <Table stickyHeader>
            <TableRow>
              {columns?.map((column, index) => (
                <TableCell style={{ fontWeight: 'bold', backgroundColor: '#f5f5f5', width: "20%" }} key={index}>
                  {column.name}
                </TableCell>
              ))}
            </TableRow>
          <TableBody>
            {data?.map((row, rowIndex) => {
              const isNewSection = row.lab_test_information.title !== lastLabTestTitle;
              lastLabTestTitle = row.lab_test_information.title;
  
              return (
                <React.Fragment key={row?.id}>
                  {isNewSection && (
                    <TableRow>
                      <TableCell colSpan={columns?.length} style={{ fontWeight: 'bold', backgroundColor: '#f5f5f5' }}>
                        {row?.lab_test_information.title}
                      </TableCell>
                    </TableRow>
                  )}
                  <TableRow>
                    {columns?.map((column, colIndex) => (
                      <TableCell key={colIndex}>
                        {column?.cell ? column?.cell(row) : column?.selector(row)}
                      </TableCell>
                    ))}
                  </TableRow>
                </React.Fragment>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    );
  };

  // const GroupedTable = ({ data, columns }) => {
  //   const groupedData = groupDataByLabTestId(data);
  //   const isEmpty = data?.length === 0;
  
  //   if (isEmpty) {
  //     return null;
  //   }
  
  //   return (
  //     <TableContainer component={Paper}>
  //       <Table stickyHeader>
  //         <TableBody>
  //           {Object.keys(groupedData).map((labTestId) => {
  //             const rows = groupedData[labTestId];
  //             const { lab_test_information } = rows[0];
  
  //             return (
  //               <React.Fragment key={labTestId}>
  //                 {/* Group Header */}
  //                 <TableRow>
  //                   <TableCell colSpan={columns.length} style={{ fontWeight: 'bold', backgroundColor: '#f5f5f5' }}>
  //                     {lab_test_information.title}
  //                   </TableCell>
  //                 </TableRow>
  
  //                 {/* Group Rows */}
  //                 {rows.map((row) => (
  //                   <TableRow key={row.id}>
  //                     {columns?.map((column, colIndex) => (
  //                       <TableCell key={colIndex}>
  //                         {column.cell ? column?.cell(row) : column?.selector(row)}
  //                       </TableCell>
  //                     ))}
  //                   </TableRow>
  //                 ))}
  //               </React.Fragment>
  //             );
  //           })}
  //         </TableBody>
  //       </Table>
  //     </TableContainer>
  //   );
  // };

  const groupDataByLabTestId = (data) => {
    return data.reduce((acc, item) => {
      const { lab_test_id } = item;
      if (!acc[lab_test_id]) {
        acc[lab_test_id] = [];
      }
      acc[lab_test_id].push(item);
      return acc;
    }, {});
  };
  
  
  return (
    <>
      <Box sx={tableInputStyle}>
          <GroupedTable data={tableData} columns={tableColums} />
      </Box>
      {openDelete && (
        <MuiModal size="xs" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
          <Typography align="center">{t('delete_confirmation_msg')}</Typography>
        </MuiModal>
      )}
    </>
  );
};

export default AssignedInvestigationToServiceTable;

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
