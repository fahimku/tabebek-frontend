import { MoreVert } from '@mui/icons-material'
import { Box, IconButton, MenuItem } from '@mui/material'
import { t } from 'i18next'
import React, { useState } from 'react'
import DropDown from 'src/components/ui/DropDown'

const CredentialSettingsTableAction = () => {
    const [menu, setMenu] = useState(null);
    const handleMenu = (event) => {
        setMenu(event.currentTarget);
    };
  return (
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
                  <MenuItem >{t('clone')}</MenuItem>
                  <MenuItem >{t('edit')}</MenuItem>
                  <MenuItem >{t('delete')}</MenuItem>
              </DropDown>
          )}

          
      </Box>
  )
}

export default CredentialSettingsTableAction