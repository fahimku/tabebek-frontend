import React, { useEffect, useRef, useState } from 'react';
import AddBoxIcon from '@mui/icons-material/AddBox';
import { IconButton } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import DataTable from 'react-data-table-component';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { TemplateNoteSearch } from 'src/features/clinical/config/ClinicalApi';

const PatientTreatmentFormsModalTable = ({ tempType, close }) => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const buID = logedinBusinessunitList?.length > 0 ? logedinBusinessunitList[0]?.id : '';
  const [list, setList] = useState([]);

  const body = {
    business_unit_id: buID,
    staff_id: '',
    speciality_id: '',
    search: '',
    template_type: tempType,
    start_point: 0,
    limit: 100000,
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    dispatch(TemplateNoteSearch(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setList(data?.data);
        }
      });
  }, []);

  const handleAdd = (item) => {
    // Handle adding treatment form
    dispatch(
      handleTreatmentNote({
        check: 'ADD',
        newValue: { ...item, status: 'Pending' },
      })
    );
    close();
  };

  const tableColums = [
    {
      name: t('Name'),
      sortable: false,
      cell: (row) => <CustomTableCell value={row?.name || ''} />,
      selector: (row) => row?.name || '',
    },
    {
      name: t('Version Code'),
      sortable: false,
      selector: (row) => row?.version_code || '',
    },
    {
      name: t('Template Code'),
      sortable: false,
      selector: (row) => row?.template_code || '',
    },
    {
      name: t('Template Type'),
      sortable: false,
      selector: (row) => row?.template_type || '',
    },
    {
      name: t('action'),
      cell: (row) => (
        <IconButton onClick={() => handleAdd(row)}>
          <AddBoxIcon />
        </IconButton>
      ),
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
      customStyles={customStyles}
      noDataComponent={t('No Records Found')}
    />
  );
};

export default PatientTreatmentFormsModalTable;