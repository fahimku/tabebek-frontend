import { MenuItem } from '@mui/material'
import React from 'react'
import DropDown from 'src/components/ui/DropDown'

const ClinicalDropDown = ({ show1, setShow1, apptStatusList, handleStatus, selectedItem }) => {
    return (
        <DropDown control={show1} setcontrol={setShow1} ddWidth="8rem">
            {apptStatusList?.map((item) => (
                <MenuItem
                    sx={{
                        fontSize: '14px !important',
                        width: '8rem',
                        color:
                            selectedItem?.appt_status_information?.id === item?.id
                                ? selectedItem?.appt_status_information?.font_colour
                                : '#000',
                        backgroundColor:
                            selectedItem?.appt_status_information?.id === item?.id
                                ? selectedItem?.appt_status_information?.colour
                                : '',
                        '&:hover': {
                            backgroundColor:
                                selectedItem?.appt_status_information?.id === item?.id
                                    ? selectedItem?.appt_status_information?.colour
                                    : '',
                            color:
                                selectedItem?.appt_status_information?.id === item?.id
                                    ? selectedItem?.appt_status_information?.font_colour
                                    : '#000',
                        },
                    }}
                    onClick={() => handleStatus(item)}
                >
                    {item?.name}
                </MenuItem>
            ))}
        </DropDown>
    )
}

export default ClinicalDropDown