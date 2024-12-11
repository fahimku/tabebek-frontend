import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Box, Button, Grid, IconButton, Typography } from '@mui/material';
import { HeadTitle, TitleWrapper, Wrapper, boxWrapper } from '../../../../services/shared/sharedStyle';
import { t } from 'i18next';
import MuiTextField from '../../../../components/form/MuiTextField';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { DeleteSingleVendorGroup, GetVendors } from './config/VendorsGroupsApi';
import AddIcon from '@mui/icons-material/Add';
import GoBack from 'src/components/ui/GoBack';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import DataTable from 'react-data-table-component';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import MuiModal from 'src/components/ui/MuiModal';
import FilterGroupIcons from 'src/components/ui/FilterGroupIcons';
import DataTablePagination from 'src/components/ui/DataTablePagination';
import i18n from 'src/i18n/i18n';
import SettingsIcon from '@mui/icons-material/Settings';
import TableAction from './components/TableAction';

const VendorsGroupMain = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cleanUp = useRef(true);

  const { vendorsList } = useSelector((state) => state.VendorSlice);

  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [isShowFilter, setIsShowFilter] = useState(true);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const [omittedColumns, setOmittedColumns] = useState([]);
  const [originalData, setOriginalData] = useState([]); // State for original data
  const [displayData, setDisplayData] = useState([]); // State for filtered/displayed data

  // Fetch data from backend
  const fetchList = () => {
    setLoading(true);
    dispatch(GetVendors())
      .unwrap()
      .then(({ data }) => {
        if (data.success) {
          setLoading(false);
          setOriginalData(data.data); // Store fetched data in originalData
          setDisplayData(data.data); // Initialize displayData with fetched data
        }
      });
  };

  // Initial fetch on component mount
  useEffect(() => {
    if (cleanUp.current) {
      cleanUp.current = false;
      fetchList();
    }
  }, []);

  // Handle search input and filter data locally
  const handleSearch = (newValue) => {
    setSearch(newValue);

    if (newValue.trim() === '') {
      // If search is cleared, reset to original data
      setDisplayData(originalData);
    } else {
      // Filter originalData based on search value
      const filteredData = originalData.filter(
        (item) =>
          (item[i18n.dir() === 'ltr' ? 'name' : 'other_name'] || '').toLowerCase().includes(newValue.toLowerCase())
        // (item?.other_name || '').toLowerCase().includes(newValue.toLowerCase()) ||
        // (item?.parent_group_information?.name || '').toLowerCase().includes(newValue.toLowerCase())
      );
      setDisplayData(filteredData);
    }
  };

  const handleNewVendor = () => {
    navigate('/vendors-groups/add');
  };

  const tableColumns = [
    {
      name: 'Name',
      sortable: false,
      selector: (row) => (i18n.dir() === 'ltr' ? row?.name || '-' : row?.other_name || '-'),
    },
    {
      name: 'Parent Group',
      sortable: false,
      selector: (row) => row?.parent_group_information?.name || '-',
    },
    {
      name: 'Is Group',
      sortable: false,
      selector: (row) => (row?.is_group ? 'Yes' : ' No'),
    },
    {
      name: (
        <IconButton
          onClick={() => {
            setOpen(!open);
          }}
        >
          <SettingsIcon />
        </IconButton>
      ),
      cell: (row) => <TableAction fetchList={fetchList} row={row} />,
      allowOverflow: true,
      button: true,
    },
  ];

  const visibleColumns = tableColumns.filter((column) => !omittedColumns?.includes(column?.name));
  const handleCheckboxChange = (columnName) => {
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };

  return (
    <>
      <TitleWrapper>
        <GoBack to="/buying" />
        <HeadTitle>{t('vendors_groups')}</HeadTitle>
        <Wrapper>
          <FilterGroupIcons
            isShow={isShowFilter}
            handleFilter={() => setIsShowFilter((o) => !o)}
            handleRefresh={() => {
              setSearch('');
              setDisplayData(originalData); // Reset display data on refresh
            }}
          />
          <Button
            onClick={handleNewVendor}
            size="small"
            variant="outlined"
            sx={{ textTransform: 'capitalize' }}
            startIcon={<AddIcon />}
          >
            {t('New')}
          </Button>
        </Wrapper>
      </TitleWrapper>
      <Box sx={boxWrapper}>
        <Grid marginTop container spacing={2}>
          {isShowFilter && (
            <Grid item xs={12} md={6}>
              <MuiTextField
                name="search"
                label={t('Search')}
                placeholder="Search here"
                inputValue={search}
                changehandler={(newValue) => handleSearch(newValue)}
              />
            </Grid>
          )}
          <Grid item xs={12}>
            <DataTable
              title=""
              columns={visibleColumns}
              data={displayData || []} // Use displayData for the table
              pagination
              direction="auto"
              responsive
              subHeaderAlign="right"
              fixedHeader
              highlightOnHover
              pointerOnHover
              paginationComponent={DataTablePagination}
              customStyles={customStyles}
            />
          </Grid>
        </Grid>

        <DataTableSettingModal
          open={open}
          close={() => setOpen(false)}
          tableColums={tableColumns}
          omittedColumns={omittedColumns}
          preDisabled={['Name']}
          handleCheckboxChange={handleCheckboxChange}
        />
      </Box>
    </>
  );
};

export default VendorsGroupMain;
