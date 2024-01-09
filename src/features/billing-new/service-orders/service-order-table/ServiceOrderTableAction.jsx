import * as React from 'react';
import Menu from '@mui/material/Menu';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { IconButton, MenuItem } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import ServiceOrderDeleteReasonModal from './ServiceOrderDeleteReasonModal';
import { useNavigate } from 'react-router-dom';
import DropDown from 'src/components/ui/DropDown';
import ServiceOrderCancelModal from './ServiceOrderCancelModal';

const ServiceOrderTableAction = ({ row, fetchList }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const { billing_service_orders, draft_invoice } = roleHasPermissionList;

  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  //   console.log(row);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleConsents = () => {
    // dispatch(SingleAptConsentForms(row?.appointment_id))
    //   .unwrap()
    //   .then(({ data }) => {
    //     if (data?.success) {
    //       navigate('/appointment', {
    //         state: {
    //           isApptFromPatientEdit: true,
    //           apptId: row?.appointment_id,
    //         },
    //       });
    //     }
    //   });
  };
  const handleEditServiceOrder = () => {
    navigate(`/update-service-order/${row?.id}`);
  };

  return (
    <div>
      <IconButton
        id="basic-button"
        aria-controls={open ? 'basic-menu' : undefined}
        aria-haspopup="true"
        aria-expanded={open ? 'true' : undefined}
        onClick={handleClick}
      >
        <MoreVertIcon />
      </IconButton>
      <DropDown ddlist={[]} control={anchorEl} setcontrol={setAnchorEl}>
        <MenuItem onClick={() => handleEditServiceOrder()}>Edit</MenuItem>
        {draft_invoice?.add && (
          <MenuItem
            onClick={() => {
              navigate(`/invoice/create-${row?.bill_type?.toLowerCase()}-invoice#${row?.id}`, {
                state: {
                  invBody: {
                    appointment_id: row?.appointment_id,
                    business_unit_id: userData?.default_login_business_unit_id,
                    bill_type: row?.bill_type,
                    practitioner_id: row?.staff_id,
                    patient_id: row?.patient_id,
                    gender: row?.patient_information?.gender,
                  },
                },
              });

              // window.open(`/invoice/create-${row?.patient_type?.toLowerCase()}-invoice#${row?.id}`, '_blank');
            }}
          >
            Create Invoice
          </MenuItem>
        )}
        <MenuItem onClick={() => handleConsents()}>Attached Consents</MenuItem>
        {billing_service_orders?.delete && (
          <ServiceOrderDeleteReasonModal selectedId={row?.id} aptid={row?.appointment_id} fetchList={fetchList} />
        )}
        {billing_service_orders?.delete && (
          <ServiceOrderCancelModal selectedId={row?.id} billType={row?.bill_type} fetchList={fetchList} />
        )}
      </DropDown>
    </div>
  );
};
export default ServiceOrderTableAction;
