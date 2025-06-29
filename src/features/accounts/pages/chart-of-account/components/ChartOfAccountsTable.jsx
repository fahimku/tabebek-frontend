import React, { useEffect, useState } from 'react';
import { Box, Paper, IconButton, Typography, Grid } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import UnfoldLessIcon from '@mui/icons-material/UnfoldLess';
import UnfoldMoreIcon from '@mui/icons-material/UnfoldMore';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import { useDispatch, useSelector } from 'react-redux';
import { ChartOfAccountDnd } from 'src/features/accounts/config/AccountsApi';
import ChartOfAccountSearch from './ChartOfAccountSearch';
import AccountsTableAction from './AccountsTableAction';
import { ExpandBtn } from 'src/services/shared/sharedStyle';
import { accountTableStyle } from 'src/features/accounts/styles';
import DragIndicatorIcon from '@mui/icons-material/DragIndicator';

const ChartOfAccountsTable = ({ tableData, isShow, refresh, setSearchResults }) => {
  const dispatch = useDispatch();
  const { accountsTreeList } = useSelector((state) => state.AccountsSlice);

  const [expandedRows, setExpandedRows] = useState({});
  const [expandAll, setExpandAll] = useState(false);
  const [treeData, setTreeData] = useState([]);

  const updateAccountPosition = (positions) => {
    dispatch(ChartOfAccountDnd({ positions }));
  };

  useEffect(() => {
    setTreeData(tableData || []);
  }, [tableData]);

  const collectIds = (data) => {
    const ids = [];
    const recurse = (arr) => {
      for (const item of arr) {
        ids.push(item.id);
        if (item?.children_recursive?.length) recurse(item.children_recursive);
      }
    };
    recurse(data);
    return ids;
  };

  useEffect(() => {
    if (expandAll) {
      const allIds = collectIds(accountsTreeList);
      const expanded = {};
      allIds.forEach((id) => (expanded[id] = true));
      setExpandedRows(expanded);
    } else {
      setExpandedRows({});
    }
  }, [expandAll]);

  const toggleRow = (id) => {
    setExpandedRows((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const reorder = (list, startIndex, endIndex) => {
    const result = Array.from(list);
    const [removed] = result.splice(startIndex, 1);
    result.splice(endIndex, 0, removed);
    return result;
  };

  const handleDragEnd = (result) => {
    const { source, destination } = result;
    if (!destination) return;

    const parentId = result.source.droppableId.split('-')[1];
    const parent = parentId === 'root' ? null : parseInt(parentId);

    if (!parent) {
      const reordered = reorder(treeData, source.index, destination.index);
      setTreeData(reordered);
      updateAccountPosition(reordered.map((node, idx) => ({ id: node.id, positions: idx + 1 })));
    } else {
      const updateNested = (nodes) =>
        nodes.map((node) => {
          if (node.id === parent) {
            const newChildren = reorder(node.children_recursive, source.index, destination.index);
            updateAccountPosition(newChildren.map((c, i) => ({ id: c.id, positions: i + 1 })));
            return { ...node, children_recursive: newChildren };
          }
          if (node.children_recursive?.length) {
            return { ...node, children_recursive: updateNested(node.children_recursive) };
          }
          return node;
        });

      const updatedTree = updateNested(treeData);
      setTreeData(updatedTree);
    }
  };

  const rowContent = (node, level) => (
    <Box
      display="flex"
      alignItems="center"
      sx={{
        paddingLeft: `${level * 20}px`,
        minWidth: { xs: '1200px', md: '100%' },
        width: { xs: '1200px', md: '100%' },
      }}
    >
      <IconButton sx={{ width: '4%', p: 0 }}>
        <DragIndicatorIcon fontSize="small" />
      </IconButton>
      {node.children_recursive?.length ? (
        <IconButton onClick={() => toggleRow(node.id)} size="small" sx={{ width: '4%' }}>
          {expandedRows[node.id] ? <ExpandMoreIcon /> : <ChevronRightIcon />}
        </IconButton>
      ) : (
        <Box sx={{ width: '4%' }} />
      )}
      <Box sx={{ width: '20%' }}>
        <Typography fontWeight={!node.parent_category_id ? 'bold' : 'normal'} noWrap>
          {`${node?.account_code} - ${node?.english_name}`}
        </Typography>
      </Box>
      <Box sx={{ width: '10%' }}>
        <Typography variant="body2" color="text.secondary">
          {node?.account_category_information?.account_category || 'Parent'}
        </Typography>
      </Box>
      <Box sx={{ width: '35%' }}>
        <Typography variant="body2" color="text.secondary" noWrap>
          {node.description}
        </Typography>
      </Box>
      <Box sx={{ width: '8%' }}>
        <Typography variant="body2" color="text.secondary">
          {node.tag}
        </Typography>
      </Box>
      <Box sx={{ width: '5%' }}>
        <Typography variant="body2">0.00</Typography>
      </Box>
      <Box sx={{ width: '5%' }}>
        <Typography variant="body2">0.00</Typography>
      </Box>
      <Box sx={{ width: '5%' }}>
        <Typography variant="body2">0.00</Typography>
      </Box>
      <Box sx={{ width: '4%', textAlign: 'center' }}>
        <AccountsTableAction row={node} />
      </Box>
    </Box>
  );

  const renderRows = (nodes, level = 0, parentId = 'root') => (
    <Droppable droppableId={`droppable-${parentId}`} type={`LEVEL-${level}`}>
      {(provided) => (
        <div ref={provided.innerRef} {...provided.droppableProps}>
          {nodes.map((node, index) => (
            <Draggable key={node.id} draggableId={`${node.id}`} index={index}>
              {(provided, snapshot) => (
                <div
                  ref={provided.innerRef}
                  {...provided.draggableProps}
                  {...provided.dragHandleProps}
                  style={{
                    ...provided.draggableProps.style,
                    background: snapshot.isDragging ? '#f0f8ff' : '#fff',
                    margin: '4px 0',
                    padding: '8px',
                    border: '1px solid #ddd',
                    borderRadius: 4,
                  }}
                >
                  {rowContent(node, level)}
                  {expandedRows[node.id] && node.children_recursive?.length > 0 && (
                    <Box mt={1}>{renderRows(node.children_recursive, level + 1, node.id)}</Box>
                  )}
                </div>
              )}
            </Draggable>
          ))}
          {provided.placeholder}
        </div>
      )}
    </Droppable>
  );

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
        <Paper sx={{ ...accountTableStyle, overflowX: { xs: 'auto' } }}>
          <Box
            display="flex"
            sx={{
              minWidth: { xs: '1200px', md: '100%' },
              width: { xs: '1200px', md: '100%' },
              background: 'rgb(244, 246, 248)',
              padding: '8px',
              borderRadius: '5px 5px 0 0',
              fontWeight: 'bold',
              borderBottom: '1px solid #ddd',
            }}
          >
            <Box sx={{ width: '4%' }} />
            <Box sx={{ width: '4%' }} />
            <Box sx={{ width: '20%' }}>Account Name</Box>
            <Box sx={{ width: '10%' }}>Type</Box>
            <Box sx={{ width: '35%' }}>Description</Box>
            <Box sx={{ width: '8%' }}>Tags</Box>
            <Box sx={{ width: '5%' }}>Debit</Box>
            <Box sx={{ width: '5%' }}>Credit</Box>
            <Box sx={{ width: '5%' }}>Balance</Box>
            <Box sx={{ width: '4%', textAlign: 'center' }}>Actions</Box>
          </Box>
          <DragDropContext onDragEnd={handleDragEnd}>{renderRows(treeData)}</DragDropContext>
        </Paper>
      </Grid>
    </>
  );
};

export default ChartOfAccountsTable;

// import React, { useEffect, useState } from 'react';
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableRow,
//   IconButton,
//   Paper,
//   TableContainer,
//   Grid,
// } from '@mui/material';
// import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
// import ChevronRightIcon from '@mui/icons-material/ChevronRight';
// import AccountsTableAction from './AccountsTableAction';
// import { accountTableStyle } from 'src/features/accounts/styles';
// import ChartOfAccountSearch from './ChartOfAccountSearch';
// import { ExpandBtn } from 'src/services/shared/sharedStyle';
// import UnfoldLessIcon from '@mui/icons-material/UnfoldLess';
// import UnfoldMoreIcon from '@mui/icons-material/UnfoldMore';
// import { useSelector } from 'react-redux';

// const ChartOfAccountsTable = ({ tableData, isShow, refresh, setSearchResults }) => {
//   const { accountsTreeList } = useSelector((state) => state.AccountsSlice);

//   const [expandedRows, setExpandedRows] = useState({});
//   const [expandAll, setExpandAll] = useState(false);

//   const collectIds = (data) => {
//     const uniqueIds = new Set();

//     const recursiveCollect = (data) => {
//       for (const item of data) {
//         uniqueIds.add(item.id);

//         if (item.children_recursive && item.children_recursive.length > 0) {
//           recursiveCollect(item.children_recursive);
//         }
//       }
//     };
//     recursiveCollect(data);
//     const uniqueIdsArray = Array.from(uniqueIds);
//     return uniqueIdsArray;
//   };

//   const toggleRow = (rowId) => {
//     setExpandedRows((prevRows) => ({
//       ...prevRows,
//       [rowId]: !prevRows[rowId],
//     }));
//   };

//   useEffect(() => {
//     if (expandAll) {
//       const uniqueIdsArray = collectIds(accountsTreeList);
//       const updatedRows = { ...expandedRows };
//       uniqueIdsArray.forEach((e) => {
//         updatedRows[e] = true;
//       });
//       setExpandedRows(updatedRows);
//     } else {
//       setExpandedRows({});
//     }
//   }, [expandAll]);

//   const renderTree = (node, level = 0) => {
//     var parentStyle = {
//       paddingLeft: !node?.parent_account_information?.id
//         ? `1rem`
//         : node?.children_recursive?.length !== 0
//           ? `${level * 2}rem !important`
//           : `${level * 2.5}rem !important`,
//       fontWeight: !node?.parent_account_information?.id ? 'bold' : '',
//     };
//     var fWeight = { fontWeight: !node?.parent_account_information?.id ? 'bold' : '' };
//     return (
//       <>
//         <TableRow hover key={node?.id}>
//           <TableCell sx={[parentStyle, { minWidth: '16rem' }]}>
//             {node?.children_recursive?.length !== 0 && (
//               <IconButton onClick={() => toggleRow(node?.id)}>
//                 {expandedRows[node?.id] ? <ExpandMoreIcon /> : <ChevronRightIcon />}
//               </IconButton>
//             )}
//             {`${node?.account_code} - ${node?.english_name}`}
//           </TableCell>
//           <TableCell sx={fWeight}>{node?.account_category_information?.account_category}</TableCell>
//           <TableCell sx={fWeight}>{node?.description}</TableCell>
//           <TableCell sx={fWeight}>{node?.tag_information?.map((i) => i?.name)?.toString()}</TableCell>
//           <TableCell>0.00</TableCell>
//           <TableCell>0.00</TableCell>
//           <TableCell>0.00</TableCell>
//           <TableCell align="center">
//             <AccountsTableAction row={node} />
//           </TableCell>
//         </TableRow>
//         {expandedRows[node?.id] &&
//           node?.children_recursive &&
//           node?.children_recursive.map((child) => renderTree(child, level + 1))}
//       </>
//     );
//   };

//   return (
//     <>
//       {isShow && (
//         <>
//           <Grid item xs={10} md={11}>
//             <ChartOfAccountSearch
//               data={accountsTreeList}
//               setSearchResults={setSearchResults}
//               setExpandedRows={setExpandedRows}
//               refresh={refresh}
//             />
//           </Grid>
//           <Grid item xs={2} md={1}>
//             <ExpandBtn onClick={() => setExpandAll(!expandAll)} size="small">
//               {expandAll ? <UnfoldLessIcon /> : <UnfoldMoreIcon />}
//             </ExpandBtn>
//           </Grid>
//         </>
//       )}
//       <Grid item xs={12}>
//         <Paper sx={accountTableStyle}>
//           <TableContainer size="small">
//             <Table stickyHeader aria-label="sticky table">
//               <TableHead>
//                 <TableRow>
//                   <TableCell>Account Name</TableCell>
//                   <TableCell>Type</TableCell>
//                   <TableCell>Description</TableCell>
//                   <TableCell>Tags</TableCell>
//                   <TableCell>Debit</TableCell>
//                   <TableCell>Credit</TableCell>
//                   <TableCell>Balance</TableCell>
//                   <TableCell align="center">Actions</TableCell>
//                 </TableRow>
//               </TableHead>
//               <TableBody>{tableData?.map((node) => renderTree(node))}</TableBody>
//             </Table>
//           </TableContainer>
//         </Paper>
//       </Grid>
//     </>
//   );
// };

// export default ChartOfAccountsTable;
