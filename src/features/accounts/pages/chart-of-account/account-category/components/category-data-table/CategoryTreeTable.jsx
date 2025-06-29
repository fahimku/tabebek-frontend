import React, { useEffect, useState } from 'react';
import { Box, Paper, IconButton, Typography, Grid, Button } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import UnfoldLessIcon from '@mui/icons-material/UnfoldLess';
import UnfoldMoreIcon from '@mui/icons-material/UnfoldMore';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import { useDispatch, useSelector } from 'react-redux';
import { AccountTypeDnd } from 'src/features/accounts/config/AccountsApi';
import CategoryTableSearch from './CategoryTableSearch';
import CategoryTableAction from './CategoryTableAction';
import { ExpandBtn } from 'src/services/shared/sharedStyle';
import { accountTableStyle } from 'src/features/accounts/styles';
import DragIndicatorIcon from '@mui/icons-material/DragIndicator';

const CategoryTreeTable = ({ tableData, isShow, refresh, setSearchResults }) => {
  const dispatch = useDispatch();
  const { categoryTreeList } = useSelector((state) => state.AccountsSlice);
  const [expandedRows, setExpandedRows] = useState({});
  const [expandAll, setExpandAll] = useState(false);
  const [treeData, setTreeData] = useState([]);

  const updateCategoryPosition = (positions) => {
    dispatch(AccountTypeDnd({ positions }));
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
      const allIds = collectIds(categoryTreeList);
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
      updateCategoryPosition(reordered.map((node, idx) => ({ id: node.id, positions: idx + 1 })));
    } else {
      const updateNested = (nodes) =>
        nodes.map((node) => {
          if (node.id === parent) {
            const newChildren = reorder(node.children_recursive, source.index, destination.index);
            updateCategoryPosition(newChildren.map((c, i) => ({ id: c.id, positions: i + 1 })));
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

  const renderRows = (nodes, level = 0, parentId = 'root') => {
    return (
      <Droppable droppableId={`droppable-${parentId}`} type={`LEVEL-${level}`}>
        {(provided) => (
          <div ref={provided.innerRef} {...provided.droppableProps}>
            {nodes.map((node, index) => {
              const isExpanded = expandedRows[node.id];
              const hasChildren = node.children_recursive?.length > 0;

              return (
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
                      <Box
                        display="flex"
                        flexDirection={{ xs: 'column', sm: 'row' }}
                        alignItems={{ sm: 'center' }}
                        // gap={1}
                        sx={{
                          paddingLeft: `${level * 20}px`,
                          flexWrap: 'wrap',
                        }}
                      >
                        <IconButton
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
                        </IconButton>
                        {hasChildren ? (
                          <IconButton onClick={() => toggleRow(node.id)} size="small">
                            {isExpanded ? <ExpandMoreIcon /> : <ChevronRightIcon />}
                          </IconButton>
                        ) : (
                          <Box sx={{ width: 36, minWidth: 36 }} />
                        )}

                        {/* Column 1: Account Type */}
                        <Box flex={1} minWidth={200}>
                          <Typography fontWeight={!node.parent_category_id ? 'bold' : 'normal'}>
                            {node.account_category} / {node.arabic_account_category}
                          </Typography>
                        </Box>

                        {/* Column 2: Parent Account Type */}
                        <Box minWidth={{ xs: '100%', sm: 150 }}>
                          <Typography variant="body2" color="text.secondary">
                            {node?.parent_category_information?.account_category || 'Parent'}
                          </Typography>
                        </Box>

                        {/* Column 3: Tag */}
                        <Box minWidth={{ xs: '100%', sm: 100 }}>
                          <Typography variant="body2" color="text.secondary">
                            {node.tag}
                          </Typography>
                        </Box>

                        {/* Column 4: Actions */}
                        <Box
                          minWidth={{ xs: '100%', sm: 80 }}
                          display="flex"
                          justifyContent={{ xs: 'flex-start', sm: 'center' }}
                        >
                          <CategoryTableAction row={node} />
                        </Box>
                      </Box>

                      {isExpanded && hasChildren && (
                        <Box mt={1}>{renderRows(node.children_recursive, level + 1, node.id)}</Box>
                      )}
                    </div>
                  )}
                </Draggable>
              );
            })}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    );
  };

  return (
    <>
      {isShow && (
        <>
          <Grid item xs={10}>
            <CategoryTableSearch
              data={categoryTreeList}
              setSearchResults={setSearchResults}
              setExpandedRows={setExpandedRows}
              refresh={refresh}
            />
          </Grid>
          <Grid item xs={2}>
            <ExpandBtn onClick={() => setExpandAll(!expandAll)} size="small" fullWidth>
              {expandAll ? <UnfoldLessIcon /> : <UnfoldMoreIcon />}
            </ExpandBtn>
          </Grid>
        </>
      )}

      <Grid item xs={12}>
        <Paper sx={{ ...accountTableStyle }}>
          <Box
            display={{
              background: 'rgb(244, 246, 248)',
              padding: '8px',
              borderRadius: '5px',
              xs: 'none',
              sm: 'flex',
            }}
            px={1}
            py={0.5}
            fontWeight="bold"
            borderBottom="1px solid #ddd"
          >
            <Box flex={1}>Account Type</Box>
            <Box width={150}>Parent</Box>
            <Box width={100}>Tag</Box>
            <Box width={80} textAlign="center">
              Actions
            </Box>
          </Box>
          <DragDropContext onDragEnd={handleDragEnd}>{renderRows(treeData)}</DragDropContext>
        </Paper>
      </Grid>
    </>
  );
};

export default CategoryTreeTable;

// import React, { useEffect, useState } from 'react';
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   IconButton,
//   Grid,
// } from '@mui/material';
// import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
// import ChevronRightIcon from '@mui/icons-material/ChevronRight';
// import UnfoldLessIcon from '@mui/icons-material/UnfoldLess';
// import UnfoldMoreIcon from '@mui/icons-material/UnfoldMore';
// import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';

// import { useSelector } from 'react-redux';
// import CategoryTableAction from './CategoryTableAction';
// import CategoryTableSearch from './CategoryTableSearch';
// import { ExpandBtn } from 'src/services/shared/sharedStyle';
// import { accountTableStyle } from 'src/features/accounts/styles';
// import { useDispatch } from 'react-redux';
// import { AccountTypeDnd } from 'src/features/accounts/config/AccountsApi';

// const CategoryTreeTable = ({ tableData, isShow, refresh, setSearchResults }) => {
//   const dispatch = useDispatch();
//   const { categoryTreeList } = useSelector((state) => state.AccountsSlice);
//   const [expandedRows, setExpandedRows] = useState({});
//   const [expandAll, setExpandAll] = useState(false);
//   const [treeData, setTreeData] = useState([]);

//   // 📌 API endpoint
//   const updateCategoryPosition = (positions) => {
//     dispatch(AccountTypeDnd({ positions }));
//   }; //axios.post('/position-account-category', { positions });

//   useEffect(() => {
//     setTreeData(tableData || []);
//   }, [tableData]);

//   const collectIds = (data) => {
//     const ids = [];
//     const recurse = (arr) => {
//       for (const item of arr) {
//         ids.push(item.id);
//         if (item?.children_recursive?.length) recurse(item.children_recursive);
//       }
//     };
//     recurse(data);
//     return ids;
//   };

//   useEffect(() => {
//     if (expandAll) {
//       const allIds = collectIds(categoryTreeList);
//       const expanded = {};
//       allIds.forEach((id) => (expanded[id] = true));
//       setExpandedRows(expanded);
//     } else {
//       setExpandedRows({});
//     }
//   }, [expandAll]);

//   const toggleRow = (id) => {
//     setExpandedRows((prev) => ({ ...prev, [id]: !prev[id] }));
//   };

//   const reorder = (list, startIndex, endIndex) => {
//     const result = Array.from(list);
//     const [removed] = result.splice(startIndex, 1);
//     result.splice(endIndex, 0, removed);
//     return result;
//   };

//   const handleDragEnd = (result, parentId = null) => {
//     const { source, destination } = result;
//     if (!destination) return;

//     // Top-level drag
//     if (!parentId) {
//       const reordered = reorder(treeData, source.index, destination.index);
//       setTreeData(reordered);

//       updateCategoryPosition(reordered.map((node, idx) => ({ id: node.id, positions: idx + 1 })));
//     } else {
//       // Sub-level drag
//       const updatedTree = treeData.map((item) => {
//         if (item.id === parentId) {
//           const newChildren = reorder(item.children_recursive, source.index, destination.index);
//           updateCategoryPosition(newChildren.map((node, idx) => ({ id: node.id, positions: idx + 1 })));
//           return { ...item, children_recursive: newChildren };
//         }

//         if (item.children_recursive?.length) {
//           const updatedChildren = item.children_recursive.map((child) => {
//             if (child.id === parentId) {
//               const newGrandChildren = reorder(child.children_recursive, source.index, destination.index);
//               updateCategoryPosition(newGrandChildren.map((node, idx) => ({ id: node.id, positions: idx + 1 })));
//               return { ...child, children_recursive: newGrandChildren };
//             }
//             return child;
//           });
//           return { ...item, children_recursive: updatedChildren };
//         }

//         return item;
//       });
//       setTreeData(updatedTree);
//     }
//   };

//   const renderRows = (nodes, level = 0, parentId = 'root') => {
//     return (
//       <Droppable droppableId={`droppable-${parentId}`} type={`LEVEL-${level}`}>
//         {(provided) => (
//           <>
//             <TableBody ref={provided.innerRef} {...provided.droppableProps}>
//               {nodes.map((node, index) => {
//                 const isExpanded = expandedRows[node.id];
//                 const hasChildren = node.children_recursive?.length > 0;

//                 const parentStyle = {
//                   paddingLeft: !node?.parent_category_id
//                     ? `1rem`
//                     : hasChildren
//                       ? `${level * 2}rem !important`
//                       : `${level * 2.5}rem !important`,
//                   fontWeight: !node?.parent_category_id ? 'bold' : '',
//                 };

//                 const fWeight = { fontWeight: !node?.parent_category_id ? 'bold' : '' };

//                 return (
//                   <Draggable key={node.id} draggableId={`${node.id}`} index={index}>
//                     {(provided) => (
//                       <>
//                         <TableRow
//                           hover
//                           ref={provided.innerRef}
//                           {...provided.draggableProps}
//                           {...provided.dragHandleProps}
//                         >
//                           <TableCell sx={parentStyle}>
//                             {hasChildren && (
//                               <IconButton onClick={() => toggleRow(node.id)}>
//                                 {isExpanded ? <ExpandMoreIcon /> : <ChevronRightIcon />}
//                               </IconButton>
//                             )}
//                             {`${node.account_category} / ${node.arabic_account_category}`}
//                           </TableCell>
//                           <TableCell sx={fWeight}>
//                             {node?.parent_category_information?.account_category || 'Parent'}
//                           </TableCell>
//                           <TableCell sx={fWeight}>{node?.tag || ''}</TableCell>
//                           <TableCell align="center" sx={fWeight}>
//                             <CategoryTableAction row={node} />
//                           </TableCell>
//                         </TableRow>

//                         {/* Recursive Call with Children inside a new Droppable */}
//                         {isExpanded && hasChildren && renderRows(node.children_recursive, level + 1, node.id)}
//                       </>
//                     )}
//                   </Draggable>
//                 );
//               })}
//               {provided.placeholder}
//             </TableBody>
//           </>
//         )}
//       </Droppable>
//     );
//   };

//   return (
//     <>
//       {isShow && (
//         <>
//           <Grid item xs={10} md={11}>
//             <CategoryTableSearch
//               data={categoryTreeList}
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
//             <Table>
//               <TableHead>
//                 <TableRow>
//                   <TableCell>Account Type</TableCell>
//                   <TableCell>Parent Account Type</TableCell>
//                   <TableCell>Tag</TableCell>
//                   <TableCell align="center">Actions</TableCell>
//                 </TableRow>
//               </TableHead>
//               <DragDropContext
//                 onDragEnd={(result) => {
//                   const parentId = result.source.droppableId.split('-')[1]; // e.g. "root", "15", "99"
//                   handleDragEnd(result, parentId === 'root' ? null : parseInt(parentId));
//                 }}
//               >
//                 {renderRows(treeData)}
//               </DragDropContext>
//             </Table>
//           </TableContainer>
//         </Paper>
//       </Grid>
//     </>
//   );
// };

// export default CategoryTreeTable;
