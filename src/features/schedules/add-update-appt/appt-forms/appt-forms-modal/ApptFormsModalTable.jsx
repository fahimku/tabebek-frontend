import React, { useEffect, useRef, useState } from 'react';
import AddBoxIcon from '@mui/icons-material/AddBox';
import { IconButton } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import DataTable from 'react-data-table-component';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { ApptInsServices } from '../../config/AddUpdateApptApi';
import { handleBillPackageService } from '../../config/AddUpdateApptSlice';

const ApptFormsModalTable = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { selectedPatientInsurance } = useSelector((state) => state.PatientSlice);
  const [list, setList] = useState([]);

  const body = {
    insurance_id: selectedPatientInsurance?.insurance_id || '',
    policy_id: selectedPatientInsurance?.policy_id || '',
    class_id: selectedPatientInsurance?.class_id || '',
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    dispatch(ApptInsServices(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setList(data?.data);
        }
      });
  }, []);

  const handleAdd = (item) => {
    dispatch(
      handleBillPackageService({
        check: 'addService',
        item,
      })
    );
  };

  const tableColums = [
    {
      name: '#',
      sortable: false,
      grow: '0',
      selector: (row, index) => `${index}.` || '',
    },
    {
      name: t('desc'),
      sortable: false,
      grow: '3',
      cell: (row) => <CustomTableCell value={row?.english_description} />,
      selector: (row) => row?.english_description || '',
    },
    {
      name: t('price'),
      sortable: false,
      selector: (row) => row?.price || 0,
    },
    {
      name: t('net_amt'),
      sortable: false,
      selector: (row) => row?.net_amount || 0,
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
