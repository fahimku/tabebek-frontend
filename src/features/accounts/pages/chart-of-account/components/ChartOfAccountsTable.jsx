import React, { useEffect, useState, useRef } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  IconButton,
  Switch,
  Typography,
  Paper,
  TableContainer,
  Grid,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { useSelector, useDispatch } from 'react-redux';
import AccountsTableAction from './AccountsTableAction';
import { GetAllAccountsTree, UpdatePaymentStatus } from 'src/features/accounts/config/AccountsApi';
import MuiModal from 'src/components/ui/MuiModal';
import { t } from 'i18next';
import ChartOfAccountsFilter from './ChartOfAccountsFilter';
import { accountTableStyle } from 'src/features/accounts/styles';
import ChartOfAccountSearch from './ChartOfAccountSearch';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';

const ChartOfAccountsTable = ({ triggerDownload, setTriggerDownload }) => {
  const dispatch = useDispatch();
  const fetchRef = useRef();
  const { accountsTreeList } = useSelector((state) => state.AccountsSlice);

  const [payment, setPayment] = useState('null');
  const [expandedRows, setExpandedRows] = useState({});
  const [checked, setChecked] = useState(false);
  const [expandAll, setExpandAll] = useState(false);
  const [openUpdate, setOpenUpdate] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [data, setData] = useState([]);
  const [searchResults, setSearchResults] = useState([]);

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    dispatch(GetAllAccountsTree());
  }, []);

  useEffect(() => {
    if (isConfirm) {
      let obj = {
        status: checked ? 1 : 0,
        id: payment,
      };

      dispatch(UpdatePaymentStatus(obj))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(GetAllAccountsTree());
          }
        });
      setIsConfirm(false);
      setOpenUpdate(false);
    }
  }, [isConfirm]);

  const toggleRow = (rowId) => {
    setExpandedRows((prevRows) => ({
      ...prevRows,
      [rowId]: !prevRows[rowId],
    }));
  };

  // const expandCheckChanged = (value) => {
  //   setExpandAll(value);
  //   if (value) {
  //     const updatedRows = { ...expandedRows };

  //     accountsList.forEach((e) => {
  //       updatedRows[e.id] = true;
  //     });
  //     setExpandedRows(updatedRows);
  //   } else {
  //     setExpandedRows({});
  //   }
  // };

  // const idObject = {};
  // extractIds(data, idObject

  useEffect(() => {
    console.log(expandAll);
    if (expandAll) {
      const uniqueIdsArray = collectIds(accountsTreeList);
      const updatedRows = { ...expandedRows };
      uniqueIdsArray.forEach((e) => {
        updatedRows[e] = true;
      });
      console.log(updatedRows);
      setExpandedRows(updatedRows);
    } else {
      setExpandedRows({});
    }
  }, [expandAll]);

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

  const paymentCheckChanged = (value, node) => {
    setChecked(value);
    setOpenUpdate(true);
    setPayment(node?.id);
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
          <TableCell sx={parentStyle}>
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
          {/* <TableCell>
            <Switch
              checked={node?.accept_payments}
              onChange={(event) => paymentCheckChanged(event.target.checked, node)}
            />
          </TableCell>
          <TableCell align="center">
            <AccountsTableAction row={node} />
          </TableCell> */}
        </TableRow>
        {expandedRows[node?.id] &&
          node?.children_recursive &&
          node?.children_recursive.map((child) => renderTree(child, level + 1))}
      </>
    );
  };  
  const downloadExcel = async () => {
    console.log(accountsTreeList, "accountsTreeList");
  
    const getChildrenRecursive = (children, level = 0) => {
      let result = [];
      children.forEach((child) => {
        result.push({
          account: `${'  '.repeat(level)}${child?.account_code} - ${child?.english_name}`,
          type: child?.account_category_information?.account_category,
          description: child?.description,
          acceptPayments: child?.accept_payments ? 'Yes' : 'No',
          arabicName: child?.arabic_name,
        });
        if (child?.children_recursive?.length > 0) {
          result = result.concat(getChildrenRecursive(child?.children_recursive, level + 1));
        }
      });
      return result;
    };
  
    let flattenedArray = [];
    if (accountsTreeList?.length > 0) {
      accountsTreeList.forEach((row) => {
        // Add parent account row
        flattenedArray.push({
          account: `${row?.account_code} - ${row?.english_name}`,
          type: row?.account_category_information?.account_category,
          description: row?.description,
          acceptPayments: row?.accept_payments ? 'Yes' : 'No',
          arabicName: row?.arabic_name,
        });
  
        if (row?.children_recursive?.length > 0) {
          flattenedArray = flattenedArray.concat(getChildrenRecursive(row?.children_recursive, 1));
        }
      });
    }
  
    const mainTitles = [
      'Account Name',
      'Type',
      'Description',
      'Accept Payments',
      'Arabic Name',
    ];
  
    const excelData = [mainTitles];
    flattenedArray.forEach((item) => {
      excelData.push([
        item.account,
        item.type || '-',
        item.description || '-',
        item.acceptPayments || '-',
        item.arabicName || '-',
      ]);
    });
  
    await handleDownloadXLSX(excelData, 'ChartOfAccount');
  };

  useEffect(() => {
    if (triggerDownload) {
      downloadExcel();
      setTriggerDownload(false);
    }
  }, [triggerDownload, setTriggerDownload]);
  

  return (
    <>
      <ChartOfAccountSearch
        setExpandedRows={setExpandedRows}
        setExpandAll={setExpandAll}
        expandAll={expandAll}
        data={accountsTreeList}
        onSearch={handleSearch}
        sx={{ width: '100%', my: '.5rem' }}
        placeholder={'Search chart of account...'}
      />
      {/* <ChartOfAccountsFilter data={data} expandAll={expandAll} setData={setData} setExpandAll={setExpandAll} /> */}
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
                  {/* <TableCell>Accept Payments</TableCell> */}
                  {/* <TableCell align="center">Actions</TableCell> */}
                </TableRow>
              </TableHead>

              <TableBody>{accountsTreeList?.map((node) => renderTree(node))}</TableBody>
            </Table>
          </TableContainer>
        </Paper>
      </Grid>

      {openUpdate && (
        <MuiModal size="xs" text2="Update" open={openUpdate} close={() => setOpenUpdate(false)} isdelete={setIsConfirm}>
          <Typography align="center">{t(`Are you sure to update Accept Payments ? `)}</Typography>
        </MuiModal>
      )}
    </>
  );
};

export default ChartOfAccountsTable;
