import React, { useEffect, useRef, useState } from 'react';
import { Box } from '@mui/material';
import { useDispatch } from 'react-redux';
import ServiceDeleteDialoag from './ServiceDeleteDialoag';
import { useSelector } from 'react-redux';
import DataTable from 'react-data-table-component';
import { GetSingleBillingAppointment } from '../config/ServiceOrderApi';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';
import { dataTableStyle } from 'src/services/shared/sharedStyle';

const ServiceOrderView = ({ selectedItem, fetchList }) => {
  const dispatch = useDispatch();
  const fetchRef = useRef();
  const { userData } = useSelector((state) => state.AuthSlice);

  const [loading, setLoading] = useState(false);
  const [serviceList, setServiceList] = useState([]);

  const fetchServices = () => {
    setLoading(true);
    const body = {
      appointment_id: selectedItem?.appt_class_information?.appointment_id,
      service_order_id: selectedItem?.id,
      business_unit_id: userData?.default_login_business_unit_id,
      bill_type: selectedItem?.bill_type,
      practitioner_id: selectedItem?.staff_id,
      patient_id: selectedItem?.patient_id,
      gender: selectedItem?.patient_information?.gender,
    };
    dispatch(GetSingleBillingAppointment(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setServiceList(data?.data);
          setLoading(false);
        } else {
          setLoading(false);
        }
      });
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    fetchServices();
    
  }, [selectedItem]);

  const handleDelete = (id) => {
    const newArr = serviceList?.filter((i) => i?.id !== id);
    if (newArr?.length > 0) setServiceList(newArr);
    else fetchList();
  };

  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      omit: false,
      selector: (row) => row?.code || '-',
    },
    {
      name: 'Desc.',
      sortable: false,
      omit: false,
      selector: (row) => row?.english_description || '-',
    },
    {
      name: 'Qty.',
      sortable: false,
      omit: false,
      selector: (row) => row?.quantity || '-',
    },
    {
      name: 'Price',
      sortable: false,
      omit: false,
      selector: (row) => Number(row?.quantity) * Number(row?.price) || '-',
    },
    {
      name: 'Net Amt.',
      sortable: false,
      omit: false,
      selector: (row) => row?.code || '-',
    },
    {
      name: 'Action',
      sortable: false,
      omit: false,
      button: true,
      cell: (row) => <ServiceDeleteDialoag serviceid={row?.id} handleDelete={handleDelete} />,
    },
  ];

  return (
    <>
      <Box
        sx={{
          margin: '1rem 3px 0 3px',
          border: (t) => `1px solid ${t.palette.gray.light}`,
          borderRadius: '10px',
        }}
      >
        <DataTable
          columns={tableColums}
          data={serviceList}
          progressPending={loading}
          progressComponent={<LinearIndeterminate />}
          direction="auto"
          responsive
          subHeaderAlign="right"
          subHeaderWrap
          fixedHeader
          highlightOnHover
          pointerOnHover
          customStyles={dataTableStyle}
        />
      </Box>
    </>
  );
};

export default ServiceOrderView;
