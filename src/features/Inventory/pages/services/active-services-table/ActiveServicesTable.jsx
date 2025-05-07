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
import { Link, useNavigate } from 'react-router-dom';
import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';

import MuiDialog from 'src/components/form/MuiDialog';
import SettingsIcon from '@mui/icons-material/Settings';
import { DeleteMultipleService, assignMultipleInventoryService } from '../config/ServicesApi';
import ActiveTableAction from './ActiveTableAction';
import MuiModal from 'src/components/ui/MuiModal';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { fNumber } from 'src/utils/formatNumber';
import { handleServicesTable } from '../config/ServiceSlice';

const ActiveServicesTable = ({ tableData, filters, totalRows, loading, handlePerRowsChange, handlePageChange }) => {
  const navigate = useNavigate();
  const [clmn, setClmn] = useState(0);
  const [open, setOpen] = useState(false);
  const [selectedRows, setSelectedRows] = useState([]);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isConfirmBU, setIsConfirmBU] = useState(false);
  const [openBU, setOpenBU] = useState(false);
  const [isConfirmMD, setIsConfirmMD] = useState(false);
  const [openMD, setOpenMD] = useState(false);
  const [toggleCleared, setToggleCleared] = useState(false);

  const { logedinBusinessunitList } = useSelector((s) => s.HeaderSlice);
  const dispatch = useDispatch();

  useEffect(() => {
    if (isConfirmMD) {
      var sIds = selectedRows && selectedRows.length > 0 && selectedRows.map(({ id }) => id);
      dispatch(
        DeleteMultipleService({
          service_ids: sIds,
          type: 'delete',
        })
      )
        .unwrap()
        .then(({ data: { success } }) => {
          if (success) {
            setOpenMD(false);
            setToggleCleared(!toggleCleared);
            setSelectedRows([]);
            sIds?.map((i) => {
              dispatch(
                handleServicesTable({
                  sId: i,
                  flag: 'Active',
                })
              );
            });
          }
          setIsConfirmMD(false);
        });
    }
  }, [isConfirmMD]);

  useEffect(() => {
    if (isConfirmBU) {
      dispatch(
        assignMultipleInventoryService({
          services: selectedRows.map(
            ({ id, classification_id, price, discount, discount_amount, net_amount, tax_id, discount_type = '%' }) => {
              return {
                id,
                classification_id,
                price,
                discount,
                discount_amount,
                net_amount,
                tax_id,
                discount_type,
              };
            }
          ),
          business_unit_id: [selectedOption.id],
        })
      )
        .unwrap()
        .then(({ data: { success } }) => {
          if (success) {
            setOpenBU(false);
            setToggleCleared(!toggleCleared);
            setSelectedOption('');
          }
          setIsConfirmBU(false);
        });
    }
  }, [isConfirmBU]);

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
        netAmount: false,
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
      name: '#',
      sortable: false,
      omit: false,
      width: '4rem',
      selector: (_, index) => <b>{`${index + 1}.`}</b>,
    },
    {
      name: t('service_code'),
      sortable: false,
      wrap: true,
      omit: isShowColumn('serviceCode'),
      selector: (row) => (
        <Link className="styledLink" to={`/services/update/${row?.id}`}>
          {'SER - ' + row?.code}
        </Link>
      ),
    },
    // {
    //   name: 'Nphies Code',
    //   sortable: false,
    //   omit: isShowColumn('nphiesCode'),
    //   selector: (row) => row?.nphies_code || '',
    // },
    {
      name: t('service_desc'),
      sortable: false,
      wrap: true,
      omit: isShowColumn('serviceDescription'),
      selector: (row) => row?.english_description || '',
    },
    {
      name: t('service_type'),
      sortable: false,
      omit: isShowColumn('serviceType'),
      selector: (row) => row?.service_type || '',
    },
    {
      name: t('classification'),
      sortable: false,
      wrap: true,
      omit: isShowColumn('classification'),
      selector: (row) => row?.classification_information?.name || '',
    },
    {
      name: t('sub_classification'),
      sortable: false,
      wrap: true,
      omit: isShowColumn('subClassificationInformation'),
      selector: (row) => row?.sub_classification_information?.name || '',
    },
    {
      name: t('price'),
      sortable: false,
      omit: isShowColumn('price'),
      selector: (row) => row?.price || '',
    },
    {
      name: t('Disc.(%)'),
      sortable: false,
      omit: isShowColumn('discount'),
      selector: (row) => row?.discount || '0',
    },
    {
      name: t('Disc.(amt)'),
      sortable: false,
      omit: isShowColumn('discountAmount'),
      selector: (row) => row?.discount_amount || '0',
    },
    {
      name: t('Net Amt.'),
      sortable: false,
      omit: isShowColumn('netAmount'),
      selector: (row) => row?.net_amount || '0',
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
    setOpenMD(true);
  };

  const contextActions = useMemo(
    () => (
      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Autocomplete
          size="small"
          value={selectedOption}
          sx={{ width: '13rem' }}
          onChange={(event, newValue) => {
            setSelectedOption(newValue);
            if (newValue) {
              setOpenBU(true);
            }
          }}
          options={logedinBusinessunitList}
          getOptionLabel={(option) => option?.name || ''}
          renderInput={(params) => (
            <TextField {...params} label={t('assign_to_business_unit')} InputLabelProps={{ shrink: true }} />
          )}
        />
        <Button variant="outlined" onClick={handleDeleteAll}>
          {t('delete_all')}
        </Button>
      </Box>
    ),
    [selectedRows, selectedOption]
  );
  return (
    <>
      {filters}
      {clmn !== -1 && (
        <DataTable
          title={' '}
          columns={tableColums}
          data={tableData}
          pagination
          paginationServer
          paginationTotalRows={totalRows}
          paginationComponent={DataTablePagination}
          progressPending={loading}
          progressComponent={<LinearIndeterminate />}
          onChangeRowsPerPage={handlePerRowsChange}
          onChangePage={handlePageChange}
          direction="auto"
          fixedHeaderScrollHeight="75vh"
          responsive
          subHeaderAlign="right"
          subHeaderWrap
          fixedHeader
          highlightOnHover
          pointerOnHover
          onSelectedRowsChange={handleRowSelected}
          selectableRows
          contextActions={contextActions}
          clearSelectedRows={toggleCleared}
          // selectableRowsNoSelectAll={true}
          // selectableRowSelected={selectedRows}
          customStyles={customStyles}
        />
      )}
      <MuiDialog
        open={open}
        title={t('manage_table_cols')}
        close={() => {
          setOpen(!open);
        }}
        size="xs"
      >
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>{t('service_code')}</Typography>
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
          <Typography>{t('nphies_code')}</Typography>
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
          <Typography>{t('service_desc')}</Typography>
          <Checkbox
            checked={!isShowColumn('serviceDescription')}
            onChange={() => {
              hideShowTableColumns('serviceDescription');
            }}
            size="small"
          />
        </Box>
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>{t('service_type')}</Typography>
          <Checkbox
            checked={!isShowColumn('serviceType')}
            onChange={() => {
              hideShowTableColumns('serviceType');
            }}
            size="small"
          />
        </Box>
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>{t('classification')}</Typography>
          <Checkbox
            checked={!isShowColumn('classification')}
            onChange={() => {
              hideShowTableColumns('classification');
            }}
            size="small"
          />
        </Box>
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>{t('sub_classification')}</Typography>
          <Checkbox
            checked={!isShowColumn('subClassificationInformation')}
            onChange={() => {
              hideShowTableColumns('subClassificationInformation');
            }}
            size="small"
          />
        </Box>
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>{t('price')}</Typography>
          <Checkbox
            checked={!isShowColumn('price')}
            onChange={() => {
              hideShowTableColumns('price');
            }}
            size="small"
          />
        </Box>
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>{t('discount')}</Typography>
          <Checkbox
            size="small"
            checked={!isShowColumn('discount')}
            onChange={() => {
              hideShowTableColumns('discount');
            }}
          />
        </Box>
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>{t('discount_amount')}</Typography>
          <Checkbox
            size="small"
            checked={!isShowColumn('discountAmount')}
            onChange={() => {
              hideShowTableColumns('discountAmount');
            }}
          />
        </Box>
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>{t('Net Amount')}</Typography>
          <Checkbox
            size="small"
            checked={!isShowColumn('netAmount')}
            onChange={() => {
              hideShowTableColumns('netAmount');
            }}
          />
        </Box>
      </MuiDialog>
      {openBU && (
        <MuiModal text2={'Assign'} size="xs" open={openBU} close={() => setOpenBU(false)} isdelete={setIsConfirmBU}>
          <Typography align="center">{t('Are you sure to assign selected services to this business unit?')}</Typography>
        </MuiModal>
      )}
      {openMD && (
        <MuiModal size="xs" open={openMD} close={() => setOpenMD(false)} isdelete={setIsConfirmMD}>
          <Typography align="center">{t('Are you sure you want to delete selected services ?')}</Typography>
        </MuiModal>
      )}
    </>
  );
};

export default ActiveServicesTable;
