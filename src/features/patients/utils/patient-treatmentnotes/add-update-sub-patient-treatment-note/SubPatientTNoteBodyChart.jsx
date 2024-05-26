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

const SubPatientTNoteBodyChart = ({ index, questionCard, setQuestionCards }) => {
  const dispatch = useDispatch();

  const [open, setOpen] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [selectedImg, setSelectedImg] = useState(null);
  const [base64Img, setBase64Img] = useState(null);
  //   console.log({ base64Img, questionCard });

  useEffect(() => {
    if (base64Img) {
      var newArr = [...questionCard?.bodyCharts];
      newArr.push(base64Img);
      if (newArr?.length > 0) {
        setQuestionCards((prevCards) => {
          return update(prevCards, { [index]: { $merge: { bodyCharts: newArr } } });
        });
        setBase64Img(null);
      }
    }
  }, [questionCard, base64Img]);

  const handleDeleteImg = useCallback(
    (deleteIndex) => {
      var newArr = questionCard?.bodyCharts?.filter((_, i) => i !== deleteIndex);
      setQuestionCards((prevCards) => {
        return update(prevCards, { [index]: { $merge: { bodyCharts: newArr } } });
      });
    },
    [questionCard]
  );

  const handleViewImg = (index, imgSrc) => {
    setSelectedImg({
      index,
      total: questionCard?.bodyCharts?.length,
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
          >
            Chart
          </Button>
        </Wrapper>
      </TitleWrapper>
      {questionCard?.bodyCharts && questionCard?.bodyCharts?.length > 0 ? (
        <Box sx={selectedChartImgsStyle}>
          {questionCard?.bodyCharts?.map((item, index) => (
            <Box position="relative">
              <IconButton className="deleteicon" onClick={() => handleDeleteImg(index)}>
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

export default SubPatientTNoteBodyChart;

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
