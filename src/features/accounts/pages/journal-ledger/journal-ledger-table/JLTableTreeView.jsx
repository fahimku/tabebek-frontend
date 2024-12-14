import React, { useEffect, useState, useRef } from 'react';
import { Grid, IconButton } from '@mui/material';
import { useSelector, useDispatch } from 'react-redux';
import { GetAllAccountsTree } from 'src/features/accounts/config/AccountsApi';
import { t } from 'i18next';
import { dataTableStyle, StyledDataTable } from 'src/services/shared/sharedStyle';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import DataTable from 'react-data-table-component';

const flattenData = (items, level = 0) => {
  let result = [];
  items?.forEach((item) => {
    result?.push({ ...item, level });
    if (item?.children_recursive_recursive && expandedRows[item?.id]) {
      result = result?.concat(flattenData(item?.children_recursive, level + 1));
    }
  });
  console.log({ result });
  return result;
};

const JLTableTreeView = ({ triggerDownload, setTriggerDownload }) => {
  const dispatch = useDispatch();
  const fetchRef = useRef();
  const { accountsTreeList } = useSelector((state) => state.AccountsSlice);

  const [data, setData] = useState([]);
  const [expandedRows, setExpandedRows] = useState({});
  const [expandAll, setExpandAll] = useState(false);

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    dispatch(GetAllAccountsTree())
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          console.log({ data });
          setData(flattenData(data?.data));
        }
      });
  }, []);

  // Toggle row expansion
  const toggleRow = (id) => {
    setExpandedRows((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  // Recursive function to flatten data and handle indentation

  const columns = [
    {
      name: 'Account Name',
      cell: (row, index) => (
        <div style={{ paddingLeft: `${index * 20}px` }}>
          {row?.children_recursive && (
            // <IconButton onClick={() => toggleRow(row?.id)}>
            //   {expandedRows[row?.id] ? <ExpandMoreIcon /> : <ChevronRightIcon />}
            // </IconButton>
            <button
              onClick={() => toggleRow(row.id)}
              style={{
                marginRight: '8px',
                cursor: 'pointer',
                background: 'none',
                border: 'none',
              }}
            >
              {expandedRows[row?.id] ? '▼' : '▶'}
            </button>
          )}
          {`${row?.account_code || ''} - ${row?.english_name || ''}`}
        </div>
      ),
      sortable: true,
    },
    {
      name: 'Type',
      selector: (row) => row?.account_category_information?.account_category || '',
      sortable: true,
    },
    {
      name: 'Description',
      selector: (row) => row?.description || '',
    },
    {
      name: 'Debit',
      selector: (row) => row?.debit || 0.0,
    },
    {
      name: 'Credit',
      selector: (row) => row?.credit || 0.0,
    },
    {
      name: 'Balance',
      selector: (row) => row?.balance || 0.0,
    },
  ];

  return (
    <>
      <Grid item xs={12}>
        <DataTable columns={columns} data={data} dense highlightOnHover pointerOnHover customStyles={dataTableStyle} />
      </Grid>
    </>
  );
};

export default JLTableTreeView;
