import React, { useCallback, useEffect, useState } from 'react';
import { Box } from '@mui/material';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';
import { getDateFormate } from 'src/constants/helper';
import { StyledActivityComment, StyledTimeLine } from 'src/services/shared/sharedStyle';

const PatientFinInfoNestedTable = ({ selectedItem }) => {
  const SOReceipt = () => {
    return (
      <>
        {selectedItem?.service_order_receipts?.map((item) => {
          //   var userName = `${item?.user_information?.name}: `;
          //   var msg = item?.message ? `${item?.message}, ` : '';
          //   var logDate = `${item?.process_date ? getDateFormate(new Date(item?.process_date)) : ''}, `;
          //   var logTime = `${item?.process_date ? new Date(item?.process_date).toLocaleTimeString() : ''}.`;
          var logString = `Service Order No. ${item?.order_number || ''} Paid Amount:  ${item?.paid_amount || 0}`;

          return (
            <>
              <TimelineItem key={item?.id}>
                <TimelineSeparator>
                  <TimelineDot variant="outlined" color="primary" />
                  <TimelineConnector />
                </TimelineSeparator>
                <TimelineContent>{logString}</TimelineContent>
              </TimelineItem>
            </>
          );
        })}
      </>
    );
  };

  const InvReceipt = () => {
    return (
      <>
        {selectedItem?.invoice_receipt?.map((item) => {
          var pAmount = Number(item?.paid_amount || 0) + Number(item?.advance_amount || 0);
          var advanceAmt =
            Number(item?.advance_amount || 0) > 0 ? ` Advance Settled: ${item?.advance_amount || 0}` : '';
          var logString = `Receipt No. ${item?.code || ''} Paid Amount: ${pAmount || 0}, ${advanceAmt}`;

          return (
            <>
              <TimelineItem key={item?.id}>
                <TimelineSeparator>
                  <TimelineDot variant="outlined" color="primary" />
                  <TimelineConnector />
                </TimelineSeparator>
                <TimelineContent>{logString}</TimelineContent>
              </TimelineItem>
            </>
          );
        })}
      </>
    );
  };

  const PayReceipt = () => {
    return (
      <>
        {selectedItem?.pay_receipt?.map((item) => {
          //   var userName = `${item?.user_information?.name}: `;
          //   var msg = item?.message ? `${item?.message}, ` : '';
          //   var logDate = `${item?.process_date ? getDateFormate(new Date(item?.process_date)) : ''}, `;
          //   var logTime = `${item?.process_date ? new Date(item?.process_date).toLocaleTimeString() : ''}.`;
          var logString = `Payment No. ${item?.code || ''} Refund Amount:  ${item?.paid_amount || 0}`;

          return (
            <>
              <TimelineItem key={item?.id}>
                <TimelineSeparator>
                  <TimelineDot variant="outlined" color="primary" />
                  <TimelineConnector />
                </TimelineSeparator>
                <TimelineContent>{logString}</TimelineContent>
              </TimelineItem>
            </>
          );
        })}
      </>
    );
  };

  const AdvanceSettleTo = () => {
    return (
      <>
        {selectedItem?.advance_settle_to?.map((item) => {
          var logString = '';
          if (item?.to_section === 'Invoice') {
            var logDate = `${item?.section_information?.create_date ? getDateFormate(new Date(item?.section_information?.create_date)) : ''}, `;
            var logTime = `${item?.section_information?.create_date ? new Date(item?.section_information?.create_date).toLocaleTimeString() : ''}.`;
            logString = `Invoice No. ${item?.section_information?.code || ''} Paid Amount:  ${item?.amount || 0} at ${logDate} ${logTime}`;
          } else if (item?.to_section === 'Receipt') {
            var logDate = `${item?.section_information?.create_date ? getDateFormate(new Date(item?.section_information?.create_date)) : ''}, `;
            var logTime = `${item?.section_information?.create_date ? new Date(item?.section_information?.create_date).toLocaleTimeString() : ''}.`;
            logString = `Receipt No. ${item?.section_information?.code || ''} Paid Amount:  ${item?.amount || 0} at ${logDate} ${logTime}`;
          } else if (item?.to_section === 'Service Order' || item?.to_section === 'Service Order Amount') {
            var logDate = `${item?.section_information?.create_date ? getDateFormate(new Date(item?.section_information?.create_date)) : ''}, `;
            var logTime = `${item?.section_information?.create_date ? new Date(item?.section_information?.create_date).toLocaleTimeString() : ''}.`;
            logString = `Service Order No. ${item?.section_information?.code || ''} Paid Amount:  ${item?.amount || 0} at ${logDate} ${logTime}`;
          }

          return (
            <>
              <TimelineItem key={item?.id}>
                <TimelineSeparator>
                  <TimelineDot variant="outlined" color="primary" />
                  <TimelineConnector />
                </TimelineSeparator>
                <TimelineContent>{logString}</TimelineContent>
              </TimelineItem>
            </>
          );
        })}
      </>
    );
  };

  const AdvanceSettleFrom = () => {
    return (
      <>
        {selectedItem?.advance_settle_from?.map((item) => {
          var logString = '';
          var linkedObj = item?.connection;
          if (item?.from_section === 'Service Order' || item?.from_section === 'Service Order Amount') {
            var logDate = `${linkedObj?.create_date ? getDateFormate(new Date(linkedObj?.create_date)) : ''}, `;
            var logTime = `${linkedObj?.create_date ? new Date(linkedObj?.create_date).toLocaleTimeString() : ''}.`;
            logString = `Order No. ${linkedObj?.service_order_information?.order_number || ''} / Receipt No. ${linkedObj?.receipt_information?.receipt_number || ''}, Paid Amount:  ${item?.amount || 0} at ${logDate} ${logTime}`;
          } else if (item?.from_section === 'Credit Note') {
            var logDate = `${linkedObj?.create_date ? getDateFormate(new Date(linkedObj?.create_date)) : ''}, `;
            var logTime = `${linkedObj?.create_date ? new Date(linkedObj?.create_date).toLocaleTimeString() : ''}.`;
            logString = `Credit Note No. ${linkedObj?.credit_note_information?.invoice_number || linkedObj?.credit_note_information?.invoice_number || ''} Paid Amount:  ${item?.amount || 0} at ${logDate} ${logTime}`;
          } else if (item?.from_section === 'Unallocated Amount') {
            var logDate = `${linkedObj?.create_date ? getDateFormate(new Date(linkedObj?.create_date)) : ''}, `;
            var logTime = `${linkedObj?.create_date ? new Date(linkedObj?.create_date).toLocaleTimeString() : ''}.`;
            logString = `Receipt No. ${linkedObj?.receipt_information?.receipt_number || ''} Paid Amount:  ${item?.amount || 0} at ${logDate} ${logTime}`;
          } else if (item?.from_section === 'Transfer Balance') {
            const rValue = linkedObj?.transfer_balance_information[0];
            const pName = `${rValue?.patient_mrn || ''} - ${rValue?.first_name || ''} ${rValue?.middle_name || ''} ${rValue?.family_name || ''}`;
            var logDate = `${linkedObj?.create_date ? getDateFormate(new Date(linkedObj?.create_date)) : ''}, `;
            var logTime = `${linkedObj?.create_date ? new Date(linkedObj?.create_date).toLocaleTimeString() : ''}.`;
            logString = `Balance Transfer from ${pName || ''}, Amount:  ${item?.amount || 0} at ${logDate} ${logTime}`;
          } else if (item?.from_section === 'Opening Balance') {
            var logDate = `${linkedObj?.create_date ? getDateFormate(new Date(linkedObj?.create_date)) : ''}, `;
            var logTime = `${linkedObj?.create_date ? new Date(linkedObj?.create_date).toLocaleTimeString() : ''}.`;
            logString = `Opening Balance: ${linkedObj?.opening_balance_information?.opening_balance_description || ''}, Amount:  ${item?.amount || 0} at ${logDate} ${logTime}`;
          } else if (item?.from_section === 'Receipt') {
            var logDate = `${linkedObj?.create_date ? getDateFormate(new Date(linkedObj?.create_date)) : ''}, `;
            var logTime = `${linkedObj?.create_date ? new Date(linkedObj?.create_date).toLocaleTimeString() : ''}.`;
            logString = `Receipt No. ${linkedObj?.receipt_information?.receipt_number || ''}, Amount:  ${item?.amount || 0} at ${logDate} ${logTime}`;
          } else if (item?.from_section === 'Service Order Advance Amount') {
            var logDate = `${linkedObj?.create_date ? getDateFormate(new Date(linkedObj?.create_date)) : ''}, `;
            var logTime = `${linkedObj?.create_date ? new Date(linkedObj?.create_date).toLocaleTimeString() : ''}.`;
            logString = `Order No. ${linkedObj?.service_order_information?.order_number || ''} Paid Amount:  ${item?.amount || 0} at ${logDate} ${logTime}`;
          }

          return (
            <>
              <TimelineItem key={item?.id}>
                <TimelineSeparator>
                  <TimelineDot variant="outlined" color="primary" />
                  <TimelineConnector />
                </TimelineSeparator>
                <TimelineContent>{logString}</TimelineContent>
              </TimelineItem>
            </>
          );
        })}
      </>
    );
  };

  const ReceiveAmountSection = () => {
    var logString = '';
    const pName = `${selectedItem?.patient_mrn || ''} - ${selectedItem?.first_name || ''} ${selectedItem?.middle_name || ''} ${selectedItem?.family_name || ''}`;
    var logDate = `${selectedItem.create_date ? getDateFormate(new Date(selectedItem.create_date)) : ''}, `;
    var logTime = `${selectedItem.create_date ? new Date(selectedItem.create_date).toLocaleTimeString() : ''}.`;
    logString = `Balance Transfer from ${pName || ''}, Amount:  ${selectedItem?.amount || 0} at ${logDate} ${logTime}`;
    return (
      <>
        <TimelineItem>
          <TimelineSeparator>
            <TimelineDot variant="outlined" color="primary" />
            <TimelineConnector />
          </TimelineSeparator>
          <TimelineContent>{logString}</TimelineContent>
        </TimelineItem>
      </>
    );
  };

  return (
    <>
      <Box
        sx={{
          padding: '1rem',
          borderBottom: '1px solid #eee',
        }}
      >
        <StyledTimeLine>
          {selectedItem?.service_order_receipts?.length > 0 && <SOReceipt />}
          {selectedItem?.invoice_receipt?.length > 0 && <InvReceipt />}
          {selectedItem?.pay_receipt?.length > 0 && <PayReceipt />}
          {selectedItem?.advance_settle_to?.length > 0 && <AdvanceSettleTo />}
          {selectedItem?.advance_settle_from?.length > 0 && <AdvanceSettleFrom />}
          {selectedItem?.transaction_type === 'Receive Amount' && <ReceiveAmountSection />}
        </StyledTimeLine>
      </Box>
    </>
  );
};

export default PatientFinInfoNestedTable;
