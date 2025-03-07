import React, { useEffect, useRef, useState } from 'react';
import AddBoxIcon from '@mui/icons-material/AddBox';
import { IconButton } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import DataTable from 'react-data-table-component';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { handleBillPackageService } from '../../config/AddUpdateApptSlice';
import { ApptFormsSearch } from '../config/ApptFormsApi';
import { handleApptAttendanceForm, handleApptConsentForm } from '../config/ApptFormsSlice';
import { ViewSingleTreatmentNote } from 'src/features/forms/pages/treatment-notes-templates/config/TreatmentNotesTemplatesApi';

const ApptFormsModalTable = ({ tempType, close, formIdForBulk }) => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const buID = logedinBusinessunitList?.length > 0 ? logedinBusinessunitList[0]?.id : '';
  const { singleApptData } = useSelector((state) => state.AddUpdateApptSlice);
  const { selectedTemplateForm } = useSelector((state) => state.ApptFormsSlice);
  const [list, setList] = useState([]);

  console.log(singleApptData,"singleApptData");
  


  const body = {
    business_unit_id: buID,
    staff_id: singleApptData?.staff_id?.id || "",
    speciality_id: singleApptData?.speciality_information?.id || "",
    search: '',
    template_type: formIdForBulk ? 'For Attendance' : '',
    start_point: 0,
    limit: 100000,
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    dispatch(ApptFormsSearch(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setList(data?.data);
        }
      });
  }, []);

  const handleAdd = (item) => {
    if (formIdForBulk) {
      formIdForBulk(item?.hashId);
      close();
    }
    dispatch(ViewSingleTreatmentNote(item.id))
      .unwrap()
      .then(({ data: { data } }) => {
        if(data) {
          dispatch(
            handleApptAttendanceForm({
              check: 'ADD',
              newValue: { ...data, template_id: item.id, share_status: 'Pending' },
            })
          );
        }
        // if (typeof data?.content === 'object' && typeof data?.content !== 'string') {
        //   setSectionContent(data?.content);
        // } else {
        //   setSectionContent(JSON.parse(data?.content));
        // }
      });
    // if (tempType === 'For Attendance') {
    //   dispatch(
    //     handleApptAttendanceForm({
    //       check: 'ADD',
    //       newValue: { ...item, share_status: 'Pending' },
    //     })
    //   );
    //   if (formIdForBulk) {
    //     formIdForBulk(item?.hashId);
    //     close();
    //   }
    // }
    // if (tempType === 'For Consent') {
    //   dispatch(
    //     handleApptConsentForm({
    //       check: 'ADD',
    //       newValue: { ...item, share_status: 'Pending' },
    //     })
    //   );
    // }
  };

  const tableColums = [
    {
      name: t('Name'),
      sortable: false,
      cell: (row) => <CustomTableCell value={row?.name || ''} />,
      selector: (row) => row?.name || '' || '',
    },
    // {
    //   name: t('Version Code'),
    //   sortable: false,
    //   selector: (row) => row?.version_code || '',
    // },
    // {
    //   name: t('Template Code'),
    //   sortable: false,
    //   selector: (row) => row?.template_code || '',
    // },
    {
      name: t('Template Type'),
      sortable: false,
      selector: (row) => row?.template_type || '',
    },
    {
      name: t('Action'),
      cell: (row) => {
        // const isDisabled = selectedTemplateForm.some(
        //   (template) => template.template_id === row.id
        // );

        return (
          <IconButton
            onClick={() => handleAdd(row)}
            // disabled={isDisabled}
          >
            <AddBoxIcon />
          </IconButton>
        );
      },
      allowOverflow: true,
      button: true,
    },
  ];

  return (
    <DataTable
      title=""
      columns={tableColums}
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

export default ApptFormsModalTable;
