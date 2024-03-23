import * as React from 'react';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { Box, IconButton, MenuItem, Typography } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import DropDown from 'src/components/ui/DropDown';
import MuiModal from 'src/components/ui/MuiModal';
import { t } from 'i18next';
import { DeleteInsuranceCompany, GetInsuranceCompanies, RestoreInsuranceCompany } from '../config/InsuranceApi';

const InsuranceArchivedTableAction = ({ selectedItem }) => {
  const dispatch = useDispatch();
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { insurance_companies } = roleHasPermissionList;

  const [anchorEl, setAnchorEl] = React.useState(null);
  const [openDelete, setOpenDelete] = React.useState(false);
  const [isConfirm, setIsConfirm] = React.useState(false);

  const body = {
    start_point: 0,
    limit: 10,
    type: 'Archived',
    search: '',
    corporate_type: '',
  };

  React.useEffect(() => {
    if (isConfirm) {
      dispatch(
        DeleteInsuranceCompany({
          id: selectedItem?.id,
          type: 'forceDelete',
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

  const handleRestoreInsurance = () => {
    dispatch(RestoreInsuranceCompany(item?.id)).then(() => {
      dispatch(GetInsuranceCompanies(body));
    });
  };

  return (
    <>
      <Box display="flex">
        <IconButton onClick={(event) => handleOpen(event)}>
          <MoreVertIcon />
        </IconButton>

        {anchorEl && (
          <DropDown ddlist={[]} ddWidth="6rem" control={anchorEl} setcontrol={setAnchorEl}>
            {insurance_companies?.edit && <MenuItem onClick={() => handleRestoreInsurance()}>Restore</MenuItem>}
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
export default InsuranceArchivedTableAction;
