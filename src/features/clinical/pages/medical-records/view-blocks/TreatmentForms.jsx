import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import DataTable from 'react-data-table-component';

import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import { getRecordSingleAppointmentTemplateNote } from 'src/features/clinical/config/ClinicalApi';
import TreatmentNoteInvoicePDF from 'src/features/patients/utils/patient-treatmentnotes/treatmentnote-print/treatmentInvoicePDF';
import { InvoiceToolbar } from 'src/features/patients/utils/patient-treatmentnotes/treatmentnote-print';
import { useSelector } from 'react-redux';
import DataTablePagination from 'src/components/ui/DataTablePagination';
import { ViewPatientTemplate } from 'src/features/schedules/add-update-appt/appt-forms/config/ApptFormsApi';

const TreatmentForms = ({item}) => {
  const dispatch = useDispatch();
  const { pathname } = useLocation();
  const aptId = pathname?.split('/')[3];
  const { userData } = useSelector((state) => state.AuthSlice);
  const { SingleAptClinicObj } = useSelector((state) => state.ClinicalSlice);

  const [list, setList] = useState([]);

  console.log(item,"item");
  

  const tableColumns = [
    {
      name: 'Appointment',
      sortable: false,
      selector: (row) => row?.appointment_id || '',
    },
    {
      name: 'Name',
      sortable: false,
      selector: (row) => row?.template_information?.name || '',
    },
    {
      name: 'Date',
      sortable: false,
      selector: (row) => row?.create_date.split(' ')[0] || '',
    },
    {
      name: 'Time',
      sortable: false,
      selector: (row) => row?.create_date.split(' ')[1] || '',
    },
    // {
    //   name: 'Action',
    //   cell: (row) => (
    //     <InvoiceToolbar handleOpen={() => {}}>
    //       <TreatmentNoteInvoicePDF invoice={row} printedName={userData?.name} />
    //     </InvoiceToolbar>
    //   ),
    //   allowOverflow: true,
    //   button: true,
    // },
  ];

  useEffect(() => {
    // dispatch(getRecordSingleAppointmentTemplateNote(aptId))
    //   .unwrap()
    //   .then(({ data }) => {
    //     if (data.success) {
    //       setList(data.data);
    //     }
    //   });
    dispatch(ViewPatientTemplate({
      business_unit_id: item?.business_unit_id || '',
      patient_id: item?.patient_id || '',
      practitioner_id: item?.staff_id || '',
      specialty_id: item?.specialty_id || '',
      appointment_id: item?.id || '',
      template_id: "",
      template_type: "",
      start_date: "",
      end_date: "",
      start_point: 0,
      limit: 100000
    }))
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
      paginationComponent={DataTablePagination}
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

export default TreatmentForms;
