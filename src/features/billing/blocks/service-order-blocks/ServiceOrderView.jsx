import React, { useState } from 'react';
import { MenuItem, Skeleton, TableCell, TableRow } from '@mui/material';
import { t } from 'i18next';
import { useDispatch } from 'react-redux';
import MuiDialog from 'src/components/form/MuiDialog';
import MuiTable from 'src/components/ui/MuiTable';
import NoData from 'src/components/ui/NoData';
import { GetSingleBillingAppointment } from '../../config/BillingApi';
import ServiceDeleteDialoag from './ServiceDeleteDialoag';

const skeletonView = (
  <>
    <Skeleton variant="text" sx={{ fontSize: '2.5rem' }} />
    <Skeleton variant="text" sx={{ fontSize: '2.5rem' }} />
    <Skeleton variant="text" sx={{ fontSize: '2.5rem' }} />
  </>
);

const ServiceOrderView = ({ selectedItemId, fetchList }) => {
  const dispatch = useDispatch();

  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [serviceList, setServiceList] = useState([]);
  // console.log(selectedItem);

  const handleViewServices = () => {
    setLoading(true);
    setShow(true);
    dispatch(
      GetSingleBillingAppointment({
        appointment_id: selectedItemId,
      })
    )
      .unwrap()
      .then(({ data: { data } }) => {
        setServiceList(data);
        setLoading(false);
      });
  };

  const handleClose = () => {
    setShow(false);
  };

  return (
    <>
      <MenuItem onClick={() => handleViewServices()}>View</MenuItem>
      <MuiDialog close={() => handleClose()} open={show} title={t('services')} size="md">
        {loading ? (
          skeletonView
        ) : serviceList?.length !== 0 ? (
          <>
            <MuiTable headlist={Titles}>
              {serviceList?.map((item) => (
                <TableRow key={item?.id}>
                  <TableCell>{item?.service_code}</TableCell>
                  <TableCell>{item?.service_description_english}</TableCell>
                  <TableCell>{item?.quantity}</TableCell>
                  <TableCell>{item?.price}</TableCell>
                  <TableCell>{Number(item?.quantity) * Number(item?.price)}</TableCell>
                  <TableCell align="center">
                    <ServiceDeleteDialoag
                      serviceid={item?.id}
                      aptid={selectedItemId}
                      setServiceList={setServiceList}
                      fetchList={fetchList}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </MuiTable>
          </>
        ) : (
          <NoData value={t('services')} />
        )}
      </MuiDialog>
    </>
  );
};

export default ServiceOrderView;

const Titles = ['service code', 'description', 'quantity', 'price', 'net price', 'action'];

{
  /* <MuiTable headlist={Titles}>
        {serviceList?.map((item) => (
          <TableRow key={item?.id}>
            <TableCell>{item?.service_code}</TableCell>
            <TableCell>{item?.service_description_english}</TableCell>
            <TableCell>{item?.quantity}</TableCell>
            <TableCell>{item?.price}</TableCell>
            <TableCell>{Number(item?.quantity) * Number(item?.price)}</TableCell>
            <TableCell align="center">
              <DeleteReasonModal serviceid={item?.id} aptid={selectedItem?.id} setServiceList={setServiceList} />
            </TableCell>
          </TableRow>
        ))}
      </MuiTable> */
}
