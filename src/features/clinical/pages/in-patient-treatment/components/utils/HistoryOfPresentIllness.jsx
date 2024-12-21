import { Grid, IconButton, Skeleton, TableCell, TableRow } from '@mui/material';
import { t } from 'i18next';
import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import MuiTable from 'src/components/ui/MuiTable';
import NoData from 'src/components/ui/NoData';
import SettingsIcon from '@mui/icons-material/Settings';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import HpiRemarks from '../../components/blocks/presentillnessBlock/HpiRemarks';
import AddUpdateIllness from '../blocks/presentillnessBlock/AddUpdateIllness';
import { getDateFormate } from 'src/constants/helper';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import DataTable from 'react-data-table-component';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';

const HistoryOfPresentIllness = ({ loading, setIsDraft, disabledStatus }) => {
  const { present_illness } = useSelector((state) => state.ClinicalSlice);
  const [omittedColumns, setOmittedColumns] = useState([]);
  const [open, setOpen] = useState(false);
  const tableColumns = [
    {
      name: 'No',
      sortable: false,
      selector: (_, index) => index + 1 || '-',

      cell: (_, index) => <CustomTableCell value={index + 1 || '-'} />,
    },

    {
      name: 'Location',
      sortable: false,
      selector: (row) => row?.location || '-',
      cell: (row) => <CustomTableCell value={row?.location || '-'} />,
    },

    {
      name: 'Duration',
      sortable: false,
      selector: (row) => row?.duration || '-',

      cell: (row) => <CustomTableCell value={row?.duration || '-'} />,
    },
    {
      name: 'Duration Type',
      sortable: false,
      selector: (row) => row?.duration_type || '-',

      cell: (row) => <CustomTableCell value={row?.duration_type || '-'} />,
    },
    {
      name: 'Duration Type',
      sortable: false,
      selector: (row) => row?.duration_type || '-',

      cell: (row) => <CustomTableCell value={row?.duration_type || '-'} />,
    },
    {
      name: 'Quality',
      sortable: false,
      selector: (row) => row?.quality || '-',

      cell: (row) => <CustomTableCell value={row?.quality || '-'} />,
    },
    {
      name: 'Date Of Onset',
      sortable: false,
      selector: (row) => row?.date_of_onset || '-',
      cell: (row) => <CustomTableCell value={row?.date_of_onset ? getDateFormate(new Date(row?.date_of_onset)) : ''} />,
    },
    {
      name: 'Sign',
      sortable: false,
      selector: (row) => row?.sign || '-',
      cell: (row) => <CustomTableCell value={row?.sign || '-'} />,
    },
    {
      name: 'Severity',
      sortable: false,
      selector: (row) => row?.severity || '-',
      cell: (row) => <CustomTableCell value={row?.severity || '-'} />,
    },
    {
      name: 'Modifying Factors',
      sortable: false,
      selector: (row) => row?.modifying_factors || '-',
      cell: (row) => <CustomTableCell value={row?.modifying_factors || '-'} />,
    },
    {
      name: 'Notes',
      sortable: false,
      selector: (row) => row?.notes || '-',
      cell: (row) => <CustomTableCell value={row?.notes || '-'} />,
    },

    {
      name: (
        <>
          <IconButton
            onClick={() => {
              setOpen(true);
            }}
          >
            <SettingsIcon />
          </IconButton>
        </>
      ),
    },
  ];
  const visibleColumns = tableColumns.filter((column) => !omittedColumns?.includes(column?.name));
  const handleCheckboxChange = (columnName) => {
    // Toggle the visibility of the column
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };

  return (
    <>
      <TitleWrapper>
        <HeadTitle>{t('History of present illness')}</HeadTitle>
      </TitleWrapper>
      <Grid container spacing={2} marginBottom={2}>
        <Grid item xs={10}>
          {loading ? <Skeleton variant="text" sx={{ fontSize: '5rem' }} /> : <HpiRemarks disabledStatus={disabledStatus} />}
        </Grid>
        <Grid item xs={12}>
          <AddUpdateIllness setIsDraft={setIsDraft} disabledStatus={disabledStatus} />
        </Grid>
        <Grid item xs={12}>
          <DataTable
            title={''}
            columns={visibleColumns}
            data={present_illness || []}
            pagination
            paginationComponent={DataTablePagination}
            direction="auto"
            responsive
            subHeaderAlign="right"
            fixedHeader
            highlightOnHover
            pointerOnHover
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
    </>
  );
};

export default HistoryOfPresentIllness;
