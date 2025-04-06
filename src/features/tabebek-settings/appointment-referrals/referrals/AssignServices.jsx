import { Box, Grid, IconButton, MenuItem } from '@mui/material'
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import AssignServicesModal from "./AssignServicesModal"
import { useCallback, useMemo, useState } from 'react';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { StyledDataTable, TableInputWrapper } from 'src/services/shared/sharedStyle';
import { useForm } from 'react-hook-form';
import MuiSelect from "src/components/form/MuiSelect";
import MuiTextField from "src/components/form/MuiTextField";
import { useSelector } from 'react-redux';
import { fNumber } from 'src/utils/formatNumber';
import { useDispatch } from 'react-redux';
import { handleAddServices } from './config/ReferralSettingSlice';
import { getFixedAmount } from 'src/constants/helper';
import { Delete, Settings } from '@mui/icons-material';
const AssignServices = () => {
  const dispatch = useDispatch();
  const { selectedServices } = useSelector(state => state.ReferralSettingSlice);

  const [selectedRows, setSelectedRows] = useState([]);

  const handlePrice = (index, newValue) => {
    dispatch(handleAddServices({
      check: "ADD_PRICE",
      newValue,
      index
    }))
  }

  const handleQty = (index, newValue) => {
    dispatch(handleAddServices({
      check: "ADD_QTY",
      newValue,
      index
    }))
  }

  const handleDiscAmount = (index, newValue) => {
    if (newValue < 0) return;
    dispatch(handleAddServices({
      check: "DISC_AMT",
      newValue,
      index
    }))
  }
  const handleDiscType = (index, newValue) => {
    dispatch(handleAddServices({
      check: "DISC_TYPE",
      newValue,
      index
    }))
  }

  const handleServiceDelete = row => {
    dispatch(handleAddServices({
      check: "DELETE",
      newValue: row
    }))
  }

  const [open, setOpen] = useState(false);

  const { control, watch, setValue } = useForm({
    defaultValues: {
      discount_type: '%',
      discount: ''
    }
  })
  const handleRowSelected = useCallback((state) => {
    setSelectedRows(state.selectedRows);
  }, []);


  const handleApplyDiscount = useCallback(() => {
    selectedRows.forEach(row => {
      const serviceIndex = selectedServices.findIndex(s => s.id === row.id);
      if (serviceIndex === -1) return;

      // Update discount type
      dispatch(handleAddServices({
        check: "DISC_TYPE",
        newValue: watch("discount_type"),
        index: serviceIndex
      }));

      // Update discount value
      dispatch(handleAddServices({
        check: "DISC_AMT",
        newValue: watch("discount"),
        index: serviceIndex
      }));
    });
    setSelectedRows([])
  }, [selectedRows, selectedServices, dispatch]);



  const tableColumns = [
    {
      name: "Code",
      sortable: false,
      omit: false,
      selector: row => `SER - ${row?.code || row?.service_information?.code}` || ''
    },
    {
      name: "Desc.",
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.english_description || row?.service_information?.english_description} />,
      selector: (row) => row?.english_description || '',
    },
    {
      name: "Price",
      sortable: false,
      omit: false,
      selector: (row) => row?.price ?? 0,
      cell: (row, index) => {
        return (
          <TableInputWrapper>
            <MuiTextField
              inputValue={Math.round(row?.price)}
              type="number"
              changehandler={(newValue) => handlePrice(index, newValue)}
            />
          </TableInputWrapper>
        )
      },
      conditionalCellStyles: [
        {
          when: (row) => row?.quantity,
          style: {
            padding: '0',
          },
        },
      ],
    },
    // {
    //   name: "Quantity",
    //   sortable: false,
    //   omit: false,
    //   selector: row => row?.quantity || 1,
    //   cell: (row, index) => {
    //     return (
    //       <TableInputWrapper>
    //         <MuiTextField
    //           inputValue={Math.round(row?.quantity)}
    //           type="number"
    //           changehandler={(newValue) => handleQty(index, newValue)}
    //         />
    //       </TableInputWrapper>
    //     )
    //   },
    //   conditionalCellStyles: [
    //     {
    //       when: (row) => row?.quantity,
    //       style: {
    //         padding: '0',
    //       },
    //     },
    //   ],
    // },
    // {
    //   name: "Gross",
    //   sortable: false,
    //   omit: false,
    //   selector: row => row?.gross_amount || 0
    // },
    {
      name: "Disc.",
      sortable: false,
      omit: false,
      selector: (row) => (row?.discount_type === '%' ? row?.discount : row?.discount_amount || 0),
      cell: (row, index) => {
        return (
          <TableInputWrapper>
            <MuiTextField
              inputValue={Number(
                getFixedAmount(row?.discount_type === '%' ? row?.discount : row?.discount_amount)
              ).toString()}
              type="number"
              changehandler={(newValue) => handleDiscAmount(index, newValue)}
            />
            <Box className="discDropDown">
              <MuiSelect
                label=""
                name="discountType"
                value={row?.discount_type || '%'}
                changeHandler={(newValue) => handleDiscType(index, newValue)}
              >
                {['%', 'AMT'].map((option) => (
                  <MenuItem key={option} value={option}>
                    {option}
                  </MenuItem>
                ))}
              </MuiSelect>
            </Box>
          </TableInputWrapper>
        );
      },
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
    //   name: "Vat",
    //   sortable: false,
    //   omit: false,
    //   cell: row => row?.tax_information?.precentage || 0
    // },
    // {
    //   name: "Vat Amt.",
    //   sortable: false,
    //   omit: false,
    //   cell: row => fNumber(row?.vat_amount) || 0
    // },
    {
      name: "Net. Amt.",
      sortable: false,
      omit: false,
      cell: row => fNumber(row?.net_amount) || 0
    },
    {
      name: <IconButton>
        <Settings />
      </IconButton>,
      allowOverflow: true,
      button: true,
      cell: (row) => (
        <IconButton onClick={() => handleServiceDelete(row)}>
          <Delete />
        </IconButton>
      )
    }
  ]

  console.log(watch("discount_type"))

  const filters = (
    <Grid container marginTop spacing={2} component="form" noValidate>
      <Grid item xs={12} md={4} sm={6} display="flex">
        {/* Discount Input Field */}
        <Box
          sx={{
            width: '75%',
            '.MuiOutlinedInput-root fieldset': {
              borderRadius: '4px 0 0 4px !important',
            },
          }}
        >
          <MuiTextField
            label={`Discount ${watch("discount_type")}`}
            name="discount"
            type="number"
            inputValue={watch("discount")}
            changehandler={(newValue) => {
              const discountType = watch("discount_type");

              if (discountType === "%") {
                // Ensure discount does not exceed 100%
                setValue("discount", Math.min(newValue, 100));
              } else {
                // Ensure discount does not go negative
                setValue("discount", Math.max(0, newValue));
              }
            }}
            control={control}
            rules={{ required: false }}
          />
        </Box>

        {/* Discount Type Selector */}
        <Box
          sx={{
            width: '25%',
            '.MuiOutlinedInput-notchedOutline': {
              borderRadius: '0 4px 4px 0 !important',
            },
          }}
        >
          <MuiSelect
            label=""
            name="discount_type"
            control={control}
            rules={{ required: false }}
          >
            {["%", "AMT"].map((option) => (
              <MenuItem key={option} value={option}>
                {option}
              </MenuItem>
            ))}
          </MuiSelect>
        </Box>
      </Grid>

      {/* Apply Button */}
      <Grid item xs={12} md={4} sm={6}>
        <MuiSubmitBtn
          onClick={handleApplyDiscount}
          type="button"
          variant="contained"
          text={"Apply"}
        />
      </Grid>
    </Grid>
  );





  return (
    <Box marginTop={2} marginBottom={1} >
      <MuiSubmitBtn
        variant="text"
        type="button"
        marginLeft="0"
        text="Assign Services"
        onClick={() => setOpen(true)}
      />
      {selectedServices?.length > 0 && filters}
      <Box marginTop={2} >
        <StyledDataTable
          title={''}
          columns={tableColumns}
          data={selectedServices}
          pagination
          paginationComponent={DataTablePagination}
          direction="auto"
          responsive
          subHeaderAlign="right"
          subHeaderWrap
          fixedHeader
          highlightOnHover
          pointerOnHover
          onSelectedRowsChange={handleRowSelected}
          selectableRows={selectedRows}
        // contextActions={contextActions}
        />
      </Box>

      <AssignServicesModal open={open} close={() => setOpen(false)} />
    </Box>
  )
}

export default AssignServices