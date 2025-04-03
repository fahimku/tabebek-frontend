import { Grid, IconButton } from '@mui/material';
import MuiSideModal from 'src/components/ui/MuiSideModal';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiTextField from 'src/components/form/MuiTextField';
import { GetClassification } from 'src/features/business-unit/business-unit-profile/config/BusinessUnitApi';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { useForm } from 'react-hook-form';
import { AddPackage, GetAllPackages } from './config/ReferralSettingApi';
import { useCallback, useEffect, useMemo, useState } from 'react';
import CustomTablePagination from 'src/features/billing-new/invoices/invoice-table/CustomTablePagination';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';
import { t } from 'i18next';
import DataTable from 'react-data-table-component';
import { handleAddpackages } from './config/ReferralSettingSlice';
import { AddBox, Settings } from '@mui/icons-material';

const AssignPackagesModal = ({ open, close }) => {
    const dispatch = useDispatch();
    const { logedinBusinessunitList, } = useSelector((state) => state.HeaderSlice);
    const { allGlobalPackages, selectedpackages } = useSelector(state => state.ReferralSettingSlice);

    const { control, setValue, watch, handleSubmit } = useForm({
        defaultValues: {
            search: '',
            classification_id: '',
            sub_classification_id: '',
        }
    });

    const [classification, setClassification] = useState([]);
    const [subClassification, setSubClassification] = useState([]);
    const [page1, setPage1] = useState(0);
    const [rowsPerPage1, setRowsPerPage1] = useState(10);
    const [totalRows, setTotalRows] = useState(0)
    const [loading, setLoading] = useState(false)
    // const [selectedRows, setSelectedRows] = useState([]);
    const body = {
        start_point: 0,
        limit: rowsPerPage1,
        search: '',
        classification_id: '',
        sub_classification_id: ''
    }
    const fetchList = (body) => {
        setLoading(true)
        dispatch(GetAllPackages(body)).unwrap().then(({ data }) => {
            if (data?.success) {
                setTotalRows(data?.total_rows);
                setLoading(false)
            }
        })
    }

    useEffect(() => {
        if (open) {
            fetchList(body)
        }
    }, [open, page1, rowsPerPage1])
    const handlePageChange = useCallback((page) => {
        body.start_point = page - 1;
        fetchList(body);
    }, []);

    const handlePerRowsChange = useCallback((newPerPage, page) => {
        page = 0;
        body.start_point = 0;
        body.limit = newPerPage;
        setRowsPerPage1(newPerPage);
        fetchList(body);
    }, []);

    // const handleRowSelected = useCallback((state) => {
    //     setSelectedRows(state.selectedRows);
    // }, []);

    const handleAddPackages = row => {
        dispatch(AddPackage(row?.id))
    }

    console.log(selectedpackages)


    const tableColumns = [
        {
            name: "Code",
            sortable: false,
            omit: false,
            selector: row => row.code || ""
        },
        {
            name: "Desc.",
            sortable: false,
            omit: false,
            selector: row => row.english_description || "",
            width: "25rem"
        },
        {
            name: "Classification",
            sortable: false,
            omit: false,
            selector: row => row.classification_information?.name || ""
        },
        {
            name: "Price",
            sortable: false,
            omit: false,
            selector: row => row.price || ""
        },
        {
            name: <IconButton><Settings /></IconButton>,
            allowOverflow: true,
            button: true,
            selector: row => (
                <IconButton
                    onClick={() => handleAddPackages(row)}
                    disabled={selectedpackages?.some(pkg => pkg.id === row.id)}
                >
                    <AddBox />
                </IconButton>
            )
        }
    ]
    const handleFilters = data => {
        body.search = data?.search || "";
        body.classification_id = data?.classification_id?.classification_id || "";
        body.sub_classification_id = data?.sub_classification_id?.id || "";
        fetchList(body);
    }

    const filters = (
        <Grid container marginTop spacing={2} component="form" noValidate onSubmit={handleSubmit(data => handleFilters(data))} >
            <Grid item xs={12} md={3}>
                <MuiTextField
                    name="search"
                    label={t('Search')}
                    control={control}
                    rules={{
                        required: false,
                    }}
                />
            </Grid>
            <Grid item xs={12} md={3}>
                <MuiAutoComplete
                    name="classification_id"
                    label={t('Classification')}
                    list={classification}
                    getOptionLabel={(option) => option?.classification_information?.name || ''} isOptionEqualToValue={(option, value) => option.id === value.id}
                    control={control}
                    changehandler={(data) => {
                        setValue('sub_classification_id', data?.sub_classification[0]);
                        setSubClassification(data?.sub_classification);
                    }}
                    onOpen={() => {
                        dispatch(GetClassification(logedinBusinessunitList[0]?.id)).unwrap().then(({ data }) => {
                            if (data?.success) {
                                setClassification(data?.data);
                            }
                        })
                    }}
                    rules={{
                        required: false
                    }}
                />
            </Grid>
            <Grid item xs={12} md={3}>
                <MuiAutoComplete
                    name="sub_classification_id"
                    label={t('sub_classification')}
                    control={control}
                    list={subClassification}
                    getOptionLabel={(option) => option.name || ''}
                    rules={{
                        required: false,
                    }}
                />
            </Grid>
            <Grid item xs={12} md={3} textAlign="left">
                <MuiSubmitBtn variant="contained" marginLeft="0" text={t('filter')} />
            </Grid>
        </Grid>
    )

    return (
        <MuiSideModal open={open} close={close} title="Packages" >
            {filters}
            <DataTable
                title={' '}
                columns={tableColumns}
                data={allGlobalPackages}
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
                // onSelectedRowsChange={handleRowSelected}
                // selectableRows
                // selectableRowDisabled={isSelectedRows}
                // contextActions={contextActions}
                highlightOnHover
                pointerOnHover
                customStyles={customStyles}
            />
        </MuiSideModal>
    )
}

export default AssignPackagesModal