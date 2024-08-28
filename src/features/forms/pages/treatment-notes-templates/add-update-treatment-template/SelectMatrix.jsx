import React, { useState } from 'react';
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
  Box,
  Typography,
} from '@mui/material';
import { Add, Remove } from '@mui/icons-material';

import update from 'immutability-helper';

const tableStyles = {
  borderCollapse: 'collapse',
  width: '100%',
  border: '1px solid #ddd',
};

const cellStyles = {
  border: '1px solid #ddd',
  padding: '8px',
};

function SelectMatrix({ index, questionCards, setQuestionCards, questionCard }) {
  // const [tableData, setTableData] = useState([{ id: 1, columns: Array(3).fill(false), name: '' }]);
  // const [columns, setColumns] = useState(['Column 1', 'Column 2', 'Column 3']);

  const addRow = (rowIndex) => {
    const newRow = { id: Date.now(), columns: Array(questionCard?.matrixColumnsArr.length).fill(false), name: '' };

    setQuestionCards((prevCards) => {
      return update(prevCards, {
        [index]: {
          $merge: {
            matrixRowsArr: [
              ...questionCard?.matrixRowsArr.slice(0, rowIndex + 1),
              newRow,
              ...questionCard?.matrixRowsArr.slice(rowIndex + 1),
            ],
          },
        },
      });
    });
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
    const newColumn = `Column ${questionCard?.matrixColumnsArr.length + 1}`;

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

    setQuestionCards((prevCards) => {
      return update(prevCards, {
        [index]: {
          $merge: {
            matrixRowsArr: questionCard?.matrixRowsArr.map((row) => ({
              ...row,
              columns: [...row.columns.slice(0, colIndex + 1), false, ...row.columns.slice(colIndex + 1)],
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

  // const handleCellChange = (rowId, colIndex, value) => {
  //   setTableData(
  //     tableData.map((row) =>
  //       row.id === rowId
  //         ? {
  //             ...row,
  //             columns: row.columns.map((col, index) => (index === colIndex ? value : col)),
  //           }
  //         : row
  //     )
  //   );
  // };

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

  return (
    <TableContainer component={Paper}>
      <Table style={tableStyles}>
        <TableHead>
          <TableRow>
            {/* Static First Column */}
            <TableCell style={cellStyles}></TableCell>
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
                {/* Read-Only Cells with Checkboxes */}
                {row.columns.map((col, colIndex) => (
                  <TableCell key={colIndex} style={cellStyles}>
                    <Box sx={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
                      <Checkbox disabled checked={col} onChange={() => handleCheckboxChange(row.id, colIndex)} />
                    </Box>
                  </TableCell>
                ))}
              </TableRow>
            ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default SelectMatrix;
