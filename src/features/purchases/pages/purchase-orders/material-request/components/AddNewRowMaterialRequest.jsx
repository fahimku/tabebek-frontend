import { AddBox } from "@mui/icons-material";
import { IconButton } from "@mui/material";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux"
import MuiSideModal from "src/components/ui/MuiSideModal"
import { customStyles } from "src/features/billing-new/invoices/invoice-table";
import { StyledDataTable } from "src/services/shared/sharedStyle";
import { GetSingleProduct, SearchProduct } from "../config/MaterialRequestApi";


const AddNewMaterialRequestAction = ({ row, setIsDraft, setOpenModal }) => {
    const dispatch = useDispatch();



    return (
        <IconButton onClick={() => dispatch(GetSingleProduct(row?.id)).unwrap().then(({ data }) => {
            if (data?.success) {
                setOpenModal(false)
                setIsDraft(true)
            }
        })}>
            <AddBox />
        </IconButton>
    )
}

const AddNewRowMaterialRequest = ({ openModal, setOpenModal , setIsDraft}) => {
    const dispatch = useDispatch();
    const { rowsList } = useSelector(state => state.MaterialRequestSlice);

    const body = {
        search: "",
        start_point: 0,
        limit:100
    }
    useEffect(() => {

        dispatch(SearchProduct(body))
    },[])

    const tableColumns = [
        {
            name: "Id",
            sortable: false,
            omit: false,
            selector:row => `${row?.id}`
        },
        {
            name: "Product Name",
            sortable: false,
            omit: false,
            selector: row => `${row?.product_name}`
        },
        {
            name: "unit_type",
            sortable: false,
            omit: false,
            selector: row => `${row?.unit_type}`
        }, {
            name: "Action",
            cell: row => <AddNewMaterialRequestAction setOpenModal={setOpenModal} setIsDraft={setIsDraft} row={row} />,
            allowOverflow: true,
            button:true
        }
    ]

  return (
      <MuiSideModal open={openModal} close={() => setOpenModal(false)} title="Products"  >
          <StyledDataTable
              data={rowsList}
              columns={tableColumns}
              customStyles={customStyles}
          />
      </MuiSideModal>
  )
}

export default AddNewRowMaterialRequest


