import React, { useState } from 'react';
import { t } from 'i18next';
import { useDispatch } from 'react-redux';
import { Box, Button, Divider, Grid, List, ListItem, ListItemText, Typography } from '@mui/material';
import { FileUploader } from 'react-drag-drop-files';
import { toast } from 'react-toastify';
import MuiDialog from '../../form/MuiDialog';
import { uploadImg } from '../../../constants/images';
import MuiSubmitBtn from '../../form/MuiSubmitBtn';
import { ExcelFormat } from '../../../services/shared/SharedApi';
import DownloadingIcon from '@mui/icons-material/Downloading';
import { ImportBoxStyle } from '../../../services/shared/sharedStyle';
import * as XLSX from 'xlsx';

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

const ImportFileModel = ({
  open,
  close,
  type,
  name,
  getRecords,
  fileHeaderArr,
  failedFileHeaderArr,
  successFileHeaderArr,
  downloadFileName,
  successData,
  failedData,
  onFileUpload,
}) => {
  const [file, setFile] = useState(null);
  const dispatch = useDispatch();

  function arraysEqual(arr) {
    if (fileHeaderArr.length !== arr.length) {
      return false;
    }

    for (let i = 0; i < fileHeaderArr.length; i++) {
      if (fileHeaderArr[i] !== arr[i]) {
        return false;
      }
    }

    return true;
  }

  // console.log('failedData', failedData);

  const handleSubmit = () => {
    if (file !== null) {
      // Read CSV file or XLSX file
      const reader = new FileReader();
      reader.onload = (e) => {
        let err = false;
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: 'array' });
        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];
        const jsonData = XLSX.utils.sheet_to_json(sheet, { header: 1 });
        // console.log({ data, jsonData, sheet, sheetName, workbook });
        //set header here
        // if (jsonData.length < 2 || !arraysEqual(jsonData[0])) {
        //   err = true;
        //   toast.error('please upload valid file.');
        // }

        getRecords(jsonData, err);
      };
      reader.readAsArrayBuffer(file);
    } else {
      toast.warning('please upload file.');
    }
  };

  const handleDownload = async (flag) => {
    const data = flag ? [successFileHeaderArr, ...successData.data] : [failedFileHeaderArr, ...failedData.data];
    // Create a workbook
    const workbook = XLSX.utils.book_new();

    // Add a worksheet with the data
    const worksheet = XLSX.utils.aoa_to_sheet(data);
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');

    // Convert the workbook to a binary string
    const binaryString = XLSX.write(workbook, { bookType: 'xlsx', type: 'binary' });

    // Convert the binary string to a Blob
    const blob = new Blob([s2ab(binaryString)], { type: 'application/octet-stream' });

    // Create a download link
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${downloadFileName || ''}_${flag ? 'succeed' : 'failed'}.xlsx`;

    // Trigger a click event to download the file
    a.click();

    // Clean up the URL.createObjectURL
    URL.revokeObjectURL(url);
  };

  // Utility function to convert binary string to array buffer
  const s2ab = (s) => {
    const buf = new ArrayBuffer(s.length);
    const view = new Uint8Array(buf);
    for (let i = 0; i !== s.length; ++i) {
      view[i] = s.charCodeAt(i) & 0xff;
    }
    return buf;
  };

  const handleClose = () => {
    setFile(null);
    close();
  };

  return (
    <>
      <MuiDialog open={open} close={() => handleClose()} title={t('import_from_excel_sheet')} size="sm">
        <Grid container spacing={3} justifyContent="space-between">
          <Grid item xs={4}>
            <List dense>
              <ListItem sx={listItemStyle}>
                <ListItemText sx={infoStyle} primary={t('info:')} />
              </ListItem>
              <ListItem sx={listItemStyle}>
                <ListItemText sx={listTextStyle} primary={t('download_xlsx_format')} />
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
                  {t('here')}
                </Typography>
              </ListItem>
              <ListItem sx={listItemStyle}>
                <ListItemText sx={listTextStyle} primary={t('fill_data_in_excel_file')} />
              </ListItem>
              <ListItem sx={listItemStyle}>
                <ListItemText sx={listTextStyle} primary={t('upload_excel_file')} />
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
              handleChange={(file) => {
                setFile(file);
                onFileUpload(file);
              }}
              onTypeError={(err) => {
                toast.error(err);
              }}
            >
              <ImportBoxStyle>
                <Box className="innerBox">
                  <img src={uploadImg} alt="uploadImg" width={60} />
                  <Typography className="dropText">
                    {t('drop_to_upload_file_or_browse')} <br />
                    <Typography component="span" className="spanStyle">
                      {`(${file?.name ? file?.name : t('no_file')})`}
                    </Typography>
                  </Typography>
                </Box>
              </ImportBoxStyle>
            </FileUploader>
            <Grid item xs={12} display={'flex'} justifyContent={'space-between'}>
              <Button
                onClick={async () => await handleDownload(true)}
                sx={{ textTransform: 'none', mt: 1, mr: '1%', width: '49%' }}
                endIcon={<DownloadingIcon />}
                variant="outlined"
                disabled={successData.disabled}
              >
                {t('success')} {successData?.data?.length}
              </Button>
              <Button
                sx={{
                  textTransform: 'none',
                  mt: 1,
                  width: '49%',
                  ml: '1%',
                  border: '0.0625rem solid red',
                  color: 'red',
                  '&:hover': {
                    border: '0.0625rem solid red !important',
                    color: 'red',
                  },
                }}
                variant="outlined"
                onClick={async () => await handleDownload(false)}
                disabled={failedData.disabled}
                endIcon={<DownloadingIcon />}
              >
                {t('failed')} {failedData?.data?.length}
              </Button>
            </Grid>
          </Grid>

          <Grid item xs={12} align="right">
            <MuiSubmitBtn text={t('submit')} onClick={() => handleSubmit()} />
          </Grid>
        </Grid>
      </MuiDialog>
    </>
  );
};

export default ImportFileModel;
