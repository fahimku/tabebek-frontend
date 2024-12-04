import { MoreVert } from "@mui/icons-material";
import { IconButton, MenuItem } from "@mui/material";
import { useState } from "react";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux"
import DropDown from 'src/components/ui/DropDown';
const SSOImportDropdown = () => {
    const dispatch = useDispatch();
    const { ssoFilterObj } = useSelector((state) => state.SalesOrderSlice);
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
            OpeningSalesBalanceApi({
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
    return (
        <>
            <IconButton onClick={(e) => setShow(e.currentTarget)}>
                <MoreVert />
            </IconButton>
            <DropDown ddlist={[]} control={show} setcontrol={setShow}>
                <MenuItem onClick={() => setImportShow(true)}>{t('import')}</MenuItem>
                <MenuItem onClick={() => downloadExcel()}>{t('export')}</MenuItem>
            </DropDown>
        </>
    )
}

export default SSOImportDropdown