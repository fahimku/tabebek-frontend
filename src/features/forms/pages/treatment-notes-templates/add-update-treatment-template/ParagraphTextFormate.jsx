import { Grid } from '@mui/material';
import { t } from 'i18next';
import React from 'react';
import MuiTextField from '../../../../../components/form/MuiTextField';

const ParagraphTextFormate = ({ control, sectionIndex, questIndex }) => {
  return (
    <>
      <Grid item xs={12}>
        <MuiTextField
          name={`para_answer_${sectionIndex}_${questIndex}`}
          label={t('default answer')}
          rows={3}
          multiline={true}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
    </>
  );
};

export default ParagraphTextFormate;
