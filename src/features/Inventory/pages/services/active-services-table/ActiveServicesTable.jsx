import React, { useCallback, useState, useMemo, useEffect } from 'react';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import { useDispatch } from 'react-redux';
import DataTable from 'react-data-table-component';
import { Box, IconButton, Typography, Checkbox, Button } from '@mui/material';
import i18next from 'i18next';
import { useSelector } from 'react-redux';
import { t } from 'i18next';
import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import MuiDialog from 'src/components/form/MuiDialog';
import SettingsIcon from '@mui/icons-material/Settings';
import { DeleteMultipleService, assignMultipleInventoryService } from '../config/ServicesApi';
import ActiveTableAction from './ActiveTableAction';
import { Link, useNavigate } from 'react-router-dom';
import MuiModal from 'src/components/ui/MuiModal';

const ActiveServicesTable = ({ tableData, filters, totalRows, loading, handlePerRowsChange, handlePageChange }) => {
  const navigate = useNavigate();
  const [clmn, setClmn] = useState(0);
  const [open, setOpen] = useState(false);
  const [selectedRows, setSelectedRows] = useState([]);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isConfirm, setIsConfirm] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);

  useEffect(() => {
    if (isConfirm) {
      dispatch(
        assignMultipleInventoryService({
          services: selectedRows.map(( {
            id,
            classification_id,
            price,
            discount,
            discount_amount,
            net_amount,
            tax_id,
          }) => {
            return {
              id,
              classification_id,
              price,
              discount,
              discount_amount,
              net_amount,
              tax_id,
            }
          }) ,
          business_unit_id: [selectedOption.id],
        })
      );
    }
  }, [isConfirm]);

  const dispatch = useDispatch();
  const { logedinBusinessunitList } = useSelector((s) => s.HeaderSlice);

  const handleRowSelected = useCallback((state) => {
    setSelectedRows(state.selectedRows);
  }, []);

  if (!localStorage.getItem('ServicesActiveTableColumns')) {
    localStorage.setItem(
      'ServicesActiveTableColumns',
      JSON.stringify({
        price: false,
        nphiesCode: false,
        serviceCode: false,
        classification: false,
        serviceType: false,
        serviceDescription: false,
        subClassificationInformation: false,
        discount: false,
        discountAmount: false,
      })
    );
  }

  const isShowColumn = (val) => {
    const obj = JSON.parse(localStorage.getItem('ServicesActiveTableColumns'));
    return obj[val];
  };

  const hideShowTableColumns = (val) => {
    const obj = JSON.parse(localStorage.getItem('ServicesActiveTableColumns'));
    obj[val] = !obj[val];
    localStorage.setItem('ServicesActiveTableColumns', JSON.stringify(obj));
    setClmn(clmn + 1);
  };

  const tableColums = [
    {
      name: 'Service Code',
      sortable: false,
      omit: isShowColumn('serviceCode'),
      selector: (row) => (
        <Link className="styledLink" to={`/services/update/${row?.id}`}>
          {'SRV - ' + row?.code}
        </Link>
      ),
    },
    {
      name: 'Nphies Code',
      omit: isShowColumn('nphiesCode'),
      sortable: false,
      selector: (row) => row?.nphies_code || '',
    },
    {
      name: 'Service Description',
      sortable: false,
      omit: isShowColumn('serviceDescription'),
      width: '12.5rem',
      selector: (row) => row[i18next.dir() === 'ltr' ? 'english_description' : 'arabic_description'] || '-',
    },
    {
      name: 'Service Type',
      sortable: false,
      omit: isShowColumn('serviceType'),
      selector: (row) => row?.service_type || '',
    },
    {
      name: 'Classification',
      sortable: false,
      omit: isShowColumn('classification'),
      selector: (row) => row?.classification_information?.name || '',
    },
    {
      name: 'Sub Classification Information',
      sortable: false,
      omit: isShowColumn('subClassificationInformation'),
      selector: (row) => row?.sub_classification_information?.name || '',
    },
    {
      name: 'Price',
      sortable: false,
      omit: isShowColumn('price'),
      selector: (row) => row?.price || '',
    },
    {
      name: 'discount',
      sortable: false,
      omit: isShowColumn('discount'),
      selector: (row) => row?.discount || '0',
    },
    {
      name: 'Discount Amount',
      sortable: false,
      omit: isShowColumn('discountAmount'),
      selector: (row) => row?.discount_amount || '0',
    },
    {
      name: (
        <>
          <IconButton
            onClick={() => {
              setOpen(!open);
            }}
          >
            <SettingsIcon />
          </IconButton>
        </>
      ),
      cell: (row, index) => <ActiveTableAction index={index} selectedItem={row} />,
      allowOverflow: true,
      button: true,
    },
  ];

  const handleDeleteAll = () => {
    dispatch(
      DeleteMultipleService({
        service_ids: selectedRows && selectedRows.length > 0 && selectedRows.map(({ id }) => id),
        type: 'delete',
      })
    );
  };

  const contextActions = useMemo(
    () => (
      <Box sx={{ width: '20rem', display: 'flex', justifyContent: 'space-between' }}>
        <Autocomplete
          size="small"
          value={selectedOption}
          sx={{ width: '13rem' }}
          onChange={(event, newValue) => {
            setSelectedOption(newValue);
            setOpenDelete(true);
          }}
          options={logedinBusinessunitList}
          getOptionLabel={(option) => option.name}
          renderInput={(params) => (
            <TextField {...params} label="Select Business Unit" InputLabelProps={{ shrink: true }} />
          )}
        />
        <Button sx={{ widht: '15rem' }} variant="outlined" onClick={handleDeleteAll}>
          Delete All
        </Button>
      </Box>
    ),
    [selectedRows, selectedOption]
  );
  return (
    <>
      {clmn !== -1 && (
        <DataTable
          title={filters}
          columns={tableColums}
          data={tableData}
          pagination
          paginationServer
          paginationTotalRows={totalRows}
          paginationComponent={CustomTablePagination}
          progressPending={loading}
          progressComponent={<LinearIndeterminate />}
          onChangeRowsPerPage={handlePerRowsChange}
          onChangePage={handlePageChange}
          direction="auto"
          responsive
          subHeaderAlign="right"
          subHeaderWrap
          fixedHeader
          highlightOnHover
          pointerOnHover
          onSelectedRowsChange={handleRowSelected}
          selectableRows
          contextActions={contextActions}
          // selectableRowsNoSelectAll={true}
          // selectableRowSelected={selectedRows}
          customStyles={customStyles}
        />
      )}
      <MuiDialog
        open={open}
        title="Manage Table Columns"
        close={() => {
          setOpen(!open);
        }}
        size="xs"
      >
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>Service Code</Typography>
          <Checkbox
            size="small"
            disabled
            checked={!isShowColumn('serviceCode')}
            onChange={() => {
              hideShowTableColumns('serviceCode');
            }}
          />
        </Box>
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>Nphies Code</Typography>
          <Checkbox
            disabled
            checked={!isShowColumn('nphiesCode')}
            size="small"
            onChange={() => {
              hideShowTableColumns('nphiesCode');
            }}
          />
        </Box>
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>Service Description</Typography>
          <Checkbox
            checked={!isShowColumn('serviceDescription')}
            onChange={() => {
              hideShowTableColumns('serviceDescription');
            }}
            size="small"
          />
        </Box>
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>Service Type</Typography>
          <Checkbox
            checked={!isShowColumn('serviceType')}
            onChange={() => {
              hideShowTableColumns('serviceType');
            }}
            size="small"
          />
        </Box>
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>Classification</Typography>
          <Checkbox
            checked={!isShowColumn('classification')}
            onChange={() => {
              hideShowTableColumns('classification');
            }}
            size="small"
          />
        </Box>
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>Sub Classification Information</Typography>
          <Checkbox
            checked={!isShowColumn('subClassificationInformation')}
            onChange={() => {
              hideShowTableColumns('subClassificationInformation');
            }}
            size="small"
          />
        </Box>
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>Price</Typography>
          <Checkbox
            checked={!isShowColumn('price')}
            onChange={() => {
              hideShowTableColumns('price');
            }}
            size="small"
          />
        </Box>
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>discount</Typography>
          <Checkbox
            size="small"
            checked={!isShowColumn('discount')}
            onChange={() => {
              hideShowTableColumns('discount');
            }}
          />
        </Box>
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>Discount Amount</Typography>
          <Checkbox
            size="small"
            checked={!isShowColumn('discountAmount')}
            onChange={() => {
              hideShowTableColumns('discountAmount');
            }}
          />
        </Box>
      </MuiDialog>
      {openDelete && (
        <MuiModal
          text2={'Assign'}
          size="xs"
          open={openDelete}
          close={() => setOpenDelete(false)}
          isdelete={setIsConfirm}
        >
          <Typography align="center">{t('Are you sure to assign selected service to this business unit?')}</Typography>
        </MuiModal>
      )}
    </>
  );
};

export default ActiveServicesTable;
