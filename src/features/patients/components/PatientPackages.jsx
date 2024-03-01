import { Box, IconButton, TableCell, TableRow } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import MuiPagination from '../../../components/form/MuiPagination';
import MuiTable from '../../../components/ui/MuiTable';
import NoData from '../../../components/ui/NoData';
import { getToday } from '../../../constants/helper';
import { PatientPackagesApi } from '../config/PatientApi';
import DataTable from 'react-data-table-component';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import { fNumber } from 'src/utils/formatNumber';
import SettingsIcon from '@mui/icons-material/Settings';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import moment from 'moment';
// import UcafModal from "../utils/UcafModal";

export const getPkgCode = (row) => {
  var codeArr = [];
  var descArr = [];
  row?.services?.map((i) => {
    if (i?.type === 'Package') {
      codeArr.push(`PKG - ${i?.code}`);
      descArr.push(i?.english_description);
    }
  });
  return {
    codeString: codeArr.toString(),
    descString: descArr.toString(),
  };
};

export const getServiceCode = (row) => {
  var codeArr = [];
  var descArr = [];
  row?.services?.map((i) => {
    if (i?.type === 'Service') {
      codeArr.push(`SER - ${i?.code}`);
      descArr.push(i?.english_description);
    } else {
      i?.services?.length > 0 &&
        i?.services?.map((j) => {
          codeArr.push(`SER - ${j?.code}`);
          descArr.push(j?.english_description);
        });
    }
  });
  return {
    codeString: codeArr.toString(),
    descString: descArr.toString(),
  };
};

export const getPaymentMethods = (row) => {
  var methodArr = [];
  var transIdArr = [];
  row?.service_order_receipts?.map((i) => {
    i?.payment_method?.map((p) => {
      methodArr.push(p?.payment_method);
      transIdArr.push(p?.payment_transaction_id);
    });
  });
  return {
    methodString: methodArr.toString(),
    transIDString: transIdArr.toString(),
  };
};

export const getText = (row) => {
  let tax = 0,
    taxE = 0,
    discountAmount = 0,
    grossAmount = 0,
    pkgPriceWithoutTax = 0;
  row?.services?.forEach((i) => {
    if (i?.type === 'Service') {
      tax += parseFloat(i?.vat);
      taxE += parseFloat(i?.vat_exemption);
      grossAmount += parseFloat(i?.gross_amount);
      discountAmount += parseFloat(i?.discount_amount);
      // console.log(i?.gross_amount);
    } else {
      i?.services?.length > 0 &&
        i?.services?.forEach((j) => {
          tax += parseFloat(j?.vat);
          taxE += parseFloat(j?.vat_exemption);
          grossAmount += parseFloat(j?.gross_amount);
          discountAmount += parseFloat(j?.discount_amount);
        });
    }
  });
  // console.log({
  //   grossAmount,
  //   discountAmount,
  // });
  pkgPriceWithoutTax = grossAmount - discountAmount;
  return { tax, taxE, grossAmount, pkgPriceWithoutTax, discountAmount };
};

const totalReceipt = (row) => {
  var pTotal = 0;
  row?.services?.map((item) => {
    item?.invoice_amount?.map((i) => {
      pTotal += i?.receipt_amount;
    });
  });
  return pTotal;
};

const paidTotalValue = (row) => {
  var pTotal = 0;
  row?.services?.map((item) => {
    item?.invoice_amount?.map((i) => {
      pTotal += i?.receipt_amount;
    });
  });
  pTotal += parseFloat(row?.paid_total);
  return pTotal;
};

const availedAmtCalc = (row) => {
  var availed_amt = 0;
  var availed_sess = parseFloat(row?.consumed_qty || 0) - parseFloat(row?.credit_note_qty || 0);
  row?.services?.map((item) => {
    if (item?.type === 'Service') {
      var singlePrice = parseFloat(item?.net_amount) / parseFloat(item?.quantity);
      availed_amt += availed_sess * singlePrice;
    } else {
      item?.services?.length > 0 &&
        item?.services?.map((innerItem) => {
          var singlePrice = parseFloat(innerItem?.net_amount) / parseFloat(innerItem?.quantity);
          availed_amt += availed_sess * singlePrice || 0;
        });
    }
  });
  return {
    availed_amt,
  };
};

