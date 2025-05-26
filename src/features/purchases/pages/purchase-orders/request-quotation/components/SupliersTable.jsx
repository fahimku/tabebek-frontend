import { Delete, Settings } from '@mui/icons-material'
import { Box, IconButton } from '@mui/material'
import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import MuiCheckBox from 'src/components/form/MuiCheckBox'
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal'
import { customStyles } from 'src/features/billing-new/invoices/invoice-table'
import { StyledDataTable } from 'src/services/shared/sharedStyle'
import { handleDeleteSupplierItem } from '../config/RequestQuotationSlice'

const SupliersTable = ({ tableData, setValue , setIsDraft , isViewOnly}) => {

    const dispatch = useDispatch()

    useEffect(() => {
        
        const updatedVendors = tableData?.map(item => ({ vendor_id: item.id }));
        setValue("vendors", updatedVendors);

    },[tableData])


    const [omittedColumns, setOmittedColumns] = useState([]);
    const [open, setOpen] = useState(false);
    
    const handleDeleteAddedItem = (row) => {
        dispatch(handleDeleteSupplierItem(row))  
        setIsDraft(true)
    }


    const tableColumns = [
        
        {
            name: "Code",
            sortable: false,
            omit: false,
            selector: (row) => `VEND- ${row?.code}` || "",
            width:"8rem"
        },
        {
            name: "Name",
            sortable: false,
            omit: false,
            selector: (row) => `${row?.name}` || ""
        },
        {
            name: "Phone",
            sortable: false,
            omit: false,
            selector: (row) => row?.phone ? `${row?.phone ?? "-"}` : "-"
        },
        {
            name: "Email", 
            sortable: false,
            omit: false,
            selector: (row) => row?.email ? `${row?.email ?? "-"}` : "-"
        },
        {
            name: "Send Email",
            sortable: false,
            omit: false,
            selector: (row) => (
                <Box sx={{ paddingLeft: 1.5 }}  >
                    <MuiCheckBox
                        name="send_email"
                        disabled={isViewOnly}
                        rules={{
                            required: false
                        }}
                    />
                </Box>
            )
        },
        {
            name: <IconButton disabled={isViewOnly} onClick={() => {
                setOpen(!open);
            }}>
                <Settings />
            </IconButton>,
            button: true,
            selector: row => (
               isViewOnly ? "" : <IconButton onClick={() => handleDeleteAddedItem(row)} >
                    <Delete />
                </IconButton>
            )
        }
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
          <StyledDataTable
              data={tableData}
              columns={visibleColumns}
              customStyles={customStyles}
          />
          <DataTableSettingModal
              open={open}
              close={() => setOpen(false)}
              tableColums={tableColumns}
              omittedColumns={omittedColumns}
              preDisabled={["Code","ID","Name"]}
              handleCheckboxChange={handleCheckboxChange}
          />
      </>
    )
    
}

export default SupliersTable