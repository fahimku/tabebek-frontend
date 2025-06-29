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
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import AccountsTableAction from './AccountsTableAction';
import { accountTableStyle } from 'src/features/accounts/styles';
import ChartOfAccountSearch from './ChartOfAccountSearch';
import { ExpandBtn } from 'src/services/shared/sharedStyle';
import UnfoldLessIcon from '@mui/icons-material/UnfoldLess';
import UnfoldMoreIcon from '@mui/icons-material/UnfoldMore';
import { useSelector } from 'react-redux';

const reorder = (list, startIndex, endIndex) => {
  const result = Array.from(list);
  const [removed] = result.splice(startIndex, 1);
  result.splice(endIndex, 0, removed);
  return result;
};

const ChartOfAccountsTable = ({ tableData, isShow, refresh, setSearchResults }) => {
  const { accountsTreeList } = useSelector((state) => state.AccountsSlice);
  const [expandedRows, setExpandedRows] = useState({});
  const [expandAll, setExpandAll] = useState(false);
  const [localData, setLocalData] = useState([]);

  useEffect(() => {
    setLocalData(tableData);
  }, [tableData]);

  const collectIds = (data) => {
    const uniqueIds = new Set();
    const recursiveCollect = (data) => {
      for (const item of data) {
        uniqueIds.add(item.id);
        if (item.children_recursive?.length) recursiveCollect(item.children_recursive);
      }
    };
    recursiveCollect(data);
    return Array.from(uniqueIds);
  };

  useEffect(() => {
    if (expandAll) {
      const expanded = {};
      collectIds(accountsTreeList).forEach((id) => (expanded[id] = true));
      setExpandedRows(expanded);
    } else {
      setExpandedRows({});
    }
  }, [expandAll]);

  const toggleRow = (rowId) => {
    setExpandedRows((prev) => ({ ...prev, [rowId]: !prev[rowId] }));
  };

  const renderTree = (nodes, level = 0, parentId = 'root') => (
    <Droppable droppableId={parentId} type={parentId}>
      {(provided) => (
        <tbody ref={provided.innerRef} {...provided.droppableProps}>
          {nodes.map((node, index) => (
            <Draggable key={node?.id} draggableId={`${node?.id}`} index={index}>
              {(provided) => (
                <React.Fragment>
                  <TableRow hover ref={provided.innerRef} {...provided.draggableProps} {...provided.dragHandleProps}>
                    <TableCell
                      sx={{
                        paddingLeft: node?.parent_account_information ? `${level * 2.5}rem` : '1rem',
                        fontWeight: !node?.parent_account_information ? 'bold' : '',
                        minWidth: '16rem',
                      }}
                    >
                      {node?.children_recursive?.length > 0 && (
                        <IconButton onClick={() => toggleRow(node.id)}>
                          {expandedRows[node.id] ? <ExpandMoreIcon /> : <ChevronRightIcon />}
                        </IconButton>
                      )}
                      {`${node.account_code} - ${node.english_name}`}
                    </TableCell>
                    <TableCell>{node?.account_category_information?.account_category}</TableCell>
                    <TableCell>{node?.description}</TableCell>
                    <TableCell>{node?.tag_information?.map((i) => i.name)?.join(', ')}</TableCell>
                    <TableCell>0.00</TableCell>
                    <TableCell>0.00</TableCell>
                    <TableCell>0.00</TableCell>
                    <TableCell align="center">
                      <AccountsTableAction row={node} />
                    </TableCell>
                  </TableRow>
                  {expandedRows[node.id] && renderTree(node.children_recursive || [], level + 1, `${node.id}`)}
                </React.Fragment>
              )}
            </Draggable>
          ))}
          {provided.placeholder}
        </tbody>
      )}
    </Droppable>
  );

  const onDragEnd = (result) => {
    const { source, destination, type } = result;
    if (!destination) return;
    if (source.droppableId !== destination.droppableId) return;

    const findGroup = (list, groupId) => {
      return groupId === 'root' ? list : list.find((item) => `${item.id}` === groupId)?.children_recursive || [];
    };

    const updateGroup = (list, groupId, newItems) => {
      if (groupId === 'root') return newItems;
      return list.map((item) => {
        if (`${item.id}` === groupId) {
          return {
            ...item,
            children_recursive: newItems,
          };
        }
        return {
          ...item,
          children_recursive: updateGroup(item.children_recursive || [], groupId, newItems),
        };
      });
    };

    const group = findGroup(localData, source.droppableId);
    const reordered = reorder(group, source.index, destination.index);
    const updatedTree = updateGroup(localData, source.droppableId, reordered);
    setLocalData(updatedTree);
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
            <Table stickyHeader>
              <TableHead>
                <TableRow>
                  <TableCell>Account Name</TableCell>
                  <TableCell>Type</TableCell>
                  <TableCell>Description</TableCell>
                  <TableCell>Tags</TableCell>
                  <TableCell>Debit</TableCell>
                  <TableCell>Credit</TableCell>
                  <TableCell>Balance</TableCell>
                  <TableCell align="center">Actions</TableCell>
                </TableRow>
              </TableHead>
              <DragDropContext onDragEnd={onDragEnd}>{renderTree(localData)}</DragDropContext>
            </Table>
          </TableContainer>
        </Paper>
      </Grid>
    </>
  );
};

export default ChartOfAccountsTable;
