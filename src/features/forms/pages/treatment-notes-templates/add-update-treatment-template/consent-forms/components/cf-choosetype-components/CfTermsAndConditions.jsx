import React, { useEffect, useRef } from 'react';
import { Box, Checkbox, Grid } from '@mui/material';
import update from 'immutability-helper';
import { QuillEditor } from 'src/components/form/editor';

const CfTermsAndConditions = ({ index, questionCards, setQuestionCards,language }) => {
  const reactQuillRef = useRef();
  const reactQuillRefArabic = useRef();

  const changeValue = (value, key) => {
    setQuestionCards((prevCards) => {
      return update(prevCards, { [index]: { $merge: { [key]: value } } });
    });
  };
  useEffect(() => {
    // Set initial bold and right alignment for Arabic editor
    // if (reactQuillRefArabic.current && reactQuillRefArabic.current.getEditor) {
    //   const quill = reactQuillRefArabic.current.getEditor();
    //   quill.format('align', 'right'); // Pre-select right alignment
    // }
  }, []);
  return (
    <Box sx={{ width: '100%', display: 'flex' }}>
      <Box mr={2}>
        <Checkbox size="small" checked disabled={true} />
      </Box>

      <Grid container spacing={2}>
        <Grid
          item
          md={6}
          xs={12}
          sx={{
            width: '100%',
            '& > div > div:nth-child(2)': {
              bgcolor: '#efefef',
              borderTop: '1px solid #cfcfcf',
            },
          }}
        >
          {language !== "arabic" &&
          <QuillEditor
            style={{ width: '100%' }}
            id={`terms_and_conditions_${questionCards[index]?.id}_${index}_`}
            reactQuillRef={reactQuillRef}
            placeholder="Terms and Conditions"
            value={questionCards[index]?.termsAndConditions || ''}
            onChange={(val) => changeValue(val, 'termsAndConditions')}
          />
          }
        </Grid>
        <Grid
          item
          md={6}
          xs={12}
          sx={{
            width: '100%',
            '& > div > div:nth-child(2)': {
              bgcolor: '#efefef',
              borderTop: '1px solid #cfcfcf',
            },
          }}
        >
          {language !== "english" &&
          <QuillEditor
            id={`terms_and_conditions_arabic_${questionCards[index]?.id}_${index}_`}
            reactQuillRef={reactQuillRefArabic}
            value={questionCards[index]?.termsAndConditionsArabic || ''}
            formats={['align']}
            onChange={(val) => changeValue(val, 'termsAndConditionsArabic')}
            placeholder="الشروط والأحكام"
            style={{ width: '100%', direction: 'rtl', textAlign: 'right' }}
          />
          }
        </Grid>
      </Grid>
    </Box>
  );
};

export default CfTermsAndConditions;
