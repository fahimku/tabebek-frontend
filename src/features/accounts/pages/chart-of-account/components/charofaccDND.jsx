import React, { useEffect, useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  IconButton,
  Paper,
  TableContainer,
  Grid,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import AccountsTableAction from './AccountsTableAction';
import { accountTableStyle } from 'src/features/accounts/styles';
import ChartOfAccountSearch from './ChartOfAccountSearch';
import { ExpandBtn } from 'src/services/shared/sharedStyle';
import UnfoldLessIcon from '@mui/icons-material/UnfoldLess';
import UnfoldMoreIcon from '@mui/icons-material/UnfoldMore';
import { useSelector } from 'react-redux';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import DragIndicatorIcon from '@mui/icons-material/DragIndicator';

const ChartOfAccountsTable = ({ tableData, isShow, refresh, setSearchResults }) => {
  const { accountsTreeList } = useSelector((state) => state.AccountsSlice);

  const [expandedRows, setExpandedRows] = useState({});
  const [expandAll, setExpandAll] = useState(false);

  const [rows, setRows] = useState(tableData || []);

  useEffect(() => {
    setRows(tableData || []);
  }, [tableData]);
  const collectIds = (data) => {
    const uniqueIds = new Set();

    const recursiveCollect = (data) => {
      for (const item of data) {
        uniqueIds.add(item.id);

        if (item.children_recursive && item.children_recursive.length > 0) {
          recursiveCollect(item.children_recursive);
        }
      }
    };
    recursiveCollect(data);
    const uniqueIdsArray = Array.from(uniqueIds);
    return uniqueIdsArray;
  };

  const toggleRow = (rowId) => {
    setExpandedRows((prevRows) => ({
      ...prevRows,
      [rowId]: !prevRows[rowId],
    }));
  };

  useEffect(() => {
    if (expandAll) {
      const uniqueIdsArray = collectIds(accountsTreeList);
      const updatedRows = { ...expandedRows };
      uniqueIdsArray.forEach((e) => {
        updatedRows[e] = true;
      });
      setExpandedRows(updatedRows);
    } else {
      setExpandedRows({});
    }
  }, [expandAll]);

  const handleDragEnd = (result) => {
    // if (!result.destination) return;
    // const reordered = Array.from(rows);
    // const [removed] = reordered.splice(result.source.index, 1);
    // reordered.splice(result.destination.index, 0, removed);
    // setRows(reordered);
  };

  const renderTree = (node, level = 0) => {
    var parentStyle = {
      paddingLeft: !node?.parent_account_information?.id
        ? `1rem`
        : node?.children_recursive?.length !== 0
          ? `${level * 2}rem !important`
          : `${level * 2.5}rem !important`,
      fontWeight: !node?.parent_account_information?.id ? 'bold' : '',
    };
    var fWeight = { fontWeight: !node?.parent_account_information?.id ? 'bold' : '' };
    return (
      <>
        <TableRow hover key={node?.id}>
          <TableCell sx={[parentStyle, { minWidth: '16rem' }]}>
            {node?.children_recursive?.length !== 0 && (
              <IconButton onClick={() => toggleRow(node?.id)}>
                {expandedRows[node?.id] ? <ExpandMoreIcon /> : <ChevronRightIcon />}
              </IconButton>
            )}
            {`${node?.account_code} - ${node?.english_name}`}
          </TableCell>
          <TableCell sx={fWeight}>{node?.account_category_information?.account_category}</TableCell>
          <TableCell sx={fWeight}>{node?.description}</TableCell>
          <TableCell>0.00</TableCell>
          <TableCell>0.00</TableCell>
          <TableCell>0.00</TableCell>
          <TableCell align="center">
            <AccountsTableAction row={node} />
          </TableCell>
        </TableRow>
        {expandedRows[node?.id] &&
          node?.children_recursive &&
          node?.children_recursive.map((child) => renderTree(child, level + 1))}
      </>
    );
  };

  return (
    <>
      {isShow && (
        <>
          <Grid item xs={10} md={11}>
            <ChartOfAccountSearch
              data={accountsTreeList}
              setSearchResults={setSearchResults}
              setExpandedRows={setExpandedRows}
              refresh={refresh}
            />
          </Grid>
          <Grid item xs={2} md={1}>
            <ExpandBtn onClick={() => setExpandAll(!expandAll)} size="small">
              {expandAll ? <UnfoldLessIcon /> : <UnfoldMoreIcon />}
            </ExpandBtn>
          </Grid>
        </>
      )}
      <Grid item xs={12}>
        <Paper sx={accountTableStyle}>
          <TableContainer size="small">
            <Table stickyHeader aria-label="sticky table">
              <TableHead>
                <TableRow>
                  <TableCell>Account Name</TableCell>
                  <TableCell>Type</TableCell>
                  <TableCell>Description</TableCell>
                  <TableCell>Debit</TableCell>
                  <TableCell>Credit</TableCell>
                  <TableCell>Balance</TableCell>
                  <TableCell align="center">Actions</TableCell>
                </TableRow>
              </TableHead>
              <DragDropContext onDragEnd={handleDragEnd}>
                <Droppable droppableId="accounts-droppable">
                  {(provided) => (
                    <TableBody ref={provided.innerRef} {...provided.droppableProps}>
                      {rows.map((parentNode, index) => (
                        <Draggable key={parentNode.id} draggableId={String(parentNode.id)} index={index}>
                          {(provided, snapshot) => (
                            <>
                              <TableRow
                                hover
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                {...provided.dragHandleProps}
                                sx={{
                                  backgroundColor: snapshot.isDragging ? '#f5f5f5' : 'inherit',
                                }}
                              >
                                <TableCell sx={{ paddingLeft: '1rem', fontWeight: 'bold', minWidth: '16rem' }}>
                                  {/* <IconButton
                                    sx={{
                                      height: '100%',
                                      p: '0',
                                      '&:hover': {
                                        background: 'none',
                                        color: '#000 !important',
                                      },
                                    }}
                                  >
                                    <DragIndicatorIcon fontSize="small" />
                                  </IconButton> */}
                                  {parentNode?.children_recursive?.length > 0 && (
                                    <IconButton onClick={() => toggleRow(parentNode.id)}>
                                      {expandedRows[parentNode.id] ? <ExpandMoreIcon /> : <ChevronRightIcon />}
                                    </IconButton>
                                  )}
                                  {`${parentNode?.account_code} - ${parentNode?.english_name}`}
                                </TableCell>
                                <TableCell sx={{ fontWeight: 'bold' }}>
                                  {parentNode?.account_category_information?.account_category}
                                </TableCell>
                                <TableCell sx={{ fontWeight: 'bold' }}>{parentNode?.description}</TableCell>
                                <TableCell>0.00</TableCell>
                                <TableCell>0.00</TableCell>
                                <TableCell>0.00</TableCell>
                                <TableCell align="center">
                                  <AccountsTableAction row={parentNode} />
                                </TableCell>
                              </TableRow>

                              {/* Render Children if Expanded */}
                              {expandedRows[parentNode.id] &&
                                parentNode.children_recursive?.map(
                                  (child) => renderTree(child, 1) // Start from level 1
                                )}
                            </>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </TableBody>
                  )}
                </Droppable>
              </DragDropContext>
            </Table>
          </TableContainer>
        </Paper>
      </Grid>
    </>
  );
};

export default ChartOfAccountsTable;
