import { IconButton } from '@mui/material';
import moment from 'moment';
import React, { useState } from 'react';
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
import { getFixedAmount } from 'src/constants/helper';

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
  pkgPriceWithoutTax = grossAmount - discountAmount;
  return { tax, taxE, grossAmount, pkgPriceWithoutTax, discountAmount };
};

const totalPaid = (row) => {
  var pTotal = 0;
  row?.services?.map((item) => {
    item?.invoice_amount?.map((i) => {
      pTotal += i?.receipt_amount;
    });
  });
  pTotal += parseFloat(row?.paid_total);
  return pTotal;
};

//Availed Amount with Tax
export const withTaxCalc = (row) => {
  var availed_amt = 0;
  var balance_amt = 0;
  var amtnew = '';
  var pTotal = totalPaid(row);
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
  balance_amt = parseFloat(row?.grand_total) - availed_amt;
  console.log(pTotal, availed_amt);
  if (pTotal >= availed_amt) {
    var pAmt = pTotal - availed_amt;
    amtnew = pAmt > 0 ? `(${fNumber(pAmt)})` : '-';
  } else {
    var pAmt = getFixedAmount(availed_amt) - pTotal;
    amtnew = pAmt > 0 ? `${fNumber(pAmt)}` : '-';
  }
  return {
    availed_amt,
    balance_amt,
    amtnew,
  };
};

