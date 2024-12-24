import { Grid } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import Barcode from 'react-barcode';
import DownloadIcon from '@mui/icons-material/Download';
import { toast } from 'react-toastify';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { randomFixedInteger } from 'src/constants/helper';
import { t } from 'i18next';
import MuiTextField from 'src/components/form/MuiTextField';

const BarCode = ({ barCodeValue, setBarCodeValue, barcodeChanged }) => {
  const [isManual, setIsManual] = useState(false);
  const [codeValue, setCodeValue] = useState('');
  // const [barCodeValue, setBarCodeValue] = useState('');

  useEffect(() => {
    setBarCodeValue(randomFixedInteger(16));
  }, []);

  const handleOkay = () => {
    if (codeValue !== '') {
      setBarCodeValue(codeValue);
      setCodeValue('');
      setIsManual(false);
      barcodeChanged();
    } else {
      toast.warn('Enter Value');
    }
  };

  const handleCancel = () => {
    setBarCodeValue(randomFixedInteger(16));
    setIsManual(false);
  };

  const handleDownload = async () => {
    const svg = document.getElementById('barcodeId')?.children[0].outerHTML;
    const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `file`);
    document.body.appendChild(link);
    link.click();
  };

  return (
    <>
      <Grid container spacing={2} sx={barCodeStyle}>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>
              {t('barcode')}
              {!isManual && (
                <sub className="downloadStyle" onClick={() => handleDownload()}>
                  [<DownloadIcon />]
                </sub>
              )}
            </HeadTitle>
          </TitleWrapper>
        </Grid>
        <Grid item xs={12} className="barCodeSvg" id="barcodeId">
          <Barcode value={String(barCodeValue)} />
        </Grid>
        {!isManual && (
          <>
            <Grid item xs={12} lg={6}>
              <MuiSubmitBtn
                type="button"
                marginLeft="0"
                width="100%"
                text={t('enter_manually')}
                onClick={() => setIsManual(true)}
              />
            </Grid>
            <Grid item xs={12} lg={6}>
              <MuiSubmitBtn
                type="button"
                marginLeft="0"
                width="100%"
                text={t('generate_random')}
                onClick={() => {
                  barcodeChanged();
                  setBarCodeValue(randomFixedInteger(16));
                }}
              />
            </Grid>
          </>
        )}
        {isManual && (
          <>
            <Grid item xs={12} xl={6}>
              <MuiTextField
                label={t('enter_number')}
                inputValue={codeValue}
                changehandler={(newValue) => setCodeValue(newValue)}
              />
            </Grid>
            <Grid item xs={12} xl={6} className="twoBtns">
              <MuiSubmitBtn type="button" marginLeft="0" width="5rem" text={t('ok')} onClick={() => handleOkay()} />
              <MuiSubmitBtn type="button" width="5rem" text={t('cancel')} onClick={() => handleCancel()} />
            </Grid>
          </>
        )}
      </Grid>
    </>
  );
};

export default BarCode;

const barCodeStyle = {
  '& .downloadStyle': {
    textTransform: 'lowercase',
    textDecoration: 'underline',
    cursor: 'pointer',
    marginLeft: '5px',
    marginTop: '8px',
    '& .MuiSvgIcon-root': {
      fontSize: '16px',
      marginBottom: '-4px',
    },
  },
  '& .barCodeSvg': {
    svg: {
      width: '100%',
      height: '6rem',
    },
  },
  '& .twoBtns': {
    display: 'flex',
    justifyContent: 'left',
    alignItems: 'center',
  },
};
