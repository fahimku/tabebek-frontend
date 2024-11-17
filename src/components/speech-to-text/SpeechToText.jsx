import React, { useEffect } from 'react';
import useSpeechToText from 'react-hook-speech-to-text';
import MicIcon from '@mui/icons-material/Mic';
import MicOffIcon from '@mui/icons-material/MicOff';
import { HtmlTooltip } from 'src/services/shared/sharedStyle';
import styled from '@emotion/styled';
import { IconButton, Typography } from '@mui/material';
import { t } from 'i18next';

const BlinkingMicIcon = styled(MicIcon)(({ theme }) => ({
  animation: 'blink 1s infinite',
  '@keyframes blink': {
    '0%': { opacity: 1 },
    '50%': { opacity: 0.2 },
    '100%': { opacity: 1 },
  },
  color: theme.palette.primary.main, // Set your preferred color
}));

const SpeechToText = ({ callBackValue, sectionType }) => {
  const { error, interimResult, isRecording, results, startSpeechToText, stopSpeechToText } = useSpeechToText({
    continuous: true,
    useLegacyResults: false,
  });

  //   console.log({ results });

  useEffect(() => {
    if (sectionType) {
      callBackValue(interimResult);
    }
  }, [interimResult]);

  return (
    <>
      {isRecording ? (
        <HtmlTooltip
          title={
            <Typography variant="caption" color="inherit">
              {t('Recording...')}
            </Typography>
          }
        >
          <IconButton onClick={() => stopSpeechToText()}>
            <BlinkingMicIcon />
          </IconButton>
        </HtmlTooltip>
      ) : (
        <HtmlTooltip
          title={
            <Typography variant="caption" color="inherit">
              {t('Click to start speaking. Your voice will be transcribed in the selected box.')}
            </Typography>
          }
        >
          <IconButton onClick={() => startSpeechToText()}>
            <MicOffIcon />
          </IconButton>
        </HtmlTooltip>
      )}
    </>
  );
};

export default SpeechToText;
