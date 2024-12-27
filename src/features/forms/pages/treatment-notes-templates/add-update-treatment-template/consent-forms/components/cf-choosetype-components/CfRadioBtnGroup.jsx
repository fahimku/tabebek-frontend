import React from 'react';
import Radio from '@mui/material/Radio';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import RemoveCircleOutlineIcon from '@mui/icons-material/RemoveCircleOutline';
import { Box, IconButton } from '@mui/material';
import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
import { useRef } from 'react';
import { useDrag, useDrop } from 'react-dnd';
import update from 'immutability-helper';
import { v4 as uuidv4 } from 'uuid';

const CfRadioBtnGroup = ({ radioCards, setRadioCards, item, index, moveCard, language }) => {
  const ref = useRef(null);

  const [{ handlerId }, drop] = useDrop({
    accept: 'radio',
    collect(monitor) {
      return {
        handlerId: monitor.getHandlerId(),
      };
    },
    hover(item, monitor) {
      if (!ref.current) {
        return;
      }
      const dragIndex = item.index;
      const hoverIndex = index;
      if (dragIndex === hoverIndex) {
        return;
      }
      const hoverBoundingRect = ref.current?.getBoundingClientRect();
      const hoverMiddleY = (hoverBoundingRect.bottom - hoverBoundingRect.top) / 2;
      const clientOffset = monitor.getClientOffset();
      const hoverClientY = clientOffset.y - hoverBoundingRect.top;
      if (dragIndex < hoverIndex && hoverClientY < hoverMiddleY) {
        return;
      }
      if (dragIndex > hoverIndex && hoverClientY > hoverMiddleY) {
        return;
      }
      moveCard(dragIndex, hoverIndex);
      item.index = hoverIndex;
    },
  });

  const [{ isDragging }, drag, preview] = useDrag({
    type: 'radio',
    item: () => {
      return { id: item.id, index };
    },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const opacity = isDragging ? 0 : 1;
  const isShowDragIcon = index !== radioCards?.length - 1 && index !== radioCards?.length - 2 && item?.isAdd;
  drag(drop(ref));

  const handleAddRemoveSign = () => {
    const radioObj = {
      id: uuidv4(),
      isAdd: false,
      value: '',
    };
    setRadioCards((prevCards) => {
      if (index === prevCards?.length - 3) {
        console.log(1);
        if (!item?.isAdd) {
          return update(prevCards, {
            $splice: [[index + 1, 0, radioObj]],
          });
        }
      }
      if (index === prevCards?.length - 4) {
        console.log(2);
        if (item?.isAdd) {
          return update(prevCards, {
            $splice: [[index + 1, 1]],
          });
        }
      }
      return update(prevCards, { [index]: { $merge: { isAdd: !item?.isAdd } } });
    });
    setRadioCards((prevCards) => update(prevCards, { [index]: { $merge: { isAdd: !item?.isAdd } } }));
  };

  const handleRadioInputChange = (e, newValue) => {
    const { value } = e.target;
    setRadioCards((prevCards) => {
      return update(prevCards, { [index]: { $merge: { [newValue]: value } } });
    });
  };

  return (
    <Box sx={{ ...radioGroupStyle, opacity }} ref={preview} data-handler-id={handlerId}>
      {isShowDragIcon ? (
        <IconButton ref={drag(drop(ref))} className="dragIcon">
          <DragIndicatorIcon />
        </IconButton>
      ) : (
        <Box className="emptyBox"></Box>
      )}
      <IconButton
        sx={{
          '.MuiSvgIcon-root': {
            color: (t) => (item?.isAdd ? t.palette.primary.main : 'red'),
          },
        }}
        onClick={() => handleAddRemoveSign()}
      >
        {item?.isAdd ? <RemoveCircleOutlineIcon /> : <AddCircleOutlineIcon />}
      </IconButton>
      <Radio readOnly disableRipple disabled checked={item?.isAdd} value={item?.isAdd} className="radioStyle" />
      {language !== "arabic" &&
      <input
        type="text"
        className="secTitleStyle"
        disabled={!isShowDragIcon}
        placeholder="Answer text..."
        value={item?.value}
        onChange={(e) => handleRadioInputChange(e, 'value')}
      />
      }
      {language !== "english" &&
      <input
        type="text"
        className="secTitleStyle"
        style={{ direction: 'rtl' }}
        disabled={!isShowDragIcon}
        placeholder="أجب عن النص العربي..."
        value={item?.valueArabic}
        onChange={(e) => handleRadioInputChange(e, 'valueArabic')}
      />
      }
    </Box>
  );
};

export default CfRadioBtnGroup;

// style={{
//   ':hover': {
//     border: (t) => isShowDragIcon ? `2px solid ${t.palette.primary.main}` : 'none',
//     borderRadius: isShowDragIcon ? '5px' : '',
//   },
// }}

const radioGroupStyle = {
  display: 'flex',
  alignItems: 'center',
  // width: '35%',
  border: '1px dashed gray',
  padding: '0.2rem 0.5rem',
  marginBottom: '.5rem',
  backgroundColor: 'white',
  '.emptyBox': {
    padding: '15px',
  },

  '.secTitleStyle': {
    height: '2.2rem',
    background: 'transparent',
    border: 'none',
    padding: '5px',
    width: '80%',
    ':focus': {
      outlineColor: (t) => t.palette.primary.main,
    },
  },

  ':hover': {
    '.dragIcon': {
      '.MuiSvgIcon-root': {
        opacity: 1,
      },
    },
  },
  '.MuiIconButton-root': {
    borderRadius: '50%',
  },
  '.dragIcon': {
    cursor: 'move',
    '.MuiSvgIcon-root': {
      opacity: 0,
      cursor: 'move',
      fontSize: '1.2rem',
      color: (t) => t.palette.gray,
    },
  },
  '.radioStyle': {
    color: 'red',
    '&.Mui-checked': {
      color: 'red',
    },
  },
};
