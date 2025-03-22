import React, { useEffect, useRef } from 'react';
import { Box, Checkbox, Grid } from '@mui/material';
import update from 'immutability-helper';
import { QuillEditor } from 'src/components/form/editor';

const CfLongText = ({ index, questionCards, setQuestionCards, language }) => {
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
          id={`longText${questionCards[index]?.id}_${index}_`}
          reactQuillRef={reactQuillRef}
          // placeholder="Enter English text..."
          placeholder=""
          value={questionCards[index]?.longText || ''}
          onChange={(val) => changeValue(val, 'longText')}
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
          id={`longTextArabic${questionCards[index]?.id}_${index}_`}
          reactQuillRef={reactQuillRefArabic}
          value={questionCards[index]?.longTextArabic || ''}
          onChange={(val) => changeValue(val, 'longTextArabic')}
          // placeholder="أدخل النص بالعربية..."
          placeholder=""
          // style={{ width: '100%', direction: 'rtl', textAlign: 'right' }}
        />
      }
      </Grid>
    
    </Grid>
  );
};

export default CfLongText;
