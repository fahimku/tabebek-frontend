import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import DataTable from 'react-data-table-component';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import { getRecordSingleAppointmentTemplateNote } from 'src/features/clinical/config/ClinicalApi';
import TreatmentNoteInvoicePDF from 'src/features/patients/utils/patient-treatmentnotes/treatmentnote-print/treatmentInvoicePDF';
import { InvoiceToolbar } from 'src/features/patients/utils/patient-treatmentnotes/treatmentnote-print';

const TreatmentFormsView = ({ apptId }) => {

  const dispatch = useDispatch();
  const { pathname } = useLocation();

  const [list, setList] = useState([]);

  const tableColumns = [
    {
      name: 'Appointment',
      sortable: false,
      selector: (row) => row?.appointment_id || '',
    },
    {
      name: 'name',
      sortable: false,
      selector: (row) => row?.template_informaion?.name || '',
    },
    {
      name: 'Date',
      sortable: false,
      selector: (row) => row?.version_date.split(' ')[0] || '',
    },
    {
      name: 'Time',
      sortable: false,
      selector: (row) => row?.version_date.split(' ')[1] || '',
    },
    {
      name: 'Action',
      cell: (row) => (
        <InvoiceToolbar handleOpen={() => {}}>
          <TreatmentNoteInvoicePDF invoice={row} />
        </InvoiceToolbar>
      ),
      allowOverflow: true,
      button: true,
    },
  ];

  useEffect(() => {
    console.log('apptId', apptId)
    dispatch(getRecordSingleAppointmentTemplateNote(apptId))
      .unwrap()
      .then(({ data }) => {
        if (data.success) {
          setList(data.data);
        }
      });
  }, []);

  return (
    <DataTable
      title={''}
      columns={tableColumns}
      data={list}
      pagination
      paginationComponent={CustomTablePagination}
      direction="auto"
      responsive
      subHeaderAlign="right"
      fixedHeader
      highlightOnHover
      pointerOnHover
      customStyles={customStyles}
    />
  );
};

export default TreatmentFormsView;
