import { Box, Button, IconButton, Typography } from '@mui/material';
import React, { useCallback, useEffect, useState } from 'react';
import update from 'immutability-helper';
import { useDispatch } from 'react-redux';
import BodyChart from 'src/features/body-chart';
import DeleteIcon from '@mui/icons-material/Delete';
import MuiDialog from 'src/components/form/MuiDialog';
import { t } from 'i18next';
import { TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import AddIcon from '@mui/icons-material/Add';

const ImgviewModal = ({ open, close, selectedImg }) => {
  return (
    <MuiDialog
      open={open}
      close={close}
      title={`${selectedImg?.index + 1} of ${selectedImg?.total} Body Charts`}
      size="md"
    >
      <Box
        sx={{
          textAlign: 'center',
          img: {
            width: '35rem',
          },
        }}
      >
        <img src={selectedImg?.imgSrc} alt={selectedImg?.imgSrc} />
      </Box>
    </MuiDialog>
  );
};

const TemplateNoteBodyChart = ({ sectionIndex, subSectionIndex, questionIndex, question, handleBodyChart, view }) => {
  const dispatch = useDispatch();

  const [open, setOpen] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [selectedImg, setSelectedImg] = useState(null);
  const [base64Img, setBase64Img] = useState(null);
  //   console.log({ base64Img, question });

  useEffect(() => {
    if (base64Img) {
      var newArr = [...(question?.bodyCharts || [])];
      newArr.push(base64Img);
      // console.log(newArr);
      if (newArr?.length > 0) {
        handleBodyChart(newArr, sectionIndex, subSectionIndex, questionIndex, "english");
      }
    }
  }, [base64Img]);

  const handleDeleteImg = useCallback(
    (deleteIndex) => {
      var newArr = question?.bodyCharts?.filter((_, i) => i !== deleteIndex);
      handleBodyChart(newArr, sectionIndex, subSectionIndex, questionIndex, "english");
    },
    [question]
  );

  const handleViewImg = (index, imgSrc) => {
    setSelectedImg({
      index,
      total: question?.bodyCharts?.length,
      imgSrc,
    });
    setShowModal(true);
  };

  return (
    <>
      <TitleWrapper>
        <Typography>{t('Body charts')}</Typography>
        <Wrapper>
          <Button
            variant="outlined"
            size="small"
            startIcon={<AddIcon />}
            sx={{ ml: 'auto', textTransform: 'capitalize' }}
            onClick={() => setOpen(true)}
            disabled={view}
          >
            Chart
          </Button>
        </Wrapper>
      </TitleWrapper>
      {question?.bodyCharts && question?.bodyCharts?.length > 0 ? (
        <Box sx={selectedChartImgsStyle}>
          {question?.bodyCharts?.map((item, index) => (
            <Box position="relative">
              <IconButton className="deleteicon" onClick={() => handleDeleteImg(index)} disabled={view}>
                <DeleteIcon />
              </IconButton>
              <img src={item} className="sImg" alt={item} onClick={() => handleViewImg(index, item)} />
            </Box>
          ))}
        </Box>
      ) : (
        <Box sx={nochartStyle}>
          <Typography>No chart added yet.</Typography>
        </Box>
      )}
      {open && <BodyChart {...{ open, setOpen, setBase64Img }} />}
      {showModal && <ImgviewModal open={showModal} close={() => setShowModal(false)} selectedImg={selectedImg} />}
    </>
  );
};

export default TemplateNoteBodyChart;

const selectedChartImgsStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-start',
  flexWrap: 'wrap',
  '.sImg': {
    width: '10rem',
    height: '8rem',
    border: '1px dashed gray',
    padding: '5px',
    margin: '5px',
    borderRadius: '5px',
    cursor: 'pointer',
  },
  '.deleteicon': {
    position: 'absolute',
    right: '6px',
    top: '6px',
    zIndex: '10',
  },
};

const nochartStyle = {
  border: '1px solid #ccc',
  borderRadius: '.4rem',
  mb: '2',
  width: '100%',
  height: '100px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  marginBottom: '5px',
};
