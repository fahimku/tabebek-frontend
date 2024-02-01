import { Avatar, Box, Grid, Table, TableBody, TableCell, TableHead, TableRow, Typography } from '@mui/material';
import * as React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useReactToPrint } from 'react-to-print';
import PrintIcon from '@mui/icons-material/Print';
import MuiIcon from 'src/components/ui/MuiIcon';
import { ViewBulkAppointment } from '../config/BulkAppointmentApi';
import { CreateInvoiceBox } from '../../../../billing/styles';
// import { logoname } from 'src/constants/images';
import { getDateFormate, getToday } from 'src/constants/helper';

let currentDay = new Date().toLocaleString('en-US', {
  timeZone: 'America/New_York',
});

const BulkPrintAble = ({ bulkId }) => {
  const dispatch = useDispatch();
  const { singleCompletedBulk } = useSelector((state) => state.BulkAppointmentSlice);
  // console.log(singleCompletedBulk);

  const bulkRef = React.useRef(null);
  const onBeforeGetContentResolve = React.useRef(null);

  const [loading, setLoading] = React.useState(false);

  const handleAfterPrint = React.useCallback(() => {
    console.log('`onAfterPrint` called');
  }, []);

  const handleBeforePrint = React.useCallback(() => {
    console.log('`onBeforePrint` called');
  }, []);

  const handleOnBeforeGetContent = React.useCallback(() => {
    console.log('`onBeforeGetContent` called');
    setLoading(true);

    return new Promise((resolve) => {
      onBeforeGetContentResolve.current = resolve;

      setTimeout(() => {
        setLoading(false);
        resolve();
      }, 2000);
    });
  }, [setLoading]);

  const reactToPrintContent = React.useCallback(() => {
    return bulkRef.current;
  }, [bulkRef.current]);

  React.useEffect(() => {
    if (typeof onBeforeGetContentResolve.current === 'function') {
      onBeforeGetContentResolve.current();
    }
  }, [onBeforeGetContentResolve.current]);

  const handleBulkPrint = useReactToPrint({
    content: reactToPrintContent,
    documentTitle: 'AwesomeFileName',
    onBeforeGetContent: handleOnBeforeGetContent,
    onBeforePrint: handleBeforePrint,
    onAfterPrint: handleAfterPrint,
    removeAfterPrint: true,
  });

  return (
    <>
      <MuiIcon
        statusImage={
          <PrintIcon
            onClick={() => {
              dispatch(ViewBulkAppointment(bulkId)).then(() => {
                handleBulkPrint();
              });
            }}
          />
        }
      />
      <Box
        sx={{
          display: 'none',
        }}
      >
        <CreateInvoiceBox ref={bulkRef}>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
            }}
          >
            <Typography
              sx={{
                fontSize: '12px',
              }}
            >
              {currentDay}
            </Typography>
            <Avatar
              src={singleCompletedBulk?.business_unit_information?.image}
              sx={{
                width: '3rem',
                height: '3rem',
                border: '2px solid #f6f6f6',
              }}
            />
          </Box>
          <Grid container>
            <Grid item xs={12} className="boxStyle">
              <Grid container spacing={1}>
                <Grid item xs={3} className="invoiceTitle">
                  MRN / رقم الملف :
                </Grid>
                <Grid item xs={3} className="invoiceValue">
                  {singleCompletedBulk?.patient_mrn}
                </Grid>
                <Grid item xs={3} className="invoiceTitle">
                  Patient Name / اسم:
                </Grid>
                <Grid item xs={3} className="invoiceValue">
                  {singleCompletedBulk?.name}
                </Grid>
                <Grid item xs={3} className="invoiceTitle">
                  Date / تاريخ :
                </Grid>
                <Grid item xs={3} className="invoiceValue">
                  {getDateFormate(getToday())}
                </Grid>
                <Grid item xs={3} className="invoiceTitle">
                  sub speciality:
                </Grid>
                <Grid item xs={3} className="invoiceValue">
                  {singleCompletedBulk?.sub_specialty_id?.name}
                </Grid>
              </Grid>
            </Grid>
            <Grid item xs={12} className="boxStyle">
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Sr. No. </TableCell>
                    <TableCell>Scheduled Date & Time </TableCell>
                    <TableCell>Doctor</TableCell>
                    <TableCell>Status</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {singleCompletedBulk?.bulkApppoinent?.map((item, index) => (
                    <TableRow key={item?.id}>
                      <TableCell>{index + 1}</TableCell>
                      <TableCell>{`${item?.date} & ${item?.start_time}-${item?.end_time}` || '-'}</TableCell>
                      <TableCell>{item?.practitioner_name || '-'}</TableCell>
                      <TableCell>{item?.status || '-'}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Grid>
          </Grid>
        </CreateInvoiceBox>
      </Box>
    </>
  );
};

export default BulkPrintAble;
