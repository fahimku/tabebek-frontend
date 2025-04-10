import React from 'react';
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

const GridColumn = ({ index, questionCards, setQuestionCards, questionCard }) => {
  const addRow = (rowIndex) => {
    const newRow = { id: Date.now(), columns: Array(questionCard?.gridColumnsArr?.length - 1).fill(), name: '' };

    setQuestionCards((prevCards) => {
      return update(prevCards, {
        [index]: {
          $merge: {
            gridRowsArr: [
              ...questionCard?.gridRowsArr.slice(0, rowIndex + 1),
              newRow,
              ...questionCard?.gridRowsArr.slice(rowIndex + 1),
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
            gridRowsArr: questionCard?.gridRowsArr.filter((row) => row.id !== rowId),
          },
        },
      });
    });
  };

  const addColumn = (colIndex) => {
    const newColumn = `Column ${questionCard?.gridColumnsArr?.length + 1}`;

    setQuestionCards((prevCards) => {
      return update(prevCards, {
        [index]: {
          $merge: {
            gridColumnsArr: [
              ...questionCard?.gridColumnsArr.slice(0, colIndex + 1),
              newColumn,
              ...questionCard?.gridColumnsArr.slice(colIndex + 1),
            ],
          },
        },
      });
    });

    setQuestionCards((prevCards) => {
      return update(prevCards, {
        [index]: {
          $merge: {
            gridRowsArr: questionCard?.gridRowsArr.map((row) => ({
              ...row,
              columns: [...row.columns.slice(0, colIndex + 1), '', ...row.columns.slice(colIndex + 1)],
            })),
          },
        },
      });
    });
  };

  const removeColumn = (colIndex) => {
    if (questionCard?.gridColumnsArr.length > 1) {
      setQuestionCards((prevCards) => {
        return update(prevCards, {
          [index]: {
            $merge: {
              gridColumnsArr: questionCard?.gridColumnsArr.filter((_, index) => index !== colIndex),
            },
          },
        });
      });

      setQuestionCards((prevCards) => {
        return update(prevCards, {
          [index]: {
            $merge: {
              gridRowsArr: questionCard?.gridRowsArr.map((row) => ({
                ...row,
                columns: row.columns.filter((_, index) => index + 1 !== colIndex),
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
            gridColumnsArr: questionCard?.gridColumnsArr.map((col, index) => (index === colIndex ? value : col)),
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
            gridRowsArr: questionCard?.gridRowsArr.map((row) => (row.id === rowId ? { ...row, name: value } : row)),
          },
        },
      });
    });
  };

  const handleRowIndexChange = (rowId, value, colIndex) => {
    setQuestionCards((prevCards) => {
      return update(prevCards, {
        [index]: {
          $merge: {
            gridRowsArr: questionCard?.gridRowsArr.map((row) =>
              row.id === rowId
                ? {
                    ...row,
                    columns: row.columns.map((col, idx) => (idx === colIndex ? value : col)),
                  }
                : row
            ),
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

  console.log({ questionCard });

  return (
    <TableContainer component={Paper}>
      <Table style={tableStyles}>
        <TableHead>
          <TableRow>
            {/* Static First Column */}
            {/* <TableCell style={cellStyles}></TableCell> */}
            {/* Editable Column Headers */}
            {questionCard?.gridColumnsArr &&
              questionCard?.gridColumnsArr?.map((col, colIndex) => (
                <TableCell key={colIndex} style={cellStyles}>
                  <div style={{ display: 'flex', alignItems: 'center' }}>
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
                    <IconButton
                      onClick={() => removeColumn(colIndex)}
                      size="small"
                      color="secondary"
                      disabled={questionCard?.gridColumnsArr?.length === 1}
                    >
                      <Remove />
                    </IconButton>
                  </div>
                </TableCell>
              ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {questionCard?.gridRowsArr &&
            questionCard?.gridRowsArr?.map((row, rowIndex) => (
              <TableRow key={row.id}>
                {/* Editable First Cell with Row Management */}
                <TableCell style={cellStyles}>
                  <div style={{ display: 'flex', alignItems: 'center' }}>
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
                    <IconButton
                      disabled={questionCard?.gridRowsArr && questionCard?.gridRowsArr.length === 1}
                      onClick={() => removeRow(row.id)}
                      size="small"
                      color="secondary"
                    >
                      <Remove />
                    </IconButton>
                  </div>
                </TableCell>
                {/* Read-Only Cells with Checkboxes */}
                {row?.columns?.map((col, colIndex) => {
                  console.log(colIndex, 'colIndex');
                  return (
                    <TableCell key={colIndex} style={cellStyles}>
                      <Box
                        sx={{
                          width: '100%',
                          display: 'flex',
                          // , justifyContent: 'center'
                        }}
                      >
                        <TextField
                          value={col}
                          onChange={(e) => handleRowIndexChange(row?.id, e.target.value, colIndex)}
                          variant="outlined"
                          size="small"
                          style={{ margin: '0 8px' }}
                        />
                        {/* <Checkbox disabled checked={col} onChange={() => handleCheckboxChange(row.id, colIndex)} /> */}
                      </Box>
                    </TableCell>
                  );
                })}
              </TableRow>
            ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default GridColumn;
