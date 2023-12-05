import { Grid, IconButton, MenuItem, TableCell, TableRow, Typography } from '@mui/material';
import React from 'react';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiSelect from 'src/components/form/MuiSelect';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiTable from 'src/components/ui/MuiTable';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import { useForm } from 'react-hook-form';
import { t } from 'i18next';

const DeliveryCaseDesc = () => {
  const { handleSubmit, control, reset, setValue, watch } = useForm();
  return (
    <>
      <Grid item xs={12}>
        <TitleWrapper>
          <HeadTitle>{t('case description')}</HeadTitle>
        </TitleWrapper>
      </Grid>
      <Grid item xs={12} md={3}>
        <MuiSelect
          name="delivery_type"
          label={t('delivery type')}
          isRequired={true}
          control={control}
          rules={{
            required: true,
          }}
        >
          {deliveryTypeList?.map((item) => (
            <MenuItem value={item}>{item}</MenuItem>
          ))}
        </MuiSelect>
      </Grid>
      <Grid item xs={6} md={3}>
        <MuiDatePicker
          name="lmp_date"
          label={t('LMP date')}
          inputFormat="dd-MM-yyyy"
          isRequired={true}
          control={control}
          rules={{
            required: true,
          }}
        />
      </Grid>
      <Grid item xs={12}>
        <Typography sx={subText}>{t('Diagnosis')}</Typography>
      </Grid>
      <Grid item xs={12} md={6}>
        <MuiAutoComplete
          name="diagonsis_code"
          placeholder="search..."
          label={t('diagonsis code & desc.')}
          list={[]}
          getOptionLabel={(option) => option || ''}
          // inputValue={insuranceValue}
          // onInputChange={(newValue) => setInsuranceValue(newValue)}
          // changehandler={(newValue) => handleInsurance(newValue)}
          isRequired={true}
          control={control}
          rules={{
            required: true,
          }}
        />
      </Grid>
      <Grid item xs={12}>
        <MuiTable headlist={tableHead}>
          {[1, 2]?.map((item, index) => (
            <TableRow key={item?.id}>
              <TableCell>{index + 1}</TableCell>
              <TableCell>{item?.appointment_date}</TableCell>
              <TableCell align="center">
                <IconButton>
                  <MoreVertIcon />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </MuiTable>
      </Grid>
      <Grid item xs={12}>
        <MuiTextField
          name="cheif_complaint_and_symptoms"
          label={t('cheif complaint and main symptoms')}
          rows={3}
          multiline={true}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={4}>
        <MuiTextField
          name="possible_line_treatment"
          label={t('possible line of treatment')}
          isRequired={true}
          control={control}
          rules={{
            required: true,
          }}
        />
      </Grid>
      <Grid item xs={12} md={4}>
        <MuiSelect
          name="admission_type"
          label={t('admission type')}
          list={selectTypeList}
          isRequired={true}
          control={control}
          rules={{
            required: true,
          }}
        />
      </Grid>
      <Grid item xs={12} md={4}>
        <MuiTextField
          name="room_number"
          label={t('room number')}
          isRequired={true}
          control={control}
          rules={{
            required: true,
          }}
        />
      </Grid>
      <Grid item xs={6} md={2}>
        <MuiDatePicker
          name="admission_date"
          label={t('admission date &')}
          inputFormat="dd-MM-yyyy"
          isRequired={true}
          control={control}
          rules={{
            required: true,
          }}
        />
      </Grid>
      <Grid item xs={6} md={2}>
        <MuiTextField
          name="admission_time"
          label={t('time')}
          type="time"
          isRequired={true}
          control={control}
          rules={{
            required: true,
          }}
        />
      </Grid>
      <Grid item xs={12} md={4}>
        <MuiTextField
          name="estimated_len_of_stay"
          label={t('estimated length of stay')}
          type="number"
          isRequired={true}
          control={control}
          rules={{
            required: true,
          }}
        >
          days
        </MuiTextField>
      </Grid>
      <Grid item xs={12}>
        <Typography>{`Total Requested Cost (All Services) (SAR): `} 157.7</Typography>
      </Grid>
    </>
  );
};

export default DeliveryCaseDesc;

const tableHead = ['Diagonsis code', 'Diagonsis description', 'action'];

const selectTypeList = [
  {
    id: 1,
    title: 'Estimated cost (Medical admission)',
  },
  {
    id: 2,
    title: 'Service (Surgical admission)',
  },
];

const deliveryTypeList = ['Normal', 'Cesarean', 'Miscarriage or Legal-Abortion'];
const subText = {
  fontWeight: 'bold',
};
