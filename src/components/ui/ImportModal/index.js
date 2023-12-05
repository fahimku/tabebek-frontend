import React, { useState } from 'react';
import { t } from 'i18next';
import { useDispatch } from 'react-redux';
import { Box, Divider, Grid, List, ListItem, ListItemText, Typography } from '@mui/material';
import { FileUploader } from 'react-drag-drop-files';
import { toast } from 'react-toastify';
import MuiDialog from '../../form/MuiDialog';
import { uploadImg } from '../../../constants/images';
import MuiSubmitBtn from '../../form/MuiSubmitBtn';
import { ExcelFormat, ImportFile } from '../../../services/shared/SharedApi';
import { ImportBoxStyle } from '../../../services/shared/sharedStyle';

const listItemStyle = {
  padding: '0',
};

const infoStyle = {
  '& .MuiTypography-root': {
    fontSize: '14px',
    color: 'red',
  },
};

const listTextStyle = {
  '& .MuiTypography-root': {
    fontSize: '14px',
  },
};

const clickHereStyle = {
  cursor: 'pointer',
  fontSize: '14px',
  color: 'blue',
  textDecoration: 'underline',
  '&:hover': {
    color: 'red',
    textDecoration: 'underline',
  },
};

const dividerSyle = {
  height: '17rem',
};

const ImportModal = ({ open, close, type, name, insuranceCompanyId }) => {
  const dispatch = useDispatch();
  const [file, setFile] = useState(null);

  const handleSubmit = () => {
    const body = {
      type,
      file,
      insurance_company_id: insuranceCompanyId || '',
    };
    console.log(body);
    if (file !== null) {
      dispatch(ImportFile(body)).then(() => {
        setFile(null);
        close();
      });
    } else {
      toast.warning('please upload file.');
    }
  };

  const handleClose = () => {
    setFile(null);
    close();
  };

  return (
    <>
      <MuiDialog open={open} close={() => handleClose()} title={t('Import From Excel Sheet')} size="sm">
        <Grid container spacing={3} justifyContent="space-between">
          <Grid item xs={4}>
            <List dense>
              <ListItem sx={listItemStyle}>
                <ListItemText sx={infoStyle} primary={`Info:`} />
              </ListItem>
              <ListItem sx={listItemStyle}>
                <ListItemText sx={listTextStyle} primary={`* Download xlsx format `} />
                <Typography
                  sx={clickHereStyle}
                  onClick={() =>
                    dispatch(
                      ExcelFormat({
                        name,
                        type,
                      })
                    )
                  }
                >
                  here
                </Typography>
              </ListItem>
              <ListItem sx={listItemStyle}>
                <ListItemText sx={listTextStyle} primary="* Fill Data in Excel File" />
              </ListItem>
              <ListItem sx={listItemStyle}>
                <ListItemText sx={listTextStyle} primary="* Upload Excel File" />
              </ListItem>
            </List>
          </Grid>
          <Grid item xs={1}>
            <Divider sx={dividerSyle} orientation="vertical" />
          </Grid>
          <Grid item xs={7}>
            <FileUploader
              name="file"
              types={['xlsx']}
              handleChange={(file) => setFile(file)}
              onTypeError={(err) => {
                toast.error(err);
              }}
            >
              <ImportBoxStyle>
                <Box className="innerBox">
                  <img src={uploadImg} alt="uploadImg" width={60} />
                  <Typography className="dropText">
                    Drop to upload file or browse <br />
                    <Typography component="span" className="spanStyle">
                      {`(${file?.name ? file?.name : 'No File'})`}
                    </Typography>
                  </Typography>
                </Box>
              </ImportBoxStyle>
            </FileUploader>
          </Grid>
          <Grid item xs={12} align="right">
            <MuiSubmitBtn text="Submit" onClick={() => handleSubmit()} />
          </Grid>
        </Grid>
      </MuiDialog>
    </>
  );
};

export default ImportModal;
