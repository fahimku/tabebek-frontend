import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { CloseOnHoldStatusPurchaseOrder, ReopenStatusPurchaseOrder, ViewPurchaseOrder } from "../config/PurchaseOrderApi";
import { UnfoldMore } from "@mui/icons-material";
import MuiSubmitBtn from "src/components/form/MuiSubmitBtn";
import DropDown from "src/components/ui/DropDown";
import { MenuItem } from "@mui/material";
import PurchaseOrderCloseHoldModal from "./PurchaseOrderCloseHoldModal";

export default function PurchaseOrderStatus({row}) {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    
    const [open, setOpen] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [type, setType] = useState('');

    const handleOnHoldOrClosed = (type) => {
        setShowModal(true);
        setType(type);
        setOpen(null);
    };

    const handleReOpenOrResume = () => {
        dispatch(ReopenStatusPurchaseOrder(row?.id))
            .unwrap()
            .then(({ data }) => {
                if (data?.success) {
                    dispatch(ViewPurchaseOrder(row?.id))
                    navigate(`/buying/purchase-orders-view/${row?.id}`, {
                        state: {
                            isView: true,
                            id: row?.id,
                            status: type,
                            fromStatus: true,
                        },
                    });
                }
            });
        setOpen(null);
    };

    return (
        <>
            <MuiSubmitBtn
                text="Status"
                variant="contained"
                type="button"
                width="6rem"
                height="2rem"
                textSize="16px"
                endIcon={<UnfoldMore />}
                onClick={(e) => setOpen(e.currentTarget)}
            />
            <DropDown ddlist={[]} ddWidth="6rem" control={open} setcontrol={setOpen}>
                {row?.status !== 'Closed' && row?.status !== 'On Hold' && (
                    <MenuItem onClick={() => handleOnHoldOrClosed('On Hold')}>Hold on</MenuItem>
                )}
                {row?.status === 'On Hold' && (
                    <MenuItem onClick={() => handleReOpenOrResume()}>Resume</MenuItem>
                )}
                {(row?.status !== 'Closed' || row?.status === 'On Hold') && (
                    <MenuItem onClick={() => handleOnHoldOrClosed('Closed')}>Close</MenuItem>
                )}
                {row?.status === 'Closed' && (
                    <MenuItem onClick={() => handleReOpenOrResume()}>Re-Open</MenuItem>
                )}
            </DropDown>
            {showModal && <PurchaseOrderCloseHoldModal show={showModal} close={() => setShowModal(false)} row={row} status={type} setStatus={setType} />}
        </>
    );
}