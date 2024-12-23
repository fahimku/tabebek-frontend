import { MoreVert } from '@mui/icons-material'
import { Box, IconButton, MenuItem, Typography } from '@mui/material'
import { t } from 'i18next'
import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { useParams } from 'react-router-dom'
import DropDown from 'src/components/ui/DropDown'
import MuiModal from 'src/components/ui/MuiModal'
import { DeleteCredentialPatient, GetCredentialPatient } from 'src/features/patients/config/PatientApi'
import { handleCredentialPatient } from 'src/features/patients/config/PatientSlice'

const CredentialSettingsTableAction = ({row , setShow }) => {
    const dispatch = useDispatch();

    const [menu, setMenu] = useState(null);
    const [isConfirm, setIsConfirm] = useState(false);
    const [openDelete, setOpenDelete] = useState(false);

    const { id: patientId } = useParams();

    const body = {
        id: row?.id,
        patient_id: row?.patient_id,
        user_id: row?.user_id,
        password: row?.password,
        expiry_date: row?.expired_date,
        status: true,
        business_unit_id:row?.business_unit_id
    }


    const handleMenu = (event) => {
        setMenu(event.currentTarget);
    };

    useEffect(() => {
        if (isConfirm) {
            dispatch(DeleteCredentialPatient(body)).then(() => {
                const body = {
                    patient_id: patientId
                }
                dispatch(GetCredentialPatient(body));
            setIsConfirm(false);
            setOpenDelete(false);
          });
        }
      }, [isConfirm]);

    const handleEdit = () => {
        setShow(true);
        dispatch(handleCredentialPatient(row))
    }
    const handleDelete = () => {
        setOpenDelete(true);
        setMenu(null);
    };

  return (
      <>
          <Box
              sx={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
              }}
          >
              <IconButton onClick={(event) => handleMenu(event)}>
                  <MoreVert />
              </IconButton>

              {menu && (
                  <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
                      <MenuItem onClick={handleEdit} >{t('edit')}</MenuItem>
                      <MenuItem onClick={handleDelete} >{t('delete')}</MenuItem>
                  </DropDown>
              )}

              <MuiModal size="xs" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
                  <Typography align="center">{t('delete_confirmation_msg')}</Typography>
              </MuiModal>

          </Box>
      </>
  )
}

export default CredentialSettingsTableAction