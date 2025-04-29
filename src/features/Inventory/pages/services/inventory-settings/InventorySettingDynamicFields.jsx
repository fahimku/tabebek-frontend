import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';

const InventorySettingDynamicFields = ({ formik, data, dropDownData }) => {
  return (
    <form noValidate onSubmit={formik.handleSubmit}>
      <Grid container spacing={3} rowSpacing={3} sx={{ mt: '.25rem' }}>
        {data.length > 0 &&
          data.map((type, index) => (
            <Grid key={index} item xs={12} md={4}>
              <Autocomplete
                size="small"
                value={
                  dropDownData.find(
                    (account) => account.id === formik.values[`selectedOption_${type.id}`]?.account_id
                  ) || null
                }
                onChange={(_, newValue) => {
                  const selectedAccount = newValue;
                
                  const originalTypeData = data.find((item) => item.id === type.id);
                
                  if (selectedAccount) {
                    formik.setFieldValue(`selectedOption_${type.id}`, {
                      id: originalTypeData.id,
                      keyword: originalTypeData.keyword,
                      account_id: selectedAccount.id,
                      account_information: selectedAccount,
                    });
                  } else {
                    formik.setFieldValue(`selectedOption_${type.id}`, null);
                  }
                }}
                options={dropDownData || []}
                loading={!dropDownData}
                getOptionLabel={(option) => `${option?.account_code} - ${option?.english_name}`}
                getOptionValue={(option) => option.id}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label={`${type.keyword}`}
                    variant="outlined"
                    fullWidth
                    InputLabelProps={{
                      shrink: true,
                    }}
                    error={Boolean(
                      formik.errors[`selectedOption_${type.id}`] && formik.touched[`selectedOption_${type.id}`]
                    )}
                    // helperText={
                    //   formik.errors[`selectedOption_${type.id}`] &&
                    //   formik.touched[`selectedOption_${type.id}`] &&
                    //   formik.errors[`selectedOption_${type.id}`]
                    // }
                  />
                )}
              />
            </Grid>
          ))}
        <Grid item xs={12} md={12} sx={{ display: 'flex' }}>
          <Button sx={{ ml: 'auto', textTransform:'capitalize' }} type="submit" variant="contained" disabled={formik.isSubmitting}>
            {/* {!id ? 'Save' : 'Update'} */}
            Save
          </Button>
        </Grid>
      </Grid>
    </form>
  );
};

export default InventorySettingDynamicFields;
