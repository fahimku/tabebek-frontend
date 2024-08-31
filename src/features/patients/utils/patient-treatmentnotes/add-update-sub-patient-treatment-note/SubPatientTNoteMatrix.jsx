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
  Typography,
} from '@mui/material';
import { Add, Remove } from '@mui/icons-material';

import update from 'immutability-helper';

const tableStyles = {
  borderCollapse: 'collapse',
  width: '100%',
  border: '1px solid #ddd',
  marginBottom:'0.5rem'
};

const cellStyles = {
  border: '1px solid #ddd',
  padding: '8px',
};

function SubPatientTNoteMatrix({ index, questionCards, setQuestionCards, questionCard }) {
  const handleCheckboxChange = (rowId, colIndex) => {
    setQuestionCards((prevCards) => {
      return update(prevCards, {
        [index]: {
          $merge: {
            matrixRowsArr: questionCard?.matrixRowsArr.map((row) =>
              row.id === rowId
                ? {
                    ...row,
                    columns: row.columns.map((col, index) => (index === colIndex ? !col : col)),
                  }
                : row
            ),
          },
        },
      });
    });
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
                  <Typography component={'p'}>{col}</Typography>
                </TableCell>
              ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {questionCard?.matrixRowsArr &&
            questionCard?.matrixRowsArr.map((row) => (
              <TableRow key={row.id}>
                {/* Editable First Cell with Row Management */}
                <TableCell style={cellStyles}>
                  <Typography> {row.name}</Typography>
                </TableCell>
                {/* Read-Only Cells with Checkboxes */}
                {row.columns.map((col, colIndex) => (
                  <TableCell key={colIndex} style={cellStyles}>
                    <Box sx={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
                      <Checkbox checked={col} onChange={() => handleCheckboxChange(row.id, colIndex)} />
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

export default SubPatientTNoteMatrix;
