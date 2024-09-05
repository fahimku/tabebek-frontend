import { Box, Button, Grid, IconButton } from '@mui/material';
import React, { useRef } from 'react';
import MuiTextField from '../../../../../components/form/MuiTextField';
import SignatureCanvas from 'react-signature-canvas';
import update from 'immutability-helper';
import { t } from 'i18next';
import CloseIcon from '@mui/icons-material/Close';

const PatientTNoteSignature = ({ index, questionCard, setQuestionCards }) => {
  const sigCanvasRef = useRef(null);
  const changeValueSignature = (value) => {
    setQuestionCards((prevCards) => {
      return update(prevCards, { [index]: { $merge: { signature: value } } });
    });
  };

  const handleSaveSignature = () => {
    if (sigCanvasRef.current) {
      const signatureDataUrl = sigCanvasRef.current.getTrimmedCanvas().toDataURL('image/png');
      changeValueSignature(signatureDataUrl);
    }
  };

  const handleClearSignature = () => {
    if (sigCanvasRef.current) {
      sigCanvasRef.current.clear();
      changeValueSignature('');
    }
  };

  return (
    <>
      <Grid item xs={12}>
        {questionCard?.signatureType === 'Type' ? (
          <MuiTextField
            inputValue={questionCard?.signature}
            changehandler={changeValueSignature}
            name="signature"
            label={''}
            // isRequired={true}
          />
        ) : (
          <>
            {questionCard?.signature ? (
              <Box
                sx={{
                  position: 'relative',
                  width: 500,
                  height: 200,
                  borderRadius: '5px',
                  border: '1px solid #c1c1c1',
                  display: 'flex',
                }}
              >
                <IconButton
                  onClick={() => {
                    setQuestionCards((prevCards) => {
                      return update(prevCards, { [index]: { $merge: { signature: '' } } });
                    });
                  }}
                  sx={{ position: 'absolute', right: '0.625rem', top: '0.625rem' }}
                >
                  <CloseIcon />
                </IconButton>
                <img
                  style={{ margin: 'auto' }}
                  src={questionCard?.signature || ''}
                  alt={questionCard?.signature || ''}
                />
              </Box>
            ) : (
              <>
                <Box sx={{ width: 500, height: 200, borderRadius: '5px', border: '1px solid #c1c1c1' }}>
                  <SignatureCanvas
                    ref={sigCanvasRef}
                    penColor="Black"
                    canvasProps={{ width: 500, height: 200, className: 'sigCanvas' }}
                  />
                </Box>
                <Button onClick={handleSaveSignature} variant="outlined" color="primary" sx={{ mt: 2 }}>
                  {t('save')}
                </Button>
                <Button onClick={handleClearSignature} variant="outlined" color="secondary" sx={{ mt: 2, ml: 2 }}>
                  {t('clear')}
                </Button>
              </>
            )}
          </>
        )}
      </Grid>
    </>
  );
};

export default PatientTNoteSignature;
