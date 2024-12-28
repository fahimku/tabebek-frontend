import React from 'react';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import RemoveCircleOutlineIcon from '@mui/icons-material/RemoveCircleOutline';
import { Box, Checkbox, IconButton } from '@mui/material';
import MuiTextField from 'src/components/form/MuiTextField';
import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
import { useRef } from 'react';
import { useDrag, useDrop } from 'react-dnd';
import update from 'immutability-helper';
import { v4 as uuidv4 } from 'uuid';

import MoveDownIcon from '@mui/icons-material/MoveDown';

const DropDownBtnGroup = ({ dropDownCards, setDropDownCards, item, index, moveCard, language }) => {
  const ref = useRef(null);

  const [{ handlerId }, drop] = useDrop({
    accept: 'checkbox',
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
    type: 'checkbox',
    item: () => {
      return { id: item?.id, index };
    },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const opacity = isDragging ? 0 : 1;
  const isShowDragIcon = index !== dropDownCards?.length - 1 && index !== dropDownCards?.length - 2 && item?.isAdd;
  drag(drop(ref));

  const handleAddRemoveSign = (isAdd) => {
    const radioObj = {
      id: uuidv4(),
      isAdd: false,
      value: '',
      subDropDownContent: [],
    };
    setDropDownCards((prevCards = []) => {
      if (isAdd) {
        return update(prevCards, {
          $splice: [[index + 1, 0, radioObj]], // Add the new item
        });
      }

      if (!isAdd) {
        return update(prevCards, {
          $splice: [[index, 1]], // Remove the item at the specified index
        });
      }

      // Ensure prevCards[index] is an object before merging
      const currentItem = prevCards[index] || {};

      return update(prevCards, {
        [index]: { $set: { ...currentItem, isAdd: !currentItem.isAdd } }, // Replace the item at index
      });
    });

    // setDropDownCards((prevCards) => update(prevCards, { [index]: { $merge: { isAdd: !item?.isAdd } } }));
  };
  const handleAddRemoveSignSub = (isAdd) => {
    const radioObjSub = {
      id: uuidv4(),
      isAdd: false,
      value: '',
      // subDropDownContent: [], // Add a sub-list to each sub-item
    };

    setDropDownCards((prevCards = []) => {
      // Ensure the current item exists and has the subDropDownContent array initialized
      const currentItem = prevCards[index] || {};
      const currentSubDropDownContent = currentItem.subDropDownContent || [];

      if (isAdd) {
        // Add the new sub-item to the current item's subDropDownContent
        return update(prevCards, {
          [index]: {
            subDropDownContent: { $set: [...currentSubDropDownContent, radioObjSub] }, // Ensure the array exists, then append
          },
        });
      } else {
        // Remove the last sub-item from the current item's subDropDownContent if it exists
        if (currentSubDropDownContent.length > 0) {
          return update(prevCards, {
            [index]: {
              subDropDownContent: { $splice: [[currentSubDropDownContent.length - 1, 1]] }, // Remove sub-item
            },
          });
        }
        return prevCards; // If no sub-items exist, return the current state without changes
      }
    });
  };

  const handleSubItemChange = (e, parentIndex, subIndex, newValue ) => {
    const { value } = e.target;
    setDropDownCards((prevCards) => {
      return update(prevCards, {
        [parentIndex]: {
          subDropDownContent: { [subIndex]: { $merge: { [newValue]: value } } },
          
        },
      });
    });
  };

  const handleBoxInputChange = (e, newValue) => {
    const { value } = e.target;
    setDropDownCards((prevCards) => {
      // return update(prevCards, { [index]: { $merge: { value } } });
      return update(prevCards, { [index]: { $merge: { [newValue]: value } } });

    });
  };

  return (
    <Box>
      <Box ref={preview} sx={{ ...checkboxGroupStyle, opacity }} data-handler-id={handlerId}>
        <IconButton ref={drag(drop(ref))} className="dragIcon">
          <DragIndicatorIcon />
        </IconButton>

        <IconButton
          sx={{
            '.MuiSvgIcon-root': {
              color: (t) => t.palette.primary.main,
            },
          }}
          onClick={() => handleAddRemoveSign(true)}
        >
          {/* {item?.isAdd ? <RemoveCircleOutlineIcon /> : <AddCircleOutlineIcon />} */}
          {<AddCircleOutlineIcon />}
        </IconButton>

        {/* <Checkbox readOnly disableRipple checked={item?.isAdd} value={item?.isAdd} /> */}
        {language !== "arabic" &&
        <input
          type="text"
          className="secTitleStyle"
          placeholder="Item text..."
          value={item?.value}
          onChange={(e) => handleBoxInputChange(e, 'value')}

        />
        }
        {language !== "english" &&
        <input
          placeholder="نص العنصر..."
          className="secTitleStyle"
          style={{
            direction: 'rtl',
          }}
          value={item?.valueArabic}
          onChange={(e) => handleBoxInputChange(e, 'valueArabic')}
        />
        }
        <IconButton
          sx={{
            '.MuiSvgIcon-root': {
              color: (t) => t.palette.primary.main,
            },
          }}
          onClick={() => handleAddRemoveSignSub(true)}
        >
          {/* {item?.isAdd ? <RemoveCircleOutlineIcon /> : <AddCircleOutlineIcon />} */}
          {<MoveDownIcon />}
        </IconButton>
        <IconButton
          disabled={dropDownCards?.length === 1}
          sx={{
            '.MuiSvgIcon-root': {
              color: (t) => (dropDownCards?.length === 1 ? 'gray' : 'red'),
            },
          }}
          onClick={() => handleAddRemoveSign(false)}
        >
          {<RemoveCircleOutlineIcon />}
        </IconButton>
      </Box>
      <Box>
        {item.subDropDownContent?.map((subItem, subIndex) => (
          <Box marginX={'10%'} width={'80%'} key={subItem.id} sx={{ ...checkboxGroupStyle }}>
            <IconButton onClick={() => handleAddRemoveSignSub(true)}>{<AddCircleOutlineIcon />}</IconButton>
            <input
              type="text"
              className="secTitleStyle"
              placeholder="Sub item text..."
              value={subItem.value}
              onChange={(e) => handleSubItemChange(e, index, subIndex, "value")} // You can define a function to handle changes for sub-items
            />
             <input
              placeholder="نص العنصر الفرعي..."
              className="secTitleStyle"
              style={{
                direction: 'rtl',
              }}
              value={subItem?.valueArabic}
              onChange={(e) => handleSubItemChange(e, index, subIndex, 'valueArabic')}
            />
            <IconButton
              sx={{
                '.MuiSvgIcon-root': {
                  color: 'red',
                },
              }}
              onClick={() => handleAddRemoveSignSub(false)}
            >
              {<RemoveCircleOutlineIcon />}
            </IconButton>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default DropDownBtnGroup;

const checkboxGroupStyle = {
  display: 'flex',
  alignItems: 'center',
  border: '1px dashed gray',
  padding: '0.2rem 0.5rem',
  marginBottom: '.5rem',
  backgroundColor: 'white',

  '.emptyBox': {
    padding: '15px',
  },

  ':hover': {
    '.dragIcon': {
      '.MuiSvgIcon-root': {
        opacity: 1,
      },
    },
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
};
