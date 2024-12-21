import React from 'react'
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import CredentialSettingsTableAction from './CredentialSettingsTableAction';
import DataTable from 'react-data-table-component';
import { t } from 'i18next';

const CredentialSettingsTable = ({ filters, tableData }) => {
    const tableColums = [
        {
            name: t('name'),
            sortable: false,
            omit: false,
            selector: (row) => row?.doctor || '-',
            
        },
        {
            name: t('business_unit'),
            sortable: false,
            omit: false,
            selector: (row) => row?.businessUnit || '-',
            cell: (row) => <CustomTableCell value={row?.businessUnit || ''} />,
        },
        {
            name: t('action'),
            cell: (row) => (
                <CredentialSettingsTableAction row={row} />
            ),
            allowOverflow: true,
            button: true,
        },
    ];
  return (
      <>
          <DataTable
              title={filters}
              data={tableData}
          />
      </>
  )
}

export default CredentialSettingsTable