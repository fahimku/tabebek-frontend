import { Edit, Save } from "@mui/icons-material"
import { IconButton, TextField } from "@mui/material"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { useDispatch } from "react-redux"
import { useSelector } from "react-redux"
import MuiTextField from "src/components/form/MuiTextField"
import { customStyles } from "src/features/billing-new/invoices/invoice-table"
import { StyledDataTable, TableInputWrapper } from "src/services/shared/sharedStyle"
import { handleNote } from "../config/AddUpdateApptSlice"

const EditNotesTable = () => {

    const dispatch = useDispatch();

    const { notes } = useSelector(state => state.AddUpdateApptSlice)

    const [disabled, setDisabled] = useState(false);



    const { watch , control } = useForm({
        defaultValues: {
            note:""
        }
    })

    const handleNoteChanges = (newValue,index) => {
        dispatch(handleNote({
            check:"EDIT_NOTE",newValue, index
        }))
    }


    const tableColumns = [
        {
            name: "Note",
            sortable: false,
            omit: false,
            selector: (row) => row?.note || "",
            cell: (row , index) => {
                return (
                    
                        <TableInputWrapper>
                        <MuiTextField
                            name="note"
                            inputValue={row?.note || ""}
                            disabled={!disabled}
                            type="text"
                            changehandler={(newValue) => handleNoteChanges(newValue,index)} 
                            control={control}
                            rules={{
                                required:false
                            }}
                        />
                       {disabled && ( <IconButton>
                            <Save />
                        </IconButton>
                    )}
                    </TableInputWrapper>
                )
            },
            conditionalCellStyles: [
                {
                    when: (row) => row?.note,
                    style: {
                        padding: '0',
                    },
                },
            ],
        },
        {
            name: "Action",
            button: true,
            allowOverflow: true,
            cell: row => <IconButton disabled={disabled} onClick={()=> setDisabled(!disabled)} >
                <Edit />
            </IconButton>
        }
    ]
  return (
      <StyledDataTable
          title=""
          data={notes}
          columns={tableColumns}
          customStyles={customStyles}
    />
  )
}

export default EditNotesTable