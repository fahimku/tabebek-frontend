import { IconButton, MenuItem } from '@mui/material';
import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import ImportFileModel from 'src/components/ui/ImportFileModel';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import DropDown from 'src/components/ui/DropDown';
import { OpeningBalanceApi, serviceOrderExport } from '../config/ServiceOrderApi';
import { getDateFormate } from 'src/constants/helper';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';
import moment from 'moment';
import { t } from 'i18next';

const SOImportDropdown = () => {
  const dispatch = useDispatch();
  const { soFilterObj } = useSelector((state) => state.ServiceOrderSlice);

  const [show, setShow] = useState(null);
  const [importShow, setImportShow] = useState(false);
  const [successData, setSuccessData] = useState({ disabled: true, data: [] });
  const [failedData, setFailedData] = useState({ disabled: true, data: [] });

  const arrToUpload = [
    'From Date',
    'Department',
    'NID or Iqama ID',
    'Healthcare Practitioner',
    'Package',
    'Name',
    'Status',
    'Package price with Tax',
    'Tax',
    'Package Price without Tax',
    'Paid Amount',
    'OutStanding Amount',
    'Sessions',
    'Session Amount',
    'Discount Amount',
    'Availed Sessions',
    'Availed Amount',
    'Balance Sessions',
    'Description',
    'Item Code',
    'Item Name',
    'Service Duration',
    'Mode Of Payment',
    'Cheque/Reference No',
  ];

  const handleClose = () => {
    setSuccessData({ disabled: true, data: [] });
    setFailedData({ disabled: true, data: [] });
    setImportShow(false);
  };

  const handleFileUpload = () => {
    setSuccessData({ disabled: true, data: [] });
    setFailedData({ disabled: true, data: [] });
  };

  const handleSubmitExcelFile = (data, err) => {
    // if (err) {
    //   return;
    // }
    const [, ...bodyData] = data;
    const finalObj =
      bodyData.length > 0 &&
      bodyData?.map(
        ([
          from_date,
          department,
          patient_id,
          doctor_name,
          package_code,
          package_name,
          status,
          package_price_with_tax,
          tax,
          price_without_tax,
          paid_amount,
          outstanding_amount,
          session,
          session_amount,
          discount_amount,
          availed_sessions,
          availed_amount,
          balance_sessions,
          description,
          item_code,
          item_name,
          duration,
          mode_of_payment,
          cheque_reference_no,
        ]) => {
          var paidAmt = parseFloat(paid_amount || 0);
          var pendingAmt = parseFloat(outstanding_amount || 0);
          var paidStatus =
            paidAmt === 0
              ? 'UnPaid'
              : paidAmt > 0 && paidAmt !== pendingAmt
                ? 'Partially Paid'
                : paidAmt === pendingAmt
                  ? 'Paid'
                  : '';

          var soStatus =
            status === 'Completed' || status === 'Partial and Completed' || status === 'Unpaid and Completed'
              ? 'Completed'
              : status === 'Paid' || status === 'Partial' || status === 'Submitted'
                ? 'To Deliver and Bill'
                : status === 'Discontinued'
                  ? 'Closed'
                  : '';
          return {
            from_date: from_date || '',
            department: department || '',
            patient_id: patient_id || '',
            doctor_name: doctor_name || '',
            package_code: package_code || '',
            package_name: package_name || '',
            paid_status: paidStatus || '',
            service_order_status: soStatus || '',
            package_price_with_tax: package_price_with_tax || 0,
            tax: tax || 0,
            price_without_tax: price_without_tax || 0,
            paid_amount: paid_amount || 0,
            outstanding_amount: outstanding_amount || 0,
            session: session || 0,
            session_amount: session_amount || 0,
            discount_amount: discount_amount || 0,
            availed_sessions: availed_sessions || 0,
            availed_amount: availed_amount || 0,
            balance_sessions: balance_sessions || 0,
            description: description || '',
            item_code: item_code || '',
            item_name: item_name || '',
            duration: duration || 0,
            mode_of_payment: mode_of_payment || '',
            cheque_reference_no: cheque_reference_no || '',
          };
        }
      );
    // console.log(finalObj);

    dispatch(
      OpeningBalanceApi({
        balance: finalObj,
      })
    );
    // .unwrap()
    // .then(({ data }) => {
    //   if (data.success) {
    //     if (data?.success_data?.length > 0) {
    //       setSuccessData(() => {
    //         return {
    //           disabled: false,
    //           data: data?.success_data?.map(
    //             ({
    //               from_date,
    //               department,
    //               patient_id,
    //               doctor_name,
    //               package_code,
    //               package_name,
    //               paid_status,
    //               package_price_with_tax,
    //               tax,
    //               price_without_tax,
    //               paid_amount,
    //               outstanding_amount,
    //               session,
    //               session_amount,
    //               discount_amount,
    //               availed_sessions,
    //               availed_amount,
    //               balance_sessions,
    //               description,
    //               item_code,
    //               item_name,
    //               duration,
    //               mode_of_payment,
    //               cheque_reference_no,
    //             }) => [
    //               from_date,
    //               department,
    //               patient_id,
    //               doctor_name,
    //               package_code,
    //               package_name,
    //               paid_status,
    //               package_price_with_tax,
    //               tax,
    //               price_without_tax,
    //               paid_amount,
    //               outstanding_amount,
    //               session,
    //               session_amount,
    //               discount_amount,
    //               availed_sessions,
    //               availed_amount,
    //               balance_sessions,
    //               description,
    //               item_code,
    //               item_name,
    //               duration,
    //               mode_of_payment,
    //               cheque_reference_no,
    //             ]
    //           ),
    //         };
    //       });
    //       fetchList();
    //     }
    //     if (data?.error_data?.length > 0) {
    //       setFailedData(() => {
    //         return {
    //           disabled: false,
    //           data: data?.error_data?.map(
    //             ({
    //               from_date,
    //               department,
    //               patient_id,
    //               doctor_name,
    //               package_code,
    //               package_name,
    //               paid_status,
    //               package_price_with_tax,
    //               tax,
    //               price_without_tax,
    //               paid_amount,
    //               outstanding_amount,
    //               session,
    //               session_amount,
    //               discount_amount,
    //               availed_sessions,
    //               availed_amount,
    //               balance_sessions,
    //               description,
    //               item_code,
    //               item_name,
    //               duration,
    //               mode_of_payment,
    //               cheque_reference_no,
    //             }) => [
    //               from_date,
    //               department,
    //               patient_id,
    //               doctor_name,
    //               package_code,
    //               package_name,
    //               paid_status,
    //               package_price_with_tax,
    //               tax,
    //               price_without_tax,
    //               paid_amount,
    //               outstanding_amount,
    //               session,
    //               session_amount,
    //               discount_amount,
    //               availed_sessions,
    //               availed_amount,
    //               balance_sessions,
    //               description,
    //               item_code,
    //               item_name,
    //               duration,
    //               mode_of_payment,
    //               cheque_reference_no,
    //             ]
    //           ),
    //         };
    //       });
    //     }
    //   }
    // });
  };

  const downloadExcel = async () => {
    var sDate = soFilterObj.start_date ? moment(soFilterObj.start_date).format('DD-MM-YYYY') : '';
    var eDate = soFilterObj.end_date ? moment(soFilterObj.end_date).format('DD-MM-YYYY') : '';
    const body = {
      ...soFilterObj,
      start_date: sDate,
      end_date: eDate,
      patient_id: soFilterObj.patient_id?.id || '',
      staff_id: soFilterObj.staff_id?.id || '',
      created_by_id: soFilterObj.created_by_id?.id || '',
    };

    dispatch(serviceOrderExport(body))
      .unwrap()
      .then(async ({ data }) => {
        // Flatten the array

        const flattenedArray =
          data?.data &&
          data?.data?.length > 0 &&
          data?.data?.reduce((result, row) => {
            // Add speciality to the result array
            const remainQty = row?.quantity - row?.consume_quantity;
            result.push([
              row?.order_number ? `Order - ${row?.order_number || ''}` : `DRFT - ${row?.draft_number || ''}` || '-',
              row?.create_date ? moment(row?.create_date).format("DD-MM-YYYY") : '',
              row?.quantity || '',
              remainQty || 0,
              `${row?.patient_information?.patient_mrn || '-'} - ${row?.patient_information?.first_name || ''} ${row?.patient_information?.family_name || ''} `,
              row?.practitioners[0]?.name || '',
              row?.practitioners[0]?.speciality?.name || '',
              row?.bill_type || '',
              row?.expiry_date ? moment(row?.expiry_date).format('DD-MM-YYYY') : '-',
              row?.so_section ? row?.so_section : 'Single',
              row?.approval?.map((i) => i?.approval_number || '')?.toString() || '-',
              row?.status || '',
            ]);

            return result;
          }, []);

        await handleDownloadXLSX(
          [
            ['No', 'Date', 'Qty', 'Remaining qty', 'Patient', 'Practitioner', 'Speciality', 'Bill Type', 'Exp. Date', "Order Type", 'Approval No.', 'Status'],
            ...(flattenedArray || []),
          ],
          'ServiceOrder'
        );
      });
  };

  return (
    <>
      <IconButton onClick={(e) => setShow(e.currentTarget)}>
        <MoreVertIcon />
      </IconButton>

      {/* three dot dropdown */}
      <DropDown ddlist={[]} control={show} setcontrol={setShow}>
        <MenuItem >{t('Export as pdf')}</MenuItem>
        <MenuItem onClick={() => downloadExcel()}>{t('Export as excel')}</MenuItem>
      </DropDown>
      {importShow && (
        <ImportFileModel
          name="balance"
          type="balance_list"
          downloadFileName={'balanceList'}
          successData={successData}
          failedData={failedData}
          failedFileHeaderArr={arrToUpload}
          successFileHeaderArr={arrToUpload}
          fileHeaderArr={arrToUpload}
          open={importShow}
          close={() => handleClose()}
          onFileUpload={() => handleFileUpload()}
          getRecords={(data, err) => handleSubmitExcelFile(data, err)}
        />
      )}
    </>
  );
};

export default SOImportDropdown;
