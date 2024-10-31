import React, { useCallback, useEffect, useState } from 'react';
import MuiSideModal from '../../../../../../components/ui/MuiSideModal';
import AddBoxIcon from '@mui/icons-material/AddBox';
import { Autocomplete, Grid, TableCell, TableRow } from '@mui/material';
import { t } from 'i18next';
import MuiTextField from '../../../../../../components/form/MuiTextField';
import MuiAutoComplete from '../../../../../../components/form/MuiAutoComplete';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import {
  BUServiceClassification,
  BUServiceSubClassification,
  SharedServiceTable,
} from '../../../../../Inventory/pages/services/config/ServicesApi';
import MuiSubmitBtn from '../../../../../../components/form/MuiSubmitBtn';
import NoData from '../../../../../../components/ui/NoData';
import MuiPagination from '../../../../../../components/form/MuiPagination';
import MuiTable from '../../../../../../components/ui/MuiTable';
import { StyledDataTable, SvgIconStyle } from '../../../../../../services/shared/sharedStyle';
import { useParams } from 'react-router-dom';
import { HandlePolicyPaclages } from '../../config/PolicySlice';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import DataTable from 'react-data-table-component';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import i18n from 'src/i18n/i18n';

const PolicyPackagesModal = ({ type, title, open, close }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { handleSubmit, control, reset, setValue, watch } = useForm();
  const { serviceClassificationList, serviceSubClassificationList, sharedServiceTableList } = useSelector(
    (state) => state.ServiceSlice
  );
  const { allPackagesList } = useSelector((state) => state.PolicySlice);
  // console.log(allPackagesList);

  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);
  const [selectedRows, setSelectedRows] = useState([]);
  const [clearSelectedRows, setClearSelectedRows] = useState(false);

  const handleFilter = (data) => {
    // const body = {
    //   classification_id: data?.classification_id,
    //   sub_classification_id: data?.sub_classification_id,
    //   search: data?.search,
    //   start_point: page1,
    //   limit: rowsPerPage1,
    //   group_id: "",
    // };
    // dispatch(SharedServiceTable(body));
  };

  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      omit: false,
      grow: 0,
      maxWidth: '10%',
      selector: (row) => 'PKG - ' + row?.code,
    },
    // {
    //   name: 'Nphies Code',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.nphies_code || '-',
    // },
    {
      name: 'Desc.',
      sortable: false,
      omit: false,
      grow: 3,
      cell: (row) => (
        <CustomTableCell value={i18n.dir() === 'rtl' ? row?.english_description : row?.english_description} />
      ),
      selector: (row) => row?.english_description || '-',
    },
    {
      name: 'Classification',
      sortable: false,
      omit: false,
      selector: (row) => row?.classification_information?.name || '-',
    },
    {
      name: 'Price',
      sortable: false,
      omit: false,
      maxWidth: '10%',
      selector: (row) => row?.price || 0,
    },
    // {
    //   name: 'Action',
    //   cell: (row) => <AddDelete item={row} />,
    //   allowOverflow: true,
    //   button: true,
    // },
  ];

  // useEffect(() => {
  //   setFilteredData(classificationPackagesList);
  // }, [open]);

  const handleRowSelected = React.useCallback(
    (state) => {
      setSelectedRows(state.selectedRows);
    },
    [selectedRows, setSelectedRows]
  );

  const contextActions = React.useMemo(() => {
    const handleAssignSelected = () => {
      selectedRows?.forEach((item) => {
        dispatch(
          HandlePolicyPaclages({
            check: 'add',
            item,
          })
        );
      });

      // Reset selected rows
      setClearSelectedRows(!clearSelectedRows);
      setSelectedRows([]);
    };

    return (
      <>
        <MuiSubmitBtn
          text={`Assign Items ${selectedRows.length || 0}`}
          type="button"
          onClick={() => handleAssignSelected()}
        />
      </>
    );
  }, [selectedRows, setSelectedRows]);

  const isSelectedRows = useCallback((row) => row?.status, [selectedRows]);

  return (
    <MuiSideModal title={title} open={open} close={close}>
      <Grid
        container
        spacing={2}
        component="form"
        noValidate
        onSubmit={handleSubmit(handleFilter)}
      //   onReset={() => handleReset()}
      >
        {/* <Grid item xs={12} md={4}>
          <MuiTextField
            name="search"
            label={t('search')}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiAutoComplete
            name="classification_id"
            label={t('classification')}
            control={control}
            list={serviceClassificationList}
            getOptionLabel={(option) => option.name || ''}
            changehandler={(data) => {
              setValue('sub_classification_id', {});
              dispatch(BUServiceSubClassification(data?.id));
            }}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiAutoComplete
            name="sub_classification_id"
            label={t('sub_classification')}
            control={control}
            list={serviceSubClassificationList}
            getOptionLabel={(option) => option.name || ''}
            rules={{
              required: true,
            }}
          />
        </Grid> */}
        {/* <Grid item xs={12} align="right">
          <MuiSubmitBtn text={t('filters')} />
        </Grid> */}

        {/* <Grid item xs={12}>
          {allPackagesList?.total_rows !== 0 ? (
            <>
              <MuiTable headlist={Titles}>
                {allPackagesList?.data?.map((item) => (
                  <TableRow key={item?.id}>
                    <TableCell>{item?.service_code}</TableCell>
                    <TableCell>{item?.service_description_english}</TableCell>
                    <TableCell>{item?.service_type}</TableCell>
                    <TableCell>{item?.price}</TableCell>
                    <TableCell align="center">
                      <AddBoxIcon
                        sx={SvgIconStyle}
                        onClick={() =>
                          dispatch(
                            HandlePolicyPaclages({
                              check: 'add',
                              item,
                            })
                          )
                        }
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </MuiTable>
              <MuiPagination
                page={page1}
                rowsPerPage={rowsPerPage1}
                setPage={setPage1}
                setRowsPerPage={setRowsPerPage1}
                label={t('services_per_page')}
                count={allPackagesList?.total_rows}
              />
            </>
          ) : (
            <NoData value={t('services')} />
          )}
        </Grid> */}
        <Grid xs={12} item>
          {/* <StyledDataTable
            sx={{ p: 2 }}
            title={''}
            columns={tableColumns}
            data={data?.branches}
            direction="auto"
            responsive
            subHeaderAlign="right"
            subHeaderWrap
            fixedHeader
            highlightOnHover
            striped
            pointerOnHover
            dense
            customStyles={customStyles}
            onSelectedRowsChange={handleRowSelected}
            selectableRows
            selectableRowDisabled={isSelectedRows}
            contextActions={contextActions}
          /> */}
          <DataTable
            title={<></>}
            columns={tableColums}
            data={allPackagesList?.data || []}
            pagination
            paginationComponent={DataTablePagination}
            // progressPending={loading}
            // progressComponent={<LinearIndeterminate />}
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
            selectableRowDisabled={isSelectedRows}
            contextActions={contextActions}
            customStyles={customStyles}
            clearSelectedRows={clearSelectedRows}
          />
        </Grid>
      </Grid>
    </MuiSideModal>
  );
};

export default PolicyPackagesModal;

const Titles = ['service_code', 'service_description', 'service_type', 'net_price', 'action'];
