import { Delete } from '@mui/icons-material';
import { Box, IconButton, TableCell, TextField } from '@mui/material';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import { StyledDataTable } from 'src/services/shared/sharedStyle';
// import { deleteRow } from "../config/MaterialRequestSlice";

const AddItemsMaterialRequest = ({
  control,
  warehouseList,
  register,
  setValue,
  watch,
  tableData,
  remove,
  setIsDraft,
}) => {
  const tableColumns = [
    {
      name: '#',
      sortable: false,
      omit: false,
      selector: (row, index) => `${index + 1}` || '-',
      width: '5rem',
    },
    {
      name: 'Item',
      sortable: false,
      omit: false,
      selector: (row) => `${row?.product_sku} - ${row?.product_name}` || '-',
    },
    {
      name: 'Req. By',
      sortable: false,
      width: '12.5rem',
      omit: false,
      cell: (row, index) => (
        <Box>
          <CustomDatePicker
            isTable={true}
            control={control}
            name={`items[${index}].required_by`}
            isRequired={false}
            selected={watch(`items[${index}].required_by`)}
            onChange={(newValue) => {
              setValue(`items[${index}].required_by`, newValue);
              setIsDraft(true);
            }}
          />
        </Box>
      ),
      allowOverflow: true,
      minWidth: '12.5rem',
    },
    {
      name: 'Qty.',
      sortable: false,
      omit: false,
      width: '6.25rem',

      cell: (row, index) => (
        <Box>
          <TextField
            {...register(`items[${index}].quantity`)}
            variant="outlined"
            fullWidth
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
            value={watch(`items[${index}].quantity`)}
            onChange={(e) => {
              setValue(`items[${index}].quantity`, e.target.value);
              setIsDraft(true);
            }}
          />
        </Box>
      ),
    },
    {
      name: 'Tar. Warehouse',
      sortable: false,
      omit: false,
      width: '270px',
      cell: (row, index) => (
        <Box width={'100%'}>
          <MuiAutoComplete
            fullWidth
            sx={{
              fieldset: {
                border: 'none',
              },
            }}
            name={`items[${index}].target_warehouse`}
            list={warehouseList}
            getOptionLabel={(option) => option?.name || ''}
            isRequired={false}
            value={watch('set_target_warehouse')}
            changehandler={() => setIsDraft(true)}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Box>
      ),
    },
    {
      name: 'UOM',
      sortable: false,
      omit: false,
      width: '270px',
      cell: (row, index) => (
        <Box width={'100%'}>
          <MuiAutoComplete
            fullWidth
            sx={{
              fieldset: {
                border: 'none',
              },
            }}
            name={`items[${index}].UOM`}
            list={row?.product_variation}
            getOptionLabel={(option) => option.unit_of_information?.unit_type || ''}
            isRequired={false}
            control={control}
            changehandler={() => setIsDraft(true)}
            rules={{
              required: false,
            }}
          />
        </Box>
      ),
      minWidth: '12rem',
    },
    {
      name: 'Rate',
      sortable: false,
      width: '6.25rem',
      omit: false,
      cell: (row, index) => (
        <Box>
          <TextField
            {...register(`items[${index}].rate`)}
            variant="outlined"
            fullWidth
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
              setValue(`items[${index}].rate`, e.target.value);
              setIsDraft(true);
            }}
          />
        </Box>
      ),
    },
    {
      name: 'Actions',
      sortable: false,
      omit: false,
      cell: (row, index) => (
        <IconButton
          disabled={tableData.length < 2}
          onClick={() => {
            // dispatch(deleteRow(row?.id))
            remove(index);
          }}
        >
          <Delete />
        </IconButton>
      ),
      button: true,
    },
  ];

  return (
    <Box sx={{ overflowX: 'auto', overflowY: 'visible' }}>
      {' '}
      <StyledDataTable data={tableData} columns={tableColumns} customStyles={customStyles} />
    </Box>
  );
};

export default AddItemsMaterialRequest;