//Availed Amount without Tax
export const withOutTaxCalc = (row) => {
  var availed_amt = 0;
  var balance_amt = 0;
  var grossTotal = 0;
  var availed_sess = parseFloat(row?.consumed_qty || 0) - parseFloat(row?.credit_note_qty || 0);
  row?.services?.map((item) => {
    if (item?.type === 'Service') {
      grossTotal += parseFloat(item?.gross_amount);
      var singlePrice = parseFloat(item?.gross_amount) / parseFloat(item?.quantity);
      availed_amt += availed_sess * singlePrice;
    } else {
      item?.services?.length > 0 &&
        item?.services?.map((innerItem) => {
          grossTotal += parseFloat(innerItem?.gross_amount);
          var singlePrice = parseFloat(innerItem?.gross_amount) / parseFloat(innerItem?.quantity);
          availed_amt += availed_sess * singlePrice || 0;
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

export const patientBalanceCalc = (row) => {};

const PackageAssignmentTable = ({ tableData, filters, loading, totalRows, handlePerRowsChange, handlePageChange }) => {
  const [open, setOpen] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([]);

  const tableColums = [
    {
      name: 'From Date',
      sortable: false,
      omit: false,
      selector: (row) => moment(row?.create_date).format('DD-MM-YYYY') || '-',
    },
    {
      name: 'Patient Name',
      sortable: false,
      omit: false,
      minWidth: '150px',
      cell: (row) => <CustomTableCell value={`${row?.first_name} ${row?.middle_name} ${row?.family_name}`} />,
    },
    {
      name: 'MRN',
      sortable: false,
      omit: false,
      minWidth: '100px',
      selector: (row) => row?.patient_mrn || '-',
    },
    {
      name: 'Reference',
      sortable: false,
      omit: false,
      minWidth: '120px',
      selector: (row) => row?.patient_reference || '-',
    },
    {
      name: 'ID / Iqama',
      sortable: false,
      omit: false,
      minWidth: '150px',
      selector: (row) => row?.iqama_id_no || '-',
    },
    {
      name: 'Nationality',
      sortable: false,
      omit: false,
      minWidth: '150px',
      selector: (row) => row?.country_name || '-',
    },
    {
      name: 'Practitioner',
      sortable: false,
      omit: false,
      minWidth: '170px',
      cell: (row) => <CustomTableCell value={row?.practitioner_name} />,
      selector: (row) => row?.practitioner_name || '-',
    },
    {
      name: 'Department',
      sortable: false,
      omit: false,
      minWidth: '170px',
      cell: (row) => <CustomTableCell value={row?.speciality_name} />,
      selector: (row) => row?.speciality_name || '-',
    },
    {
      name: 'Package Code',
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
      cell: (row) => <CustomTableCell value={getServiceCode(row)?.codeString} />,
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
      name: 'Package Price Without Tax',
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
      name: 'Tax Exemption',
      sortable: false,
      omit: false,
      selector: (row) => fNumber(getText(row).taxE),
      minWidth: '160px',
    },
    {
      name: 'Package Price With Tax',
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
      selector: (row) => parseFloat(row?.consumed_qty) - parseFloat(row?.credit_note_qty) || 0,
    },
    {
      name: 'Availed Amount',
      sortable: false,
      omit: false,
      minWidth: '180px',
      selector: (row) => fNumber(withTaxCalc(row).availed_amt) || '-',
    },
    {
      name: 'Availed Amount Without Tax',
      sortable: false,
      omit: false,
      minWidth: '220px',
      selector: (row) => fNumber(withOutTaxCalc(row).availed_amt) || '-', // do
    },
    {
      name: 'Availed Amount With Tax',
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
      selector: (row) =>
        parseFloat(row?.quantity || 0) - parseFloat(row?.consumed_qty || 0) + parseFloat(row?.credit_note_qty),
    },
    {
      name: 'Balance Amount',
      sortable: false,
      omit: false,
      minWidth: '180px',
      selector: (row) => fNumber(withTaxCalc(row).balance_amt) || '-',
    },
    {
      name: 'Package Balance Amount Without Tax',
      sortable: false,
      omit: false,
      minWidth: '280px',
      selector: (row) => fNumber(withOutTaxCalc(row).balance_amt) || '-', //do
    },
    {
      name: 'Package Balance Amount With Tax',
      sortable: false,
      omit: false,
      minWidth: '280px',
      selector: (row) => fNumber(withTaxCalc(row).balance_amt) || '-',
    },
    {
      name: 'Paid Amount',
      sortable: false,
      omit: false,
      minWidth: '150px',
      selector: (row) => fNumber(totalPaid(row)),
    },
    {
      name: 'OutStanding Amount',
      sortable: false,
      omit: false,
      minWidth: '170px',
      selector: (row) => fNumber(row?.pending_total),
    },
    {
      name: 'Patient Balance',
      sortable: false,
      omit: false,
      minWidth: '160px',
      selector: (row) => withTaxCalc(row).amtnew || '-',
      // selector: (row) => patientBalanceCalc(row) || '-',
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
      cell: (row) => <CustomTableCell value={row?.status} />,
      selector: (row) => row?.status || '-',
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
      <DataTable
        title={filters}
        columns={visibleColumns}
        data={tableData}
        pagination
        paginationComponent={CustomTablePagination}
        progressPending={loading}
        progressComponent={<LinearIndeterminate />}
        paginationServer
        paginationTotalRows={totalRows}
        onChangeRowsPerPage={handlePerRowsChange}
        onChangePage={handlePageChange}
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
        preDisabled={['From Date', 'Patient Name']}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default PackageAssignmentTable;

// import { IconButton } from '@mui/material';
// import moment from 'moment';
// import React, { useState } from 'react';
// import DataTable from 'react-data-table-component';
// import { CustomTableCell } from 'src/components/ui/DataTablePagination';
// import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
// import {
//   LinearIndeterminate,
//   customStyles,
// } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
// import { fNumber } from 'src/utils/formatNumber';
// import SettingsIcon from '@mui/icons-material/Settings';
// import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';

// export const getPkgCode = (row) => {
//   var codeArr = [];
//   var descArr = [];
//   row?.services?.map((i) => {
//     if (i?.type === 'Package') {
//       codeArr.push(`PKG - ${i?.code}`);
//       descArr.push(i?.english_description);
//     }
//   });
//   return {
//     codeString: codeArr.toString(),
//     descString: descArr.toString(),
//   };
// };

// export const getServiceCode = (row) => {
//   var codeArr = [];
//   var descArr = [];
//   row?.services?.map((i) => {
//     if (i?.type === 'Service') {
//       codeArr.push(`SER - ${i?.code}`);
//       descArr.push(i?.english_description);
//     } else {
//       i?.services?.length > 0 &&
//         i?.services?.map((j) => {
//           codeArr.push(`SER - ${j?.code}`);
//           descArr.push(j?.english_description);
//         });
//     }
//   });
//   return {
//     codeString: codeArr.toString(),
//     descString: descArr.toString(),
//   };
// };

// export const getPaymentMethods = (row) => {
//   var methodArr = [];
//   var transIdArr = [];
//   row?.service_order_receipts?.map((i) => {
//     i?.payment_method?.map((p) => {
//       methodArr.push(p?.payment_method);
//       transIdArr.push(p?.payment_transaction_id);
//     });
//   });
//   return {
//     methodString: methodArr.toString(),
//     transIDString: transIdArr.toString(),
//   };
// };

// export const getText = (row) => {
//   let tax = 0,
//     taxE = 0,
//     discountAmount = 0,
//     grossAmount = 0,
//     pkgPriceWithoutTax = 0;
//   row?.services?.forEach((i) => {
//     if (i?.type === 'Service') {
//       tax += parseFloat(i?.vat);
//       taxE += parseFloat(i?.vat_exemption);
//       grossAmount += parseFloat(i?.gross_amount);
//       discountAmount += parseFloat(i?.discount_amount);
//     } else {
//       i?.services?.length > 0 &&
//         i?.services?.forEach((j) => {
//           tax += parseFloat(j?.vat);
//           taxE += parseFloat(j?.vat_exemption);
//           grossAmount += parseFloat(j?.gross_amount);
//           discountAmount += parseFloat(j?.discount_amount);
//         });
//     }
//   });
//   pkgPriceWithoutTax = grossAmount - discountAmount;
//   return { tax, taxE, grossAmount, pkgPriceWithoutTax, discountAmount };
// };

// const totalReceipt = (row) => {
//   var pTotal = 0;
//   row?.services?.map((item) => {
//     if (item?.type === 'Service') {
//       item?.invoice_amount?.map((i) => {
//         pTotal += i?.receipt_amount;
//       });
//     } else {
//       item?.services?.length > 0 &&
//         item?.services?.map((innerItem) => {
//           innerItem?.invoice_amount?.map((i) => {
//             pTotal += i?.receipt_amount;
//           });
//         });
//     }
//   });

//   return pTotal;
// };

// const paidTotalValue = (row) => {
//   var pTotal = totalReceipt(row);

//   pTotal += parseFloat(row?.paid_total);
//   return pTotal;
// };

// const availedAmtCalc = (row) => {
//   var availed_amt = 0;
//   var balance_amt = 0;
//   var availed_sess = 0;
//   // var availed_sess = parseFloat(row?.consumed_qty || 0) - parseFloat(row?.credit_note_qty || 0);
//   row?.services?.map((item) => {
//     if (item?.type === 'Service') {
//       var singlePrice = parseFloat(item?.net_amount) / parseFloat(item?.quantity);
//       availed_sess = parseFloat(item?.consume_quantity || 0) - parseFloat(row?.credit_note_qty || 0);
//       availed_amt += availed_sess * singlePrice;
//     } else {
//       item?.services?.length > 0 &&
//         item?.services?.map((innerItem) => {
//           var singlePrice = parseFloat(innerItem?.net_amount) / parseFloat(innerItem?.quantity);
//           availed_sess = parseFloat(innerItem?.consume_quantity || 0) - parseFloat(row?.credit_note_qty || 0);
//           availed_amt += availed_sess * singlePrice || 0;
//         });
//     }
//   });
//   balance_amt = parseFloat(row?.grand_total) - availed_amt;
//   return {
//     balance_amt,
//     availed_amt,
//     availed_sess,
//   };
// };

// //Availed Amount with Tax
// export const withTaxCalc = (row) => {
//   var availed_amt = 0;
//   var balance_amt = 0;
//   var amtnew = '';
//   row?.services?.map((item) => {
//     if (item?.type === 'Service') {
//       var singlePrice = parseFloat(item?.net_amount) / parseFloat(item?.quantity);
//       availed_amt += (parseFloat(item?.invoice_qty || 0) - parseFloat(item?.credit_note_qty || 0)) * singlePrice;
//     } else {
//       // console.log('0000',item, item?.services);
//       item?.services?.length > 0 &&
//         item?.services?.map((innerItem) => {
//           var singlePrice = parseFloat(innerItem?.net_amount) / parseFloat(innerItem?.quantity);
//           availed_amt +=
//             (parseFloat(innerItem?.invoice_qty || 0) - parseFloat(innerItem?.credit_note_qty || 0)) * singlePrice;
//           // console.log('sssss', innerItem?.invoice_qty, innerItem?.credit_note_qty, { singlePrice, availed_amt });
//         });
//     }
//   });
//   balance_amt = parseFloat(row?.grand_total) - availed_amt;
//   var pValue = paidTotalValue(row);

//   // console.log({ pValue, availed_amt });

//   if (pValue >= availed_amt) {
//     var pAmt = pValue - availed_amt;
//     // console.log('asdf', pAmt);
//     amtnew = pAmt > 0 ? `(${fNumber(pAmt)})` : '-';
//   } else {
//     var pAmt = parseFloat(availed_amt) - pValue;
//     amtnew = pAmt > 0 ? `${fNumber(pAmt)}` : '-';
//   }
//   return {
//     availed_amt,
//     balance_amt,
//     amtnew,
//   };
// };

// //Availed Amount without Tax
// export const withOutTaxCalc = (row) => {
//   var availed_amt = 0;
//   var balance_amt = 0;
//   row?.services?.map((item) => {
//     if (item?.type === 'Service') {
//       var singlePrice = parseFloat(item?.net_amount) / parseFloat(item?.quantity);
//       availed_amt += (parseFloat(item?.invoice_qty) - parseFloat(item?.credit_note_qty || 0)) * singlePrice;
//     } else {
//       item?.services?.length > 0 &&
//         item?.services?.map((innerItem) => {
//           var singlePrice = parseFloat(innerItem?.net_amount) / parseFloat(innerItem?.quantity);
//           availed_amt +=
//             (parseFloat(innerItem?.invoice_qty) - parseFloat(innerItem?.credit_note_qty || 0)) * singlePrice || 0;
//         });
//     }
//   });
//   //all gross plus  --parseFloat(row?.grand_total)
//   balance_amt = parseFloat(row?.grand_total) - availed_amt;
//   return {
//     availed_amt,
//     balance_amt,
//   };
// };

// const outstandingCalc = (row) => {
//   var pTotal = totalReceipt(row);
//   var value1 = parseFloat(row?.pending_total || 0) - pTotal;
//   return pTotal >= parseFloat(row?.pending_total || 0) ? 0 : fNumber(value1);
// };

// const PackageAssignmentTable = ({ tableData, filters, loading, totalRows, handlePerRowsChange, handlePageChange }) => {
//   const [open, setOpen] = useState(false);
//   const [omittedColumns, setOmittedColumns] = useState([]);

//   const tableColums = [
//     {
//       name: 'From Date',
//       sortable: false,
//       omit: false,
//       selector: (row) => moment(row?.create_date).format('DD-MM-YYYY') || '-',
//     },
//     {
//       name: 'Patient Name',
//       sortable: false,
//       omit: false,
//       minWidth: '150px',
//       cell: (row) => <CustomTableCell value={`${row?.first_name} ${row?.middle_name} ${row?.family_name}`} />,
//     },
//     {
//       name: 'MRN',
//       sortable: false,
//       omit: false,
//       minWidth: '100px',
//       selector: (row) => row?.patient_mrn || '-',
//     },
//     {
//       name: 'Reference',
//       sortable: false,
//       omit: false,
//       minWidth: '120px',
//       selector: (row) => row?.patient_reference || '-',
//     },
//     {
//       name: 'ID / Iqama',
//       sortable: false,
//       omit: false,
//       minWidth: '150px',
//       selector: (row) => row?.iqama_id_no || '-',
//     },
//     {
//       name: 'Nationality',
//       sortable: false,
//       omit: false,
//       minWidth: '150px',
//       selector: (row) => row?.country_name || '-',
//     },
//     {
//       name: 'Practitioner',
//       sortable: false,
//       omit: false,
//       minWidth: '170px',
//       cell: (row) => <CustomTableCell value={row?.practitioner_name} />,
//       selector: (row) => row?.practitioner_name || '-',
//     },
//     {
//       name: 'Department',
//       sortable: false,
//       omit: false,
//       minWidth: '170px',
//       cell: (row) => <CustomTableCell value={row?.speciality_name} />,
//       selector: (row) => row?.speciality_name || '-',
//     },
//     {
//       name: 'Package Code',
//       sortable: false,
//       omit: false,
//       minWidth: '150px',
//       cell: (row) => <CustomTableCell value={getPkgCode(row)?.codeString} />,
//       selector: (row) => getPkgCode(row)?.codeString || '-',
//     },
//     {
//       name: 'Description',
//       sortable: false,
//       omit: false,
//       minWidth: '150px',
//       selector: (row) => getPkgCode(row)?.descString,
//       cell: (row) => <CustomTableCell value={getPkgCode(row)?.descString} />,
//     },
//     {
//       name: 'Service Code',
//       sortable: false,
//       omit: false,
//       minWidth: '150px',
//       cell: (row) => <CustomTableCell value={getServiceCode(row)?.codeString} />,
//       selector: (row) => getServiceCode(row)?.codeString,
//     },
//     {
//       name: 'Description',
//       sortable: false,
//       minWidth: '180px',
//       omit: false,
//       selector: (row) => getServiceCode(row)?.descString,
//       cell: (row) => <CustomTableCell value={getServiceCode(row)?.descString} />,
//     },
//     {
//       name: 'Sessions',
//       sortable: false,
//       omit: false,
//       minWidth: '150px',
//       selector: (row) => row?.quantity || '-',
//     },
//     {
//       name: 'Session Amount',
//       sortable: false,
//       omit: false,
//       minWidth: '160px',
//       selector: (row) => getText(row).grossAmount,
//     },
//     {
//       name: 'Discount Amount',
//       sortable: false,
//       omit: false,
//       minWidth: '160px',
//       selector: (row) => getText(row).discountAmount,
//     },
//     {
//       name: 'Package Price Without Tax',
//       sortable: false,
//       omit: false,
//       minWidth: '200px',
//       selector: (row) => fNumber(getText(row).pkgPriceWithoutTax),
//     },
//     {
//       name: 'Tax',
//       sortable: false,
//       omit: false,
//       minWidth: '120px',
//       selector: (row) => fNumber(getText(row).tax),
//     },
//     {
//       name: 'Tax Exemption',
//       sortable: false,
//       omit: false,
//       selector: (row) => fNumber(getText(row).taxE),
//       minWidth: '160px',
//     },
//     {
//       name: 'Package Price With Tax',
//       sortable: false,
//       omit: false,
//       minWidth: '200px',
//       selector: (row) => fNumber(row?.grand_total) || '-',
//     },
//     {
//       name: 'Availed Sessions',
//       sortable: false,
//       omit: false,
//       minWidth: '160px',
//       selector: (row) => parseFloat(row?.consumed_qty) - parseFloat(row?.credit_note_qty) || 0,
//     },
//     {
//       name: 'Availed Amount',
//       sortable: false,
//       omit: false,
//       minWidth: '180px',
//       selector: (row) => fNumber(availedAmtCalc(row).availed_amt) || '-',
//     },
//     {
//       name: 'Availed Amount Without Tax',
//       sortable: false,
//       omit: false,
//       minWidth: '220px',
//       selector: (row) => fNumber(withOutTaxCalc(row).availed_amt) || '-', // do
//     },
//     {
//       name: 'Availed Amount With Tax',
//       minWidth: '220px',
//       sortable: false,
//       omit: false,
//       selector: (row) => fNumber(availedAmtCalc(row).availed_amt) || '-',
//     },
//     {
//       name: 'Balance Sessions',
//       sortable: false,
//       omit: false,
//       minWidth: '180px',
//       selector: (row) => parseFloat(row?.quantity || 0) - availedAmtCalc(row)?.availed_sess,
//     },
//     {
//       name: 'Balance Amount',
//       sortable: false,
//       omit: false,
//       minWidth: '180px',
//       selector: (row) => fNumber(availedAmtCalc(row).balance_amt) || '-',
//     },
//     {
//       name: 'Package Balance Amount Without Tax',
//       sortable: false,
//       omit: false,
//       minWidth: '280px',
//       selector: (row) => fNumber(withOutTaxCalc(row).balance_amt) || '-', //do
//     },
//     {
//       name: 'Package Balance Amount With Tax',
//       sortable: false,
//       omit: false,
//       minWidth: '280px',
//       selector: (row) => fNumber(availedAmtCalc(row).balance_amt) || '-',
//     },
//     {
//       name: 'Paid Amount',
//       sortable: false,
//       omit: false,
//       minWidth: '150px',
//       selector: (row) => fNumber(row?.paid_total),
//     },
//     {
//       name: 'Patient Receipt Amount',
//       sortable: false,
//       omit: false,
//       minWidth: '200px',
//       selector: (row) => totalReceipt(row) || '-',
//     },
//     {
//       name: 'OutStanding Amount',
//       sortable: false,
//       omit: false,
//       minWidth: '170px',
//       selector: (row) => outstandingCalc(row),
//     },
//     {
//       name: 'Patient Balance',
//       sortable: false,
//       omit: false,
//       minWidth: '160px',
//       selector: (row) => withTaxCalc(row).amtnew || '-',
//     },
//     {
//       name: 'Mode Of Payment',
//       sortable: false,
//       omit: false,
//       minWidth: '180px',
//       cell: (row) => <CustomTableCell value={getPaymentMethods(row)?.methodString} />,
//       selector: (row) => getPaymentMethods(row)?.methodString || '-',
//     },
//     {
//       name: 'Cheque/Reference No',
//       sortable: false,
//       omit: false,
//       minWidth: '200px',
//       cell: (row) => <CustomTableCell value={getPaymentMethods(row)?.transIDString} />,
//       selector: (row) => getPaymentMethods(row)?.transIDString || '-',
//     },
//     {
//       name: 'Status',
//       sortable: false,
//       omit: false,
//       minWidth: '150px',
//       cell: (row) => <CustomTableCell value={row?.status} />,
//       selector: (row) => row?.status || '-',
//     },
//     {
//       name: (
//         <>
//           <IconButton
//             onClick={() => {
//               setOpen(!open);
//             }}
//           >
//             <SettingsIcon />
//           </IconButton>
//         </>
//       ),
//       cell: (row, index) => <></>,
//       allowOverflow: true,
//       button: true,
//     },
//   ];

//   const visibleColumns = tableColums.filter((column) => !omittedColumns?.includes(column?.name));
//   const handleCheckboxChange = (columnName) => {
//     // Toggle the visibility of the column
//     setOmittedColumns((prevColumns) =>
//       prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
//     );
//   };

//   return (
//     <>
//       <DataTable
//         title={filters}
//         columns={visibleColumns}
//         data={tableData}
//         pagination
//         paginationComponent={CustomTablePagination}
//         progressPending={loading}
//         progressComponent={<LinearIndeterminate />}
//         paginationServer
//         paginationTotalRows={totalRows}
//         onChangeRowsPerPage={handlePerRowsChange}
//         onChangePage={handlePageChange}
//         direction="auto"
//         fixedHeaderScrollHeight="75vh"
//         responsive
//         subHeaderAlign="right"
//         subHeaderWrap
//         fixedHeader
//         highlightOnHover
//         pointerOnHover
//         customStyles={customStyles}
//       />
//       <DataTableSettingModal
//         open={open}
//         close={() => setOpen(false)}
//         tableColums={tableColums}
//         omittedColumns={omittedColumns}
//         preDisabled={['From Date', 'Patient Name']}
//         handleCheckboxChange={handleCheckboxChange}
//       />
//     </>
//   );
// };

// export default PackageAssignmentTable;
