import React, { useState } from 'react'
import DataTable from 'react-data-table-component'
import { CustomTableCell } from 'src/components/ui/DataTablePagination'
import { customStyles } from 'src/features/billing-new/invoices/invoice-table'
import ClinicalTreatmentTableAction from './ClinicalTreatmentTableAction'
import { useDispatch } from 'react-redux'
import { viewAppointmentTemplateNote } from 'src/features/clinical/config/ClinicalApi'
import { handleBodyCharts, handleTreatmentNote } from 'src/features/clinical/config/ClinicalSlice'

const ClinicalTreatmentTable = ({ data,  handleEdit, singleNoteId, handleRefresh }) => {

    
    
    const tableColumns = [
        {
            name: "Name",
            sortable: false,
            cell: (row) => <CustomTableCell value={row?.name || row?.template_informaion?.name || ''} />,
            selector: (row) => row?.name || row?.template_informaion?.name || '',
        },
        {
            name: "Date",
            sortable: false,
            cell: row => <CustomTableCell value={`Appt No. ${row?.appointment_number}, ${row?.appointment_date} ${row?.start_time}`} />,
            selector: row => `Appt No. ${row?.appointment_number}, ${row?.appointment_date} ${row?.start_time}`
        },
        {
            name: "Action",
            sortable: false,
            cell: row => <ClinicalTreatmentTableAction singleNoteId={singleNoteId} row={row} handleEdit={handleEdit} handleRefresh={handleRefresh}  />,
            allowOverflow: true,
            button:true
        }
    ]
  return (
      <>
          <DataTable
              columns={tableColumns}
              data={data}
              customStyles={customStyles}
          />
      </>
  )
}

export default ClinicalTreatmentTable