//Availed Amount with Tax
export const withTaxCalc = (row) => {
  var availed_amt = 0;
  var balance_amt = 0;
  var amtnew = '';
  row?.services?.map((item) => {
    if (item?.type === 'Service') {
      var singlePrice = parseFloat(item?.net_amount) / parseFloat(item?.quantity);
      availed_amt += (parseFloat(item?.invoice_qty) - parseFloat(item?.credit_note_qty || 0)) * singlePrice;
    } else {
      item?.services?.length > 0 &&
        item?.services?.map((innerItem) => {
          var singlePrice = parseFloat(innerItem?.net_amount) / parseFloat(innerItem?.quantity);
          availed_amt +=
            (parseFloat(innerItem?.invoice_qty) - parseFloat(innerItem?.credit_note_qty || 0)) * singlePrice;
        });
    }
  });
  balance_amt = parseFloat(row?.grand_total) - availed_amt;
  var pValue = paidTotalValue(row);
  if (pValue >= availed_amt) {
    var pAmt = pValue - availed_amt;
    amtnew = pAmt > 0 ? `(${fNumber(pAmt)})` : '-';
  } else {
    var pAmt = parseFloat(availed_amt) - pValue;
    amtnew = pAmt > 0 ? `${fNumber(pAmt)}` : '-';
  }
  return {
    availed_amt,
    balance_amt,
    amtnew,
  };
};

//Availed Amount with Tax
// export const withTaxCalc = (row) => {
//   var availed_amt = 0;
//   var balance_amt = 0;
//   row?.services?.map((item) => {
//     if (item?.type === 'Service') {
//       var singlePrice = parseFloat(item?.net_amount) / parseFloat(item?.quantity);
//       availed_amt += parseFloat(item?.consume_quantity) * singlePrice;
//     } else {
//       item?.services?.length > 0 &&
//         item?.services?.map((innerItem) => {
//           var singlePrice = parseFloat(innerItem?.net_amount) / parseFloat(innerItem?.quantity);
//           availed_amt += parseFloat(innerItem?.consume_quantity) * singlePrice || 0;
//         });
//     }
//   });
//   balance_amt = parseFloat(row?.grand_total) - availed_amt;
//   return {
//     availed_amt,
//     balance_amt,
//   };
// };

//Availed Amount without Tax
export const withOutTaxCalc = (row) => {
  var availed_amt = 0;
  var balance_amt = 0;
  var grossTotal = 0;
  row?.services?.map((item) => {
    if (item?.type === 'Service') {
      grossTotal += parseFloat(item?.gross_amount);
      var singlePrice = parseFloat(item?.gross_amount) / parseFloat(item?.quantity);
      availed_amt += parseFloat(item?.consume_quantity) * singlePrice;
    } else {
      item?.services?.length > 0 &&
        item?.services?.map((innerItem) => {
          grossTotal += parseFloat(innerItem?.gross_amount);
          var singlePrice = parseFloat(innerItem?.gross_amount) / parseFloat(innerItem?.quantity);
          availed_amt += parseFloat(innerItem?.consume_quantity) * singlePrice || 0;
        });
    }
  });
  //all gross plus  --parseFloat(row?.grand_total)
  balance_amt = grossTotal - availed_amt;
  return {
    availed_amt,
    balance_amt,
  };
};

const outstandingCalc = (row) => {
  var pTotal = 0;
  row?.services?.map((item) => {
    item?.invoice_amount?.map((i) => {
      pTotal += i?.receipt_amount;
    });
  });
  // pTotal += parseFloat(row?.paid_total);
  var value1 = parseFloat(row?.pending_total || 0) - pTotal;

  return pTotal >= parseFloat(row?.pending_total || 0) ? 0 : fNumber(value1);
};

const PatientPackages = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { control, watch } = useForm({
    defaultValues: {
      start_date: getToday(),
      end_date: getToday(),
    },
  });
  const { patientPackagesList } = useSelector((state) => state.PatientSlice);
  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);
  const [open, setOpen] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([]);

  const body = {
    patient_id: id,
    start_point: page1,
    limit: rowsPerPage1,
    start_date: '',
    end_date: '',
    search: '',
    package_type: '',
  };

  useEffect(() => {
    dispatch(PatientPackagesApi(body));
  }, [page1, rowsPerPage1]);

  const handleFilter = () => {
    // const body = {
    //   patient_id: id,
    //   start_date:
    //     getDateFormate(watch("start_date")) || getDateFormate(getToday()),
    //   end_date: getDateFormate(watch("end_date")) || getDateFormate(getToday()),
    // };
    // dispatch(PatientFinantialInfo(body));
  };

  const tableColums = [
    {
      name: 'From Date',
      sortable: false,
      omit: false,
      selector: (row) => moment(row?.create_date).format('DD-MM-YYYY') || '-',
    },
    {
      name: 'Practitioner',
      sortable: false,
      omit: false,
      minWidth: '170px',
      cell: (row) => <CustomTableCell value={row?.staff_information?.name} />,
      selector: (row) => row?.staff_information?.name || '-',
    },
    {
      name: 'Department',
      sortable: false,
      omit: false,
      minWidth: '170px',
      cell: (row) => <CustomTableCell value={row?.speciality_information?.name} />,
      selector: (row) => row?.speciality_information?.name || '-',
    },
    {
      name: 'Package code',
      sortable: false,
      omit: false,
      minWidth: '150px',
      cell: (row) => <CustomTableCell value={getPkgCode(row)?.codeString} />,
      selector: (row) => getPkgCode(row)?.codeString || '-',
    },
    {
      name: 'Description',
      sortable: false,
      omit: false,
      minWidth: '150px',
      selector: (row) => getPkgCode(row)?.descString,
      cell: (row) => <CustomTableCell value={getPkgCode(row)?.descString} />,
    },
    {
      name: 'Service Code',
      sortable: false,
      omit: false,
      minWidth: '150px',
      selector: (row) => getServiceCode(row)?.codeString,
    },
    {
      name: 'Description',
      sortable: false,
      minWidth: '180px',
      omit: false,
      selector: (row) => getServiceCode(row)?.descString,
      cell: (row) => <CustomTableCell value={getServiceCode(row)?.descString} />,
    },
    {
      name: 'Sessions',
      sortable: false,
      omit: false,
      minWidth: '150px',
      selector: (row) => row?.quantity || '-',
    },
    {
      name: 'Session Amount',
      sortable: false,
      omit: false,
      minWidth: '160px',
      selector: (row) => getText(row).grossAmount,
    },
    {
      name: 'Discount Amount',
      sortable: false,
      omit: false,
      minWidth: '160px',
      selector: (row) => getText(row).discountAmount,
    },
    {
      name: 'Package price without tax',
      sortable: false,
      omit: false,
      minWidth: '200px',
      selector: (row) => fNumber(getText(row).pkgPriceWithoutTax),
    },
    {
      name: 'Tax',
      sortable: false,
      omit: false,
      minWidth: '120px',
      selector: (row) => fNumber(getText(row).tax),
    },
    {
      name: 'Tax exemption',
      sortable: false,
      omit: false,
      selector: (row) => fNumber(getText(row).taxE),
      minWidth: '160px',
    },
    {
      name: 'Package price with tax',
      sortable: false,
      omit: false,
      minWidth: '200px',
      selector: (row) => fNumber(row?.grand_total) || '-',
    },
    {
      name: 'Availed Sessions',
      sortable: false,
      omit: false,
      minWidth: '160px',
      selector: (row) => row?.consumed_qty || 0,
    },
    {
      name: 'Availed Amount',
      sortable: false,
      omit: false,
      minWidth: '180px',
      selector: (row) => fNumber(availedAmtCalc(row).availed_amt) || '-',
    },
    {
      name: 'Availed amount without Tax',
      sortable: false,
      omit: false,
      minWidth: '220px',
      selector: (row) => fNumber(withOutTaxCalc(row).availed_amt) || '-', // do
    },
    {
      name: 'Availed amount with Tax',
      minWidth: '220px',
      sortable: false,
      omit: false,
      selector: (row) => fNumber(withTaxCalc(row).availed_amt) || '-',
    },
    {
      name: 'Balance Sessions',
      sortable: false,
      omit: false,
      minWidth: '180px',
      selector: (row) => parseFloat(row?.quantity || 0) - parseFloat(row?.consumed_qty || 0),
    },
    {
      name: 'Balance Amount',
      sortable: false,
      omit: false,
      minWidth: '180px',
      selector: (row) => fNumber(withTaxCalc(row).balance_amt) || '-',
    },
    {
      name: 'Package balance amount without tax',
      sortable: false,
      omit: false,
      minWidth: '280px',
      selector: (row) => fNumber(withOutTaxCalc(row).balance_amt) || '-', //do
    },
    {
      name: 'Package balance amount with tax',
      sortable: false,
      omit: false,
      minWidth: '280px',
      selector: (row) => fNumber(withTaxCalc(row).balance_amt) || '-',
    },
    {
      name: 'Paid amount',
      sortable: false,
      omit: false,
      minWidth: '150px',
      selector: (row) => fNumber(row?.paid_total),
    },
    {
      name: 'Patient Receipt Amount',
      sortable: false,
      omit: false,
      minWidth: '200px',
      selector: (row) => totalReceipt(row) || '-',
      // selector: (row) => patientBalanceCalc(row) || '-',
    },
    {
      name: 'OutStanding amount',
      sortable: false,
      omit: false,
      minWidth: '170px',
      selector: (row) => outstandingCalc(row),
    },
    {
      name: 'Patient balance',
      sortable: false,
      omit: false,
      minWidth: '160px',
      selector: (row) => row?.pending_total || '-',
    },
    {
      name: 'Mode Of Payment',
      sortable: false,
      omit: false,
      minWidth: '180px',
      cell: (row) => <CustomTableCell value={getPaymentMethods(row)?.methodString} />,
      selector: (row) => getPaymentMethods(row)?.methodString || '-',
    },
    {
      name: 'Cheque/Reference No',
      sortable: false,
      omit: false,
      minWidth: '200px',
      cell: (row) => <CustomTableCell value={getPaymentMethods(row)?.transIDString} />,
      selector: (row) => getPaymentMethods(row)?.transIDString || '-',
    },
    {
      name: 'Status',
      sortable: false,
      omit: false,
      minWidth: '150px',
      cell: (row) => <CustomTableCell value={row?.paid_status} />,
      selector: (row) => row?.paid_status || '-',
    },
    {
      name: (
        <>
          <IconButton
            onClick={() => {
              setOpen(!open);
            }}
          >
            <SettingsIcon />
          </IconButton>
        </>
      ),
      cell: (row, index) => <></>,
      allowOverflow: true,
      button: true,
    },
  ];

  const visibleColumns = tableColums.filter((column) => !omittedColumns?.includes(column?.name));
  const handleCheckboxChange = (columnName) => {
    // Toggle the visibility of the column
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };

  return (
    <>
      <Box mt={3}>
        <DataTable
          title={''}
          columns={visibleColumns}
          // columns={tableColums}
          data={patientPackagesList?.data}
          pagination
          paginationComponent={CustomTablePagination}
          // progressPending={loading}
          progressComponent={<LinearIndeterminate />}
          paginationServer
          // paginationTotalRows={totalRows}
          // onChangeRowsPerPage={handlePerRowsChange}
          // onChangePage={handlePageChange}
          direction="auto"
          fixedHeaderScrollHeight="75vh"
          responsive
          subHeaderAlign="right"
          subHeaderWrap
          fixedHeader
          highlightOnHover
          pointerOnHover
          customStyles={customStyles}
        />
        <DataTableSettingModal
          open={open}
          close={() => setOpen(false)}
          tableColums={tableColums}
          omittedColumns={omittedColumns}
          preDisabled={['From Date']}
          handleCheckboxChange={handleCheckboxChange}
        />

        {/* {patientPackagesList?.total_rows !== 0 ? (
          <>
            <MuiTable headlist={Titles}>
              {patientPackagesList?.data?.map((item, index) => (
                <TableRow key={item?.id}>
                  <TableCell>{item?.purchased_date}</TableCell>
                  <TableCell>{item?.invoice_number}</TableCell>
                  <TableCell>{item?.service_code}</TableCell>
                  <TableCell>{item?.quantity}</TableCell>
                  <TableCell>{item?.consumed_qty}</TableCell>
                  <TableCell>{item?.next_appointment_date}</TableCell>
                  <TableCell>{item?.last_appointment_date}</TableCell>
                  <TableCell></TableCell>
                </TableRow>
              ))}
            </MuiTable>
            <MuiPagination
              page={page1}
              rowsPerPage={rowsPerPage1}
              setPage={setPage1}
              setRowsPerPage={setRowsPerPage1}
              label={t('packages per page')}
              count={patientPackagesList?.total_rows}
            />
          </>
        ) : (
          <NoData value={t('packages')} />
        )} */}
      </Box>
    </>
  );
};

export default PatientPackages;

const Titles = [
  'date',
  'invoice no.',
  'service/package',
  'qty',
  'consumed qty',
  'next appt. date',
  'last appt. date',
  'action',
];
