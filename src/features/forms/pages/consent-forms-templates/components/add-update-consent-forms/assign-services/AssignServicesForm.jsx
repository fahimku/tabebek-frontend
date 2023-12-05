import React from 'react';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import { Grid, IconButton, TableCell, TableRow } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import { useDispatch, useSelector } from 'react-redux';
import ConsentServicesSideModal from './ConsentServicesSideModal';
import { handleConsentJson, handleConsentServices } from '../../../config/ConsentFormsSlice';
import MuiTable from 'src/components/ui/MuiTable';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';

const AssignServicesForm = ({ field, index, buList }) => {
  const dispatch = useDispatch();

  const handleChange = (newValue) => {
    dispatch(
      handleConsentJson({
        check: 'chang_bu',
        newValue,
        index,
      })
    );
  };

  const handleDeleteService = (item) => {
    dispatch(
      handleConsentServices({
        check: 'Del',
        newValue: item,
        index,
      })
    );
  };

  const handleDeleteBu = () => {
    dispatch(
      handleConsentJson({
        check: 'Del',
        index,
      })
    );
  };

  return (
    <>
      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <Autocomplete
            name={`business_unit_id`}
            fullWidth
            size="small"
            options={buList}
            getOptionLabel={(option) => option?.name || ''}
            getOptionDisabled={(option) => option?.status}
            value={field?.business_unit_id}
            onChange={(_, newValue) => handleChange(newValue)}
            renderInput={(params) => (
              <TextField {...params} placeholder="Business Unit" label="" focused variant="outlined" />
            )}
          />
        </Grid>

        <Grid item xs={12} md={6} display="flex" justifyContent="flex-start">
          <ConsentServicesSideModal
            buId={field?.business_unit_id?.id}
            index={index}
            selectedServices={field.services}
          />
          <MuiSubmitBtn text="Delete" type="button" width="6rem" textSize="16px" onClick={() => handleDeleteBu()} />
        </Grid>

        <Grid item xs={12}>
          {field.services?.length !== 0 && (
            <MuiTable headlist={Titles}>
              {field.services?.map((item) => (
                <TableRow key={item?.id}>
                  <TableCell>{item?.service_code}</TableCell>
                  <TableCell>{item?.service_description_english}</TableCell>
                  <TableCell align="center">
                    <IconButton onClick={() => handleDeleteService(item)}>
                      <DeleteIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </MuiTable>
          )}
        </Grid>
      </Grid>
    </>
  );
};

export default AssignServicesForm;
const Titles = ['code', 'description', 'action'];

export const deptSearchStyle = {
  '& .MuiAutocomplete-tag': {
    height: '100%',
    fontSize: '12px !important',
    maxWidth: '70px !important',
    '& .MuiChip-deleteIcon': {
      fontSize: '15px !important',
    },
  },
};
