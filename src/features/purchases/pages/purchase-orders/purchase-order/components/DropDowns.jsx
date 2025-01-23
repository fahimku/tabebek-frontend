import MenuItem from '@mui/material/MenuItem';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import UnfoldMoreIcon from '@mui/icons-material/UnfoldMore';
import DropDown from 'src/components/ui/DropDown';
import { useState } from 'react';
import PurchaseOrderCloseHoldModal from './PurchaseOrderCloseHoldModal';
import { useDispatch } from 'react-redux';
import { ReopenStatusPurchaseOrder, ViewPurchaseOrder } from '../config/PurchaseOrderApi';


export default function DropDowns({row}) {
  
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);

  const [show, setShow] = useState(false)
  const [status, setStatus] = useState("")

  const close = () => {
    setShow(false)
  }

  const handleOnHold = () => {
    if (row?.status === "On Hold") {
      dispatch(ReopenStatusPurchaseOrder(row?.id)).unwrap().then(({data}) =>{
        if (data?.success) {
          dispatch(ViewPurchaseOrder(row?.id)).unwrap().then(({ data }) => {
            if (data?.success) {
              setOpen(null)
            }
          })
        }
      })
    } else {
      setStatus("On Hold");
      setShow(true)
      setOpen(null)
    }
  }
  
  const handleClose = () => {
    if (row?.status === "Closed") {
      dispatch(ReopenStatusPurchaseOrder(row?.id)).unwrap().then(({ data }) => {
        if (data?.success) {
          dispatch(ViewPurchaseOrder(row?.id)).unwrap().then(({ data }) => {
            if (data?.success) {
              setOpen(null)
            }
          })
        }
      })
    } else {
      setStatus("Closed");
      setShow(true)
      setOpen(null)
    }
  } 
  
  return (

    
    row?.status !== "Cancelled" &&
    <>
        <MuiSubmitBtn
          text="Staus"
          variant="contained"
          type="button"
          width="10rem"
          height="2rem"
          textSize="1rem"
          endIcon={<UnfoldMoreIcon />}
          onClick={(e) => setOpen(e.currentTarget)}
        />
        <DropDown ddlist={[]} control={open} setcontrol={setOpen}>
        {row?.status !== "Closed" && (
          <MenuItem onClick={handleOnHold} >{row?.status === "On Hold" ? "Resume" : "On Hold"} </MenuItem>
        )}
        <MenuItem onClick={handleClose} >{row?.status === "Closed" ? "Reopen" : "Close"}</MenuItem>
        </DropDown>
        <PurchaseOrderCloseHoldModal show={show} close={close} row={row} status={status} setStatus={setStatus} />
      </>
      
        
  );
}
