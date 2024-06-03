import * as React from 'react';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { Box, IconButton, MenuItem, Typography } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import DropDown from 'src/components/ui/DropDown';
import MuiModal from 'src/components/ui/MuiModal';
import { t } from 'i18next';
import { DeleteInsuranceCompany, GetInsuranceCompanies } from '../config/InsuranceApi';
import { handleSinglePayerObject } from '../config/InsuranceSlice';

const InsuranceActiveTableAction = ({ selectedItem }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { insurance_companies } = roleHasPermissionList;

  const [anchorEl, setAnchorEl] = React.useState(null);
  const [openDelete, setOpenDelete] = React.useState(false);
  const [isConfirm, setIsConfirm] = React.useState(false);

  const body = {
    start_point: 0,
    limit: 10,
    type: 'Active',
    search: '',
    corporate_type: '',
  };

  React.useEffect(() => {
    if (isConfirm) {
      dispatch(
        DeleteInsuranceCompany({
          id: selectedItem?.id,
          type: 'delete',
        })
      ).then(() => {
        dispatch(GetInsuranceCompanies(body));
        setIsConfirm(false);
        setOpenDelete(false);
      });
    }
  }, [isConfirm]);

  const handleOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleUpdateInsurance = () => {
    dispatch(handleSinglePayerObject(selectedItem));
    navigate(`/payers-edit/${selectedItem?.id}`);
  };

  const handleDeleteInsurance = () => {
    setOpenDelete(true);
  };

  return (
    <>
      <Box display="flex">
        <IconButton onClick={(event) => handleOpen(event)}>
          <MoreVertIcon />
        </IconButton>

        {anchorEl && (
          <DropDown ddlist={[]} ddWidth="6rem" control={anchorEl} setcontrol={setAnchorEl}>
            {insurance_companies?.edit && <MenuItem onClick={() => handleUpdateInsurance()}>Edit</MenuItem>}
            {insurance_companies?.delete && <MenuItem onClick={() => handleDeleteInsurance()}>Delete</MenuItem>}
          </DropDown>
        )}
      </Box>

      {openDelete && (
        <MuiModal size="xs" isdelete={setIsConfirm} open={openDelete} close={() => setOpenDelete(false)}>
          <Typography align="center" fontSize={18}>
            {t('delete_confirmation_msg')}
          </Typography>
        </MuiModal>
      )}
    </>
  );
};
export default InsuranceActiveTableAction;
