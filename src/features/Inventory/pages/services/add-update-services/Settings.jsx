import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { Box, Checkbox, FormControlLabel } from '@mui/material';
import { boxWrapper } from 'src/services/shared/sharedStyle';

const ServiceSettings = () => {
  const { control } = useForm();

  return (
    <Box sx={boxWrapper}>
      <form>
        <Controller
          name="allowBulkAppointments"
          control={control}
          defaultValue={false} // Set the default value accordingly
          render={({ field }) => (
            <FormControlLabel control={<Checkbox {...field} size="small" />} label="Allow Bulk Appointments" />
          )}
        />
      </form>
    </Box>
  );
};

export default ServiceSettings;
