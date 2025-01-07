import React, { useCallback, useState, useMemo, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
    LinearIndeterminate,
    customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import DataTable from 'react-data-table-component';
import { Link } from 'react-router-dom';
import { t } from 'i18next';
import { Box, Typography, IconButton, Checkbox, Button, TextField, Autocomplete } from '@mui/material';
import ExpiredTableAction from './ExpiredTableAction';

import SettingsIcon from '@mui/icons-material/Settings';
import MuiDialog from 'src/components/form/MuiDialog';
import {
    DeleteMultipleService,
    RestoreMultipleSoftDelete,
    assignMultipleInventoryService,
} from '../config/ServicesApi';
import MuiModal from 'src/components/ui/MuiModal';
import DataTablePagination from 'src/components/ui/DataTablePagination';

const ExpiredServiceTable = ({
    tableData,
    filters,
    fetchList,
    totalRows,
    loading,
    handlePerRowsChange,
    handlePageChange,
}) => {
    const [clmn, setClmn] = useState(0);
    const [open, setOpen] = useState(false);
    const [selectedRows, setSelectedRows] = useState([]);
    const [selectedOption, setSelectedOption] = useState(null);
    const [isConfirmBU, setIsConfirmBU] = useState(false);
    const [openBU, setOpenBU] = useState(false);
    const [isConfirmMR, setIsConfirmMR] = useState(false);
    const [openMR, setOpenMR] = useState(false);
    const [isConfirmMD, setIsConfirmMD] = useState(false);
    const [openMD, setOpenMD] = useState(false);
    const [toggleCleared, setToggleCleared] = useState(false);

    const dispatch = useDispatch();
    const { logedinBusinessunitList } = useSelector((s) => s.HeaderSlice);

    useEffect(() => {
        if (isConfirmMD) {
            dispatch(
                DeleteMultipleService({
                    service_ids: selectedRows && selectedRows.length > 0 && selectedRows.map(({ id }) => id),
                    type: 'forceDelete',
                })
            )
                .unwrap()
                .then(({ data: { success } }) => {
                    if (success) {
                        setToggleCleared(!toggleCleared);
                        setOpenMD(false);
                        setSelectedRows([]);
                        fetchList();
                    }
                    setIsConfirmMD(false);
                });
        }
    }, [isConfirmMD]);

    useEffect(() => {
        if (isConfirmMR) {
            dispatch(
                RestoreMultipleSoftDelete({
                    service_ids: selectedRows && selectedRows.length > 0 && selectedRows.map(({ id }) => id),
                    type: 'delete', // need to confirm with backend
                })
            )
                .unwrap()
                .then(({ data: { success } }) => {
                    if (success) {
                        setToggleCleared(!toggleCleared);
                        setOpenMR(false);
                        setSelectedRows([]);
                        fetchList();
                    }
                    setIsConfirmMR(false);
                });
        }
    }, [isConfirmMR]);

    useEffect(() => {
        if (isConfirmBU) {
            dispatch(
                assignMultipleInventoryService({
                    services: selectedRows.map(
                        ({ id, classification_id, price, discount, discount_amount, net_amount, tax_id }) => {
                            return {
                                id,
                                classification_id,
                                price,
                                discount,
                                discount_amount,
                                net_amount,
                                tax_id,
                            };
                        }
                    ),
                    business_unit_id: [selectedOption.id],
                })
            )
                .unwrap()
                .then(({ data: { success } }) => {
                    if (success) {
                        setToggleCleared(!toggleCleared);
                        setOpenBU(false);
                        setSelectedOption('');
                    }
                    setIsConfirmBU(false);
                });
        }
    }, [isConfirmBU]);

    if (!localStorage.getItem('ServicesArchiveTableColumns')) {
        localStorage.setItem(
            'ServicesArchiveTableColumns',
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
        const obj = JSON.parse(localStorage.getItem('ServicesArchiveTableColumns'));
        return obj[val];
    };

    const hideShowTableColumns = (val) => {
        const obj = JSON.parse(localStorage.getItem('ServicesArchiveTableColumns'));
        obj[val] = !obj[val];
        localStorage.setItem('ServicesArchiveTableColumns', JSON.stringify(obj));
        setClmn(clmn + 1);
    };

    const tableColums = [
        {
            name: t('service_code'),
            sortable: false,
            omit: isShowColumn('serviceCode'),
            selector: (row) => (
                <Link className="styledLink" to={`/services/update/${row?.id}`}>
                    {'SER - ' + row?.code}
                </Link>
            ),
            width:"10rem"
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
            omit: isShowColumn('serviceDescription'),
            selector: (row) => row?.english_description || '',
            width:"12rem",
        },
        {
            name: t('service_type'),
            sortable: false,
            omit: isShowColumn('serviceType'),
            selector: (row) => row?.service_type || '',
            width:"10rem"
        },
        {
            name: t('classification'),
            sortable: false,
            omit: isShowColumn('classification'),
            selector: (row) => row?.classification_information?.name || '',
            width:"10rem"
        },
        {
            name: t('sub_classification'),
            sortable: false,
            omit: isShowColumn('subClassificationInformation'),
            selector: (row) => row?.sub_classification_information?.name || '',
            width:"11rem"
        },
        {
            name: t('price'),
            sortable: false,
            omit: isShowColumn('price'),
            selector: (row) => row?.price || '',
        },
        {
            name: t('discount'),
            sortable: false,
            omit: isShowColumn('discount'),
            selector: (row) => row?.discount || '0',
        },
        {
            name: t('discount_amount'),
            sortable: false,
            omit: isShowColumn('discountAmount'),
            selector: (row) => row?.discount_amount || '0',
            width:"12rem"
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
            cell: (row, index) => <ExpiredTableAction fetchList={fetchList} index={index} selectedItem={row} />,
            allowOverflow: true,
            button: true,
        },
    ];

    // const handleRestoreAll = () => {
    //     setOpenMR(true);
    // };

    const handleDeleteAll = () => {
        setOpenMD(true);
    };

    const handleRowSelected = useCallback((state) => {
        setSelectedRows(state.selectedRows);
    }, []);

    const contextActions = useMemo(
        () => (
            <Box sx={{display: 'flex', justifyContent: 'space-between' }}>
                {/* <Autocomplete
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
                /> */}
                {/* <Button variant="outlined" onClick={handleRestoreAll}>
                    {t('restore_all')}
                </Button> */}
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
                    // selectableRowSelected={isSelectedRows}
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
                        checked={!isShowColumn('serviceCode')}
                        disabled
                        onChange={() => {
                            hideShowTableColumns('serviceCode');
                        }}
                    />
                </Box>
                <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
                    <Typography>{t('nphies_code')}</Typography>
                    <Checkbox
                        checked={!isShowColumn('nphiesCode')}
                        size="small"
                        disabled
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
            </MuiDialog>
            {openBU && (
                <MuiModal text2={'Assign'} size="xs" open={openBU} close={() => setOpenBU(false)} isdelete={setIsConfirmBU}>
                    <Typography align="center">{t('Are you sure to assign selected services to this business unit?')}</Typography>
                </MuiModal>
            )}
            {openMR && (
                <MuiModal size="xs" text2="Restore" open={openMR} close={() => setOpenMR(false)} isdelete={setIsConfirmMR}>
                    <Typography align="center">{t('Are you sure you want to restore selected services ?')}</Typography>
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

export default ExpiredServiceTable;
