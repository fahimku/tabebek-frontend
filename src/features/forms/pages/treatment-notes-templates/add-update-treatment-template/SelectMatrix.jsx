import React, {useState} from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  TextField,
  Checkbox,
  Box, MenuItem, Menu, ListItemIcon, ListItemText, 
  FormControlLabel, FormLabel, Radio, RadioGroup
} from '@mui/material';
import { Add, Remove } from '@mui/icons-material';
import update from 'immutability-helper';
import TextFieldsIcon from '@mui/icons-material/TextFields';
import CheckBoxIcon from '@mui/icons-material/CheckBox';
import EditIcon from '@mui/icons-material/Edit';

const tableStyles = {
  borderCollapse: 'collapse',
  width: '100%',
  border: '1px solid #ddd',
  marginBottom: "10px"
};

const cellStyles = {
  border: '1px solid #ddd',
  padding: '8px',
};

function SelectMatrix({ index, questionCards, setQuestionCards, questionCard }) {

  // const addRow = (rowIndex) => {
  //   const newRow = { id: Date.now(), columns: Array(questionCard?.matrixColumnsArr.length).fill(false), name: '' };

  //   setQuestionCards((prevCards) => {
  //     return update(prevCards, {
  //       [index]: {
  //         $merge: {
  //           matrixRowsArr: [
  //             ...questionCard?.matrixRowsArr.slice(0, rowIndex + 1),
  //             newRow,
  //             ...questionCard?.matrixRowsArr.slice(rowIndex + 1),
  //           ],
  //         },
  //       },
  //     });
  //   });
  // };

  const addRow = (rowIndex) => {
    const matrixType = questionCard?.matrixType || 'checkbox';
  
    const defaultValue = matrixType === 'text' ? '' : false;
    const newRow = {
      id: Date.now(),
      columns: Array(questionCard?.matrixColumnsArr.length).fill(defaultValue),
      name: '',
    };
  
    setQuestionCards((prevCards) =>
      update(prevCards, {
        [index]: {
          $merge: {
            matrixRowsArr: [
              ...questionCard?.matrixRowsArr.slice(0, rowIndex + 1),
              newRow,
              ...questionCard?.matrixRowsArr.slice(rowIndex + 1),
            ],
          },
        },
      })
    );
  };

  const removeRow = (rowId) => {
    setQuestionCards((prevCards) => {
      return update(prevCards, {
        [index]: {
          $merge: {
            matrixRowsArr: questionCard?.matrixRowsArr.filter((row) => row.id !== rowId),
          },
        },
      });
    });
  };

  const addColumn = (colIndex) => {
    const matrixType = questionCard?.matrixType || 'checkbox';
    const defaultValue = matrixType === 'text' ? '' : false;
    const newColumn = `Column ${questionCard?.matrixColumnsArr.length + 1}`;
  
    // Add the new column title
    setQuestionCards((prevCards) => {
      return update(prevCards, {
        [index]: {
          $merge: {
            matrixColumnsArr: [
              ...questionCard?.matrixColumnsArr.slice(0, colIndex + 1),
              newColumn,
              ...questionCard?.matrixColumnsArr.slice(colIndex + 1),
            ],
          },
        },
      });
    });
  
    // Add the default value for the new column to each row
    setQuestionCards((prevCards) => {
      return update(prevCards, {
        [index]: {
          $merge: {
            matrixRowsArr: questionCard?.matrixRowsArr.map((row) => ({
              ...row,
              columns: [
                ...row.columns.slice(0, colIndex + 1),
                defaultValue,
                ...row.columns.slice(colIndex + 1),
              ],
            })),
          },
        },
      });
    });
  };  

  const removeColumn = (colIndex) => {
    if (questionCard?.matrixColumnsArr.length > 1) {
      setQuestionCards((prevCards) => {
        return update(prevCards, {
          [index]: {
            $merge: {
              matrixColumnsArr: questionCard?.matrixColumnsArr.filter((_, index) => index !== colIndex),
            },
          },
        });
      });

      setQuestionCards((prevCards) => {
        return update(prevCards, {
          [index]: {
            $merge: {
              matrixRowsArr: questionCard?.matrixRowsArr.map((row) => ({
                ...row,
                columns: row.columns.filter((_, index) => index !== colIndex),
              })),
            },
          },
        });
      });
    }
  };

  const handleColumnTitleChange = (colIndex, value) => {
    setQuestionCards((prevCards) => {
      return update(prevCards, {
        [index]: {
          $merge: {
            matrixColumnsArr: questionCard?.matrixColumnsArr.map((col, index) => (index === colIndex ? value : col)),
          },
        },
      });
    });
  };

  const handleRowNameChange = (rowIndex, value) => {
    setQuestionCards((prevCards) => {
      return update(prevCards, {
        [index]: {
          $merge: {
            matrixFirstRowName: rowIndex === 0 ? value : prevCards[index].matrixFirstRowName,
          },
        },
      });
    });
  };

  const handleRowTitleChange = (rowId, value) => {
    setQuestionCards((prevCards) => {
      return update(prevCards, {
        [index]: {
          $merge: {
            matrixRowsArr: questionCard?.matrixRowsArr.map((row) => (row.id === rowId ? { ...row, name: value } : row)),
          },
        },
      });
    });
  };

  const handleCheckboxChange = (rowId, colIndex) => {
    setTableData(
      tableData.map((row) =>
        row.id === rowId
          ? {
              ...row,
              columns: row.columns.map((col, index) => (index === colIndex ? !col : col)),
            }
          : row
      )
    );
  };

  const handleInputChange = (rowId, colIndex, value) => {
    setQuestionCards((prevCards) =>
      update(prevCards, {
        [index]: {
          $merge: {
            matrixRowsArr: questionCard?.matrixRowsArr.map((row) =>
              row.id === rowId
                ? {
                    ...row,
                    columns: row.columns.map((col, i) => (i === colIndex ? value : col)),
                  }
                : row
            ),
          },
        },
      })
    );
  };

  console.log(questionCard,"questionCard");

  const handleMatrixType = ({ target: { value } }) => {
    const newColumns = value === 'text'
      ? Array(questionCard?.matrixColumnsArr.length).fill('')
      : Array(questionCard?.matrixColumnsArr.length).fill(false);
  
    setQuestionCards((prevCards) => {
      return update(prevCards, {
        [index]: {
          $merge: {
            matrixType: value,
            matrixRowsArr: questionCard?.matrixRowsArr.map((row) => ({
              ...row,
              columns: [...newColumns]
            })),
          },
        },
      });
    });
  };
  
  return (
  <>
    <TableContainer component={Paper}>
      <Table style={tableStyles}>
        <TableHead>
          <TableRow>
            {/* Static First Column */}
            {/* <TableCell style={cellStyles}></TableCell> */}
            <TableCell style={cellStyles}>
            {questionCard.matrixType === 'text' ?
            <TextField
                value={questionCard?.matrixFirstRowName || ""}
                onChange={(e) => handleRowNameChange(0, e.target.value)}
                variant="outlined"
                size="small"
                style={{ width: '90%', margin: "0 10px" }}
              />
              : 
              ""
            }
            </TableCell>
            {/* Editable Column Headers */}
            {questionCard?.matrixColumnsArr &&
              questionCard?.matrixColumnsArr.map((col, colIndex) => (
                <TableCell key={colIndex} style={cellStyles}>
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    <IconButton
                      onClick={() => removeColumn(colIndex)}
                      size="small"
                      color="secondary"
                      disabled={questionCard?.matrixColumnsArr.length === 1}
                    >
                      <Remove />
                    </IconButton>
                    <TextField
                      value={col}
                      onChange={(e) => handleColumnTitleChange(colIndex, e.target.value)}
                      variant="outlined"
                      size="small"
                      style={{ margin: '0 8px' }}
                    />
                    <IconButton onClick={() => addColumn(colIndex)} size="small" color="primary">
                      <Add />
                    </IconButton>
                  </div>
                </TableCell>
              ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {questionCard?.matrixRowsArr &&
            questionCard?.matrixRowsArr.map((row, rowIndex) => (
              <TableRow key={row.id}>
                {/* Editable First Cell with Row Management */}
                <TableCell style={cellStyles}>
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    <IconButton
                      disabled={questionCard?.matrixRowsArr && questionCard?.matrixRowsArr.length === 1}
                      onClick={() => removeRow(row.id)}
                      size="small"
                      color="secondary"
                    >
                      <Remove />
                    </IconButton>
                    <TextField
                      value={row.name}
                      onChange={(e) => handleRowTitleChange(row.id, e.target.value)}
                      variant="outlined"
                      size="small"
                      style={{ margin: '0 8px' }}
                    />
                    <IconButton onClick={() => addRow(rowIndex)} size="small" color="primary">
                      <Add />
                    </IconButton>
                  </div>
                </TableCell>
                {row.columns.map((col, colIndex) => (
                  <TableCell key={colIndex} style={cellStyles}>
                    <Box sx={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
                      {questionCard.matrixType === 'text' ? (
                      <TextField
                        size="small"
                        value={row.columns[colIndex] || ''}
                        onChange={(e) => handleInputChange(row.id, colIndex, e.target.value)}
                        sx={{ width: '100%' }}
                      />
                    ) : (
                      <Checkbox disabled checked={col} onChange={() => handleCheckboxChange(row.id, colIndex)} />
                    )}
                    </Box>
                  </TableCell>
                ))}
              </TableRow>
            ))}
        </TableBody>
      </Table>
    </TableContainer>

    <FormLabel component="label">Select Type</FormLabel>
    <RadioGroup
      row={'checkbox'}
      value={questionCard?.matrixType}
      onChange={handleMatrixType}
    >
      <FormControlLabel value="checkbox" control={<Radio size="small" />} label="CheckBox" />
      <FormControlLabel value="text" control={<Radio size="small" />} label="Text" />
    </RadioGroup>
    </>
  );
}

export default SelectMatrix;
