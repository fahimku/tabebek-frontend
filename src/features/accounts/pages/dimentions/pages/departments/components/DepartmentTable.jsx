import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Chip,
  Switch,
  Grid,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';

import ProjectTableAction from './DepartmentTableAction';
import { GetAllDepartmentTree, GetAllProjectTree } from '../../../config/DimentionsApi';
import { accountTableStyle } from 'src/features/accounts/styles';
import SearchComponent from '../../SearchComponent';

const DepartmentTable = ({ setActionId, setShow, setMode }) => {
  const dispatch = useDispatch();

  const [expandedRows, setExpandedRows] = useState({});
  const { DepartmentTreeList, ProjectList } = useSelector((state) => state.DimentionsSlice);
  const [expandAll, setExpandAll] = useState(false);
  const [searchResults, setSearchResults] = useState([]);

  useEffect(() => {
    dispatch(GetAllDepartmentTree());
  }, []);

  const toggleRow = (rowId) => {
    setExpandedRows((prevRows) => ({
      ...prevRows,
      [rowId]: !prevRows[rowId],
    }));
  };

  const renderTree = (node, level = 0) => {
    return (
      <>
        <TableRow hover key={node?.id}>
          <TableCell
            sx={{
              paddingLeft: !node?.parent_category_id
                ? ``
                : node?.children_recursive?.length !== 0
                ? `${level * 2}rem !important`
                : `${level * 2.5}rem !important`,
              ...((level === 0 || node?.children_recursive?.length > 0) && { fontWeight: 'bold' }),
              pl: `${level === 0 ? 10 : 35 * level}px !important`,
            }}
          >
            {node?.children_recursive?.length !== 0 && (
              <IconButton
                onClick={() => toggleRow(node?.id)}
                sx={{
                  padding: '0 !important',
                }}
              >
                {expandedRows[node?.id] ? <ExpandMoreIcon /> : <ChevronRightIcon />}
              </IconButton>
            )}
            {node.code}
            {' - '}
            {node.name} {' / '} {node.other_name}
          </TableCell>
          <TableCell
            sx={{
              ...(level === 0 && { fontWeight: 'bold' }),
            }}
          >
            {level === 0 ? 'Parent' : node?.parent_department_information && node?.parent_department_information?.name}
          </TableCell>
          <TableCell align="center" width={'12.5rem'}>
            <Chip
              fontSize="10px"
              icon={
                node?.is_disable ? (
                  <CloseIcon size="sm" fontSize="0.625rem" />
                ) : (
                  <CheckIcon size="sm" fontSize="0.625rem" />
                )
              }
              label={node?.is_disable ? 'Disabled' : 'Enabled'}
            />
          </TableCell>
          <TableCell align="center">
            <>
              <ProjectTableAction setMode={setMode} setActionId={setActionId} setShow={setShow} row={node} />

              {/* <AddBoxOutlinedIcon />
            <EditOutlinedIcon onClick={()=>setActionId(node)} />
            <VisibilityOutlinedIcon />
            <DeleteOutlineOutlinedIcon/> */}
            </>
          </TableCell>
        </TableRow>
        {expandedRows[node?.id] &&
          node?.children_recursive &&
          node?.children_recursive.map((child) => renderTree(child, level + 1))}
      </>
    );
  };

  const handleSearch = (results) => {
    setSearchResults(results);

    if (results.length > 0) {
      const updatedRows = { ...expandedRows };

      results.forEach((result) => {
        const grandparentId = result?.id;
        if (grandparentId) {
          updatedRows[grandparentId] = true;
        }
      });

      setExpandedRows(updatedRows);
    }
  };

  const renderData = searchResults.length > 0 ? searchResults : DepartmentTreeList;

  return (
    <>
      <SearchComponent
        setExpandedRows={setExpandedRows}
        data={DepartmentTreeList}
        onSearch={handleSearch}
        sx={{ width: '100%', my: '.5rem' }}
        placeholder={'Search Departments...'}
      />

      <Grid item xs={12}>
        <Paper sx={accountTableStyle}>
          <TableContainer   size="small">
            <Table stickyHeader aria-label="sticky table">
              <TableHead>
                <TableRow>
                  <TableCell> Department Name </TableCell>
                  <TableCell> Parent Department</TableCell>
                  <TableCell align="center">Status</TableCell>
                  <TableCell align="center">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {renderData && renderData.length > 0 && renderData?.map((node) => renderTree(node))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      </Grid>
    </>
  );
};

export default DepartmentTable;
