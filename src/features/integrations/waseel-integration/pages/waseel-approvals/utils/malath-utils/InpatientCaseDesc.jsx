import { Box, Grid, IconButton, MenuItem, TableCell, TableRow, Typography } from '@mui/material';
import React from 'react';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiSelect from 'src/components/form/MuiSelect';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiTable from 'src/components/ui/MuiTable';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import { useForm } from 'react-hook-form';
import { t } from 'i18next';

const InpatientCaseDesc = () => {
  const { handleSubmit, control, reset, setValue, watch } = useForm();
  return (
    <>
      <Grid item xs={12}>
        <TitleWrapper>
          <HeadTitle>{t('case description')}</HeadTitle>
        </TitleWrapper>
      </Grid>
      <Grid
        item
        xs={12}
        md={3}
        sx={{
          '& .MuiOutlinedInput-root': {
            paddingRight: '0',
          },
        }}
      >
        <MuiTextField
          name="duration"
          label={t('duration')}
          type="number"
          isRequired={true}
          control={control}
          rules={{
            required: true,
          }}
        >
          <Box
            sx={{
              '& .MuiOutlinedInput-notchedOutline': {
                borderRightWidth: '0px !important',
                borderRadius: '0 5px 5px 0',
              },
            }}
          >
            <MuiSelect
              name="illness_type"
              label={t('')}
              control={control}
              rules={{
                required: false,
              }}
            >
              {illnessTypeList?.map((item) => (
                <MenuItem value={item}>{item}</MenuItem>
              ))}
            </MuiSelect>
          </Box>
        </MuiTextField>
      </Grid>
      <Grid item xs={4} md={3}>
        <MuiTextField
          name="temperature"
          label={t('temperature')}
          control={control}
          rules={{
            required: false,
          }}
        >
          <span
            style={{
              position: 'absolute',
              fontSize: '6px',
              top: '0',
              right: '1.3rem',
            }}
          >
            o
          </span>
          C
        </MuiTextField>
      </Grid>
      <Grid item xs={4} md={3}>
        <MuiTextField
          name="bp"
          label={t('BP')}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={4} md={3}>
        <MuiTextField
          name="pluse"
          label={t('pluse')}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={4} md={3}>
        <MuiTextField
          name="resp_rate"
          label={t('resp. rate')}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={4} md={3}>
        <MuiTextField
          name="weight"
          label={t('weight')}
          type="number"
          isRequired={true}
          control={control}
          rules={{
            required: true,
          }}
        >
          kg
        </MuiTextField>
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
        <Typography sx={subText}>{t('Illness Type')}</Typography>
      </Grid>
      <Grid item xs={4} md={2} xl={1}>
        <MuiCheckBox
          name="chronic"
          label="Chronic"
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={4} md={2} xl={1}>
        <MuiCheckBox
          name="congenital"
          label="Congenital"
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={4} md={2} xl={1}>
        <MuiCheckBox
          name="rta"
          label="RTA"
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={4} md={2} xl={1}>
        <MuiCheckBox
          name="work_related"
          label="Work Related"
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={4} md={2} xl={1}>
        <MuiCheckBox
          name="vaccination"
          label="Vaccination"
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={4} md={2} xl={1}>
        <MuiCheckBox
          name="check_up"
          label="Check-up"
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={4} md={2} xl={1}>
        <MuiCheckBox
          name="psychiatric"
          label="Psychiatric"
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={4} md={2} xl={1}>
        <MuiCheckBox
          name="infertility"
          label="Infertility"
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={6} md={4}>
        <MuiCheckBox
          name="pregnancy_indicate"
          label="pregnancy-indicate LMP Date"
          control={control}
          rules={{
            required: false,
          }}
        />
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
          name="significant_signs"
          label={t('significant signs')}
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
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={4}>
        <MuiTextField
          name="other_conditions"
          label={t('other conditions')}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={4}>
        <MuiTextField
          name="provider_comments_treatment"
          label={t('provider comments on treatment')}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={4}>
        <MuiTextField
          name="estimated_cost"
          label={t('estimated cost(SAR)')}
          type="number"
          isRequired={true}
          control={control}
          rules={{
            required: true,
          }}
        />
      </Grid>
      <Grid item xs={12} md={4}>
        <MuiTextField
          name="provider_comments_estimated_cost"
          label={t('provider comments on estimated cost')}
          control={control}
          rules={{
            required: false,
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
      <Grid item xs={6} md={2}>
        <MuiDatePicker
          name="admission_date"
          label={t('admission date &')}
          inputFormat="dd-MM-yyyy"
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
        <MuiTextField
          name="provider_comment_len_stay"
          label={t('provider comment on length of stays')}
          rows={3}
          multiline={true}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12}>
        <Typography>{`Total Requested Cost (All Services) (SAR): `} 157.7</Typography>
      </Grid>
    </>
  );
};

export default InpatientCaseDesc;

const tableHead = ['Diagonsis code', 'Diagonsis description', 'action'];

const illnessTypeList = ['Days', 'Weeks', 'Months', 'Years'];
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

const subText = {
  fontWeight: 'bold',
};
