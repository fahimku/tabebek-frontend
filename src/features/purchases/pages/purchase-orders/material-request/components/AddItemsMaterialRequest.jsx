import React, { useState } from 'react';
import { Delete } from '@mui/icons-material';
import { Box, IconButton, TableCell, TextField } from '@mui/material';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';

import { useParams } from 'react-router-dom';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import SettingsIcon from '@mui/icons-material/Settings';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';

import CustomDatePicker from 'src/components/form/ReactDatePicker';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import { StyledDataTable, TableInputWrapper } from 'src/services/shared/sharedStyle';
import { handleDeleteRow, handleMtReqActivityLogs, handleQtyItem } from '../config/MaterialRequestSlice';
import moment from 'moment';
import CustomDatePickerFrmHok from 'src/components/form/ReactDatePicker/CustomDatePickerFrmHok'

const AddItemsMaterialRequest = ({
  control,
  warehouseList,
  isViewOnly,
  register,
  setValue,
  watch,
  tableData,
  remove,
  setIsDraft,
  productList
}) => {
  const { id } = useParams();
  const { userData } = useSelector((state) => state.AuthSlice);
  const { singleMtReq } = useSelector((state) => state.MaterialRequestSlice);
  const [open, setOpen] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([]);  

  const dispatch = useDispatch();

  const tableColumns = [
    {
      name: '#',
      sortable: false,
      omit: false,
      selector: (row, index) => index + 1 + ".",
      width: '4rem',
    },
    {
      name: 'Target Warehouse',
      sortable: false,
      omit: false,
      // width: '12rem',
      cell: (row, index) => (
        <Box width={'100%'}>
          <TableInputWrapper isStyle={isViewOnly}>
            <MuiAutoComplete
              fullWidth
              sx={{
                fieldset: {
                  border: 'none',
                },
              }}
              name={`items.${index}.target_warehouse`}
              list={warehouseList}
              getOptionLabel={(option) => option?.name || ''}
              isRequired={false}
              disabled={isViewOnly}
              isOptionEqualToValue={(option, value) => option?.name === value?.name}
              value={`items.${index}.target_warehouse`}
              changehandler={(newValue) => {
                if (id && !row.newAdded) {
                  const item = singleMtReq?.items?.find((v) => v.id === row.id);
                  dispatch(
                    handleMtReqActivityLogs({
                      check: 'addUpdate',
                      id:
                        `${row?.product_sku || row?.reference_information?.product_sku || ''} - ${row?.product_name || row?.reference_information?.product_name || ''} - ` +
                        (index + 1) +
                        ` - Target Warehouse`,
                      newLog: newValue?.name || 'N/A',
                      updatedBy: userData?.name,
                      prevValue: item?.target_warehouse_information?.name || 'N/A',
                    })
                  );
                }

                setIsDraft(true);
              }}
              control={control}
              rules={{
                required: false,
              }}
            />
          </TableInputWrapper>
        </Box>
      ),
    },
    {
      name: 'Item Code',
      sortable: false,
      omit: false,
      // minWidth: '15rem',
      cell: (row, index) => (
        <Box width={'100%'}>
          <TableInputWrapper isStyle={isViewOnly}>
            <MuiAutoComplete
              fullWidth
              sx={{
                fieldset: {
                  border: 'none',
                },
              }}
              name={`items.${index}.item_code`}
              list={productList || []}
              getOptionLabel={(option) => option?.product_name ? option?.product_code ? `${option?.product_code} - ${option?.product_name}` : option?.product_name : ""}
              isRequired={false}
              disabled={isViewOnly}
              isOptionEqualToValue={(option, value) => option.product_name === value?.product_name}
              value={`items.${index}.item_code`}
              changehandler={(newValue) => {
                setValue(`items[${index}].rate`, "");
                setValue(`items[${index}].UOM`, null);
                if (id && !row.newAdded) {
                  const item = singleMtReq?.items?.find((v) => v.id === row.id);
                  // dispatch(
                  //   handleMtReqActivityLogs({
                  //     check: 'addUpdate',
                  //     id:
                  //       `${row?.product_sku || row?.reference_information?.product_sku || ''} - ${row?.product_name || row?.reference_information?.product_name || ''} - ` +
                  //       (index + 1) +
                  //       ` - Target Warehouse`,
                  //     newLog: newValue?.name || 'N/A',
                  //     updatedBy: userData?.name,
                  //     prevValue: item?.target_warehouse_information?.name || 'N/A',
                  //   })
                  // );
                }

                setIsDraft(true);
              }}
              control={control}
              rules={{
                required: false,
              }}
            />
          </TableInputWrapper>
        </Box>
      ),
    },
    {
      name: 'UOM',
      sortable: false,
      omit: false,
      // minWidth: '12rem',
      cell: (row, index) => (<>        
        <Box width={'100%'}>
          <TableInputWrapper isStyle={isViewOnly}>
            <MuiAutoComplete
              disabled={(isViewOnly) || (row?.item_code ? false : true)}
              fullWidth
              name={`items[${index}].UOM`}
              // getOptionLabel={(option) => option?.unit_type_id ? `${option?.unit_type_id} - ${option?.unit_type}` : ""}
              getOptionLabel={(option) => option?.unit_type_id ? `${option?.unit_type}` : ""}
              isOptionEqualToValue={(option, value) => option.unit_type_id === value?.unit_type_id}
              list={row?.item_code?.unit_types || []}
              value={row?.item_code}
              isRequired={false}
              control={control}
              changehandler={(newValue) => {
                setValue(`items[${index}].rate`, newValue?.price ? `${newValue?.price}` : "");
                if (id && !row.newAdded) {
                  const item = singleMtReq?.items?.find((v) => v.id === row.id);
                  // dispatch(
                  //   handleMtReqActivityLogs({
                  //     check: 'addUpdate',
                  //     id:
                  //       `${row?.product_sku || row?.reference_information?.product_sku || ''} - ${row?.product_name || row?.reference_information?.product_name || ''} - ` +
                  //       (index + 1) +
                  //       ` - UOM`,
                  //     newLog: newValue?.unit_of_information?.unit_type || 'N/A',
                  //     updatedBy: userData?.name,
                  //     prevValue: item?.unit_of_measure_infromation?.unit_type || 'N/A',
                  //   })
                  // );
                }

                setIsDraft(true);
              }}
              rules={{
                required: false,
              }}
            />
          </TableInputWrapper>
        </Box>
        </>
      ),
    },
    {
      name: 'Required Date',
      sortable: false,
      // width: '12.5rem',
      omit: false,
      cell: (row, index) => (
        <Box>
          <CustomDatePickerFrmHok
            isTable={true}
            label=""
            disabled={isViewOnly}
            readonly={isViewOnly}
            control={control}
            name={`items.${index}.required_by`}
            isRequired={false}
            selected={watch(`items.${index}.required_by`)}
            onChange={(newValue) => {
              if (id && !row.newAdded) {
                const item = singleMtReq?.items?.find((v) => v.id === row.id);
                dispatch(
                  handleMtReqActivityLogs({
                    check: 'addUpdate',
                    id:
                      `${row?.product_sku || row?.reference_information?.product_sku || ''} - ${row?.product_name || row?.reference_information?.product_name || ''} - ` +
                      (index + 1) +
                      ` - Required Date`,
                    newLog: newValue ? moment(newValue).format('DD-MM-YYYY') : 'N/A',
                    updatedBy: userData?.name,
                    prevValue: item?.required_by ? moment(item?.required_by).format('DD-MM-YYYY') : 'N/A',
                  })
                );
              }
              setValue(`items[${index}].required_by`, newValue);
              setIsDraft(true);
            }}
          />
        </Box>
      ),
      allowOverflow: true,
      // minWidth: '12.5rem',
    },
    {
      name: 'Qty.',
      sortable: false,
      omit: false,
      // width: '6.25rem',

      cell: (row, index) => (
        <Box>
          <TextField
            {...register(`items[${index}].quantity`)}
            variant="outlined"
            fullWidth
            size="small"
            type="text"
            disabled={isViewOnly}
            sx={{
              fieldset: {
                border: 'none',
              },
            }}
            InputLabelProps={{
              shrink: true,
            }}
            value={row?.quantity}
            onChange={(e) => {
              const value = e.target.value;
              // Regex to allow only positive whole numbers
              const regex = /^[0-9]*$/;
              
              if (!regex.test(value)) {
                return; // Exit if the value doesn't match the regex
              }
              
              dispatch(handleQtyItem({ check: "QTY", value: row, qty: value }));
              
              if (id && !row.newAdded) {
                const item = singleMtReq?.items?.find((v) => v.id === row.id);
                dispatch(
                  handleMtReqActivityLogs({
                    check: 'addUpdate',
                    id:
                      `${row?.product_sku || row?.reference_information?.product_sku || ''} - ${row?.product_name || row?.reference_information?.product_name || ''} - ` +
                      (index + 1) +
                      ` - Quantity`,
                    newLog: value || 'N/A',
                    updatedBy: userData?.name,
                    prevValue: item?.quantity || 'N/A',
                  })
                );
              }
              
              setValue(`items[${index}].quantity`, value);
              setIsDraft(true);
            }}
          />
        </Box>
      ),
    },  
    {
      name: 'Basic Rate (as per Stock UO)',
      sortable: false,
      // width: '6.25rem',
      omit: false,
      cell: (row, index) => (
        <Box>
          <TextField
            {...register(`items[${index}].rate`)}
            variant="outlined"
            fullWidth
            disabled={isViewOnly}
            size="small"
            type="text"
            sx={{
              fieldset: {
                border: 'none',
              },
            }}
            InputLabelProps={{
              shrink: true,
            }}
            value={watch(`items[${index}].rate`)}
            onChange={(e) => {
              const value = e.target.value;

              // Regex to allow positive numbers with optional decimal
              const regex = /^[0-9]*\.?[0-9]*$/;

              if (!regex.test(value)) {
                return; // Exit if the value doesn't match the regex
              }

              if (id && !row.newAdded) {
                const item = singleMtReq?.items?.find((v) => v.id === row.id);
                dispatch(
                  handleMtReqActivityLogs({
                    check: 'addUpdate',
                    id:
                      `${row?.product_sku || row?.reference_information?.product_sku || ''} - ${row?.product_name || row?.reference_information?.product_name || ''} - ` +
                      (index + 1) +
                      ` - Rate`,
                    newLog: value || 'N/A',
                    updatedBy: userData?.name,
                    prevValue: item?.price || 'N/A',
                  })
                );
              }

              setValue(`items[${index}].rate`, value);
              setIsDraft(true);
            }}
          />
        </Box>
      ),
    },
    // {
    //   name: 'Actions',
    //   sortable: false,
    //   omit: isViewOnly ? true : false,
    //   cell: (row, index) => (
    //     <IconButton
    //       disabled={tableData.length < 1}
    //       onClick={() => {
    //         if (id) {
    //           dispatch(
    //             handleMtReqActivityLogs({
    //               check: 'addUpdate',
    //               id: `Delete Row ${row?.product_sku || row?.reference_information?.product_sku || ''} - ${row?.product_name || row?.reference_information?.product_name || ''}`,
    //               newLog: '',
    //               updatedBy: userData?.name,
    //               prevValue: '',
    //             })
    //           );
    //         }
    //         dispatch(handleDeleteRow(row?.id));
    //         setIsDraft(true);
    //         remove(index);
    //       }}
    //     >
    //       <Delete />
    //     </IconButton>
    //   ),
    //   button: true,
    // },
    {
      name: (
        <>
          <IconButton
            disabled={isViewOnly}
            onClick={() => {
              setOpen(!open);
            }}
          >
            <SettingsIcon />
          </IconButton>
        </>
      ),
      cell: (row, index) => (
        <IconButton
          disabled={(tableData.length === 1) || isViewOnly}
          onClick={() => {
            if (id) {
              dispatch(
                handleMtReqActivityLogs({
                  check: 'addUpdate',
                  id: `Delete Row ${row?.product_sku || row?.reference_information?.product_sku || ''} - ${row?.product_name || row?.reference_information?.product_name || ''}`,
                  newLog: '',
                  updatedBy: userData?.name,
                  prevValue: '',
                })
              );
              dispatch(handleDeleteRow(row?.id));
            }
            setIsDraft(true);
            remove(index);
          }}
        >
          <Delete />
        </IconButton>
      ),
      allowOverflow: true,
      button: true,
    },
  ];

  const visibleColumns = tableColumns.filter((column) => !omittedColumns?.includes(column?.name));
  const handleCheckboxChange = (columnName) => {
    // Toggle the visibility of the column
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };
  
  return (
    <>
      <StyledDataTable  keyField="id" data={tableData} columns={visibleColumns} customStyles={customStyles} />
      <DataTableSettingModal
        open={open}
        close={() => setOpen(false)}
        tableColums={tableColumns}
        omittedColumns={omittedColumns}
        preDisabled={['#', 'Target Warehouse', 'Item Code', 'UOM']}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default AddItemsMaterialRequest;
