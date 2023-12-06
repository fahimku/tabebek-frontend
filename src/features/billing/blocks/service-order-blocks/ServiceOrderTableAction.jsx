import * as React from 'react';
import Menu from '@mui/material/Menu';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { IconButton, MenuItem } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import ServiceOrderDeleteReasonModal from './ServiceOrderDeleteReasonModal';
import { useNavigate } from 'react-router-dom';
import ServiceOrderView from './ServiceOrderView';
// import { SingleAptConsentForms } from 'src/features/schedules/pages/appointments/config/AppointmentApi';

const ServiceOrderTableAction = ({ row, fetchList }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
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
      <Menu
        id="basic-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        MenuListProps={{
          'aria-labelledby': 'basic-button',
        }}
      >
        {draft_invoice?.add && (
          <MenuItem
            onClick={() => {
              navigate(`/invoice/create-${row?.patient_type?.toLowerCase()}-invoice#${row?.id}`);
              // window.open(`/invoice/create-${row?.patient_type?.toLowerCase()}-invoice#${row?.id}`, '_blank');
            }}
          >
            Create Invoice
          </MenuItem>
        )}
        {billing_service_orders?.view && <ServiceOrderView selectedItemId={row?.id} fetchList={fetchList} />}
        <MenuItem onClick={() => handleConsents()}>Attached Consents</MenuItem>
        {billing_service_orders?.delete && (
          <ServiceOrderDeleteReasonModal serviceid="" aptid={row?.id} fetchList={fetchList} />
        )}
      </Menu>
    </div>
  );
};
export default ServiceOrderTableAction;
