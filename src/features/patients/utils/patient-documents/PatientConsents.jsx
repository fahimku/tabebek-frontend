import React, { useEffect, useState } from 'react';
import DataTable from 'react-data-table-component';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import { useCallback } from 'react';
import { getDateFormate } from 'src/constants/helper';
import AptConsentFormAction from 'src/features/schedules/pages/appointments/components/utils/blocks/apt-consent-forms/AptConsentFormAction';
import { useDispatch } from 'react-redux';
import { GetPatientConsents } from '../../config/PatientApi';
import { consentStatus } from 'src/features/schedules/pages/appointments/components/utils/SaveConsentForms';
import { useParams } from 'react-router-dom';

const PatientConsents = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [consetList, setConsentList] = useState([]);

  useEffect(() => {
    dispatch(GetPatientConsents(id))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setConsentList(data?.data);
        }
      });
  }, []);

  const handleContent = useCallback((content) => {
    const contentData = JSON.parse(content || null);
    return {
      name: contentData?.name,
      desc: contentData?.description,
    };
  }, []);

  const tableColums = [
    {
      name: 'Sr.#',
      sortable: false,
      omit: false,
      width: '10%',
      selector: (_, index) => index + 1,
    },
    {
      name: 'Date',
      sortable: false,
      omit: false,
      width: '10%',
      selector: (row) => (row?.created_at ? getDateFormate(new Date(row?.created_at)) : '-'),
    },
    {
      name: 'Name',
      sortable: false,
      omit: false,
      width: '50%',
      selector: (row) => handleContent(row?.content)?.name,
    },
    {
      name: 'Status',
      sortable: false,
      omit: false,
      width: '20%',
      selector: (row) => consentStatus(row?.status),
    },
    {
      name: 'Action',
      width: '10%',
      cell: (row) => <AptConsentFormAction size="small" row={row} />,
      allowOverflow: true,
      button: true,
    },
  ];

  return (
    <>
      <DataTable
        title=""
        columns={tableColums}
        data={consetList}
        direction="auto"
        fixedHeaderScrollHeight="75vh"
        responsive
        subHeaderAlign="right"
        subHeaderWrap
        fixedHeader
        highlightOnHover
        customStyles={customStyles}
      />
    </>
  );
};

export default PatientConsents;

const tableHead = [
  'sr',
  'date',
  'approval no.',
  'patient name',
  'Specialist / Doctor Name',
  'insurance company',
  'view form',
  'status',
  'action',
];
