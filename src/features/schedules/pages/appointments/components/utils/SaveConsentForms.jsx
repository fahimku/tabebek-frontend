import { Grid } from '@mui/material';
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import DataTable from 'react-data-table-component';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import { AptconsentForms } from '../../config/AppointmentApi';
import { useCallback } from 'react';
// import { generateUniqueId } from 'src/utils/uniqueIds';

const SaveConsentForms = () => {
  const dispatch = useDispatch();
  const { aptconsentsList } = useSelector((state) => state.AppointmentSlice);

  const handleContent = useCallback((content) => {
    const contentData = JSON.parse(content || null);
    return {
      name: contentData?.name,
      desc: contentData?.description,
    };
  }, []);

//   const uniqueId = generateUniqueId();
//   console.log(uniqueId);

  const tableColums = [
    {
      name: 'Name',
      sortable: false,
      omit: false,
      width: '20%',
      selector: (row) => handleContent(row?.content)?.name,
    },
    {
      name: 'Description',
      sortable: false,
      omit: false,
      selector: (row) => handleContent(row?.content)?.desc,
    },
  ];

  return (
    <>
      <Grid container spacing={2} marginTop>
        <Grid item xs={12}>
          <DataTable
            title=""
            columns={tableColums}
            data={aptconsentsList}
            direction="auto"
            fixedHeaderScrollHeight="600px"
            responsive
            subHeaderAlign="right"
            subHeaderWrap
            fixedHeader
            highlightOnHover
            customStyles={customStyles}
          />
        </Grid>
      </Grid>
      {/* <DropDown ddlist={[]} ddWidth="9rem" control={menu1} setcontrol={setMenu1}>
        <MenuItem>
          <InvoiceToolbar handleOpen={() => handleOpenPreview(selectedItem?.id, selectedItem?.invoice_type)}>
            <CashPrint invoice={printAbleInvoice} />
          </InvoiceToolbar>
          Print
        </MenuItem>
      </DropDown> */}
    </>
  );
};

export default SaveConsentForms;

const invoiceTitles = [
  'Sr. no.',
  'Invoice no.',
  'date',
  'Insurance/Creditor',
  'Doctor Name',
  'Invoice Type',
  'Net Amt.',
  'Pending Amt',
  'action',
];
// {aptInvoicesList?.total_rows !== 0 ? (
//     <>
//       <MuiTable headlist={invoiceTitles}>
//         {aptInvoicesList?.data?.map((item, index) => (
//           <TableRow key={item?.id}>
//             <TableCell>{index + 1}</TableCell>
//             <TableCell>{item?.invoice_id}</TableCell>
//             <TableCell>{item?.invoice_date}</TableCell>
//             <TableCell>{item?.insurance_creditor_name}</TableCell>
//             <TableCell>{item?.doctor_name}</TableCell>
//             <TableCell>{item?.invoice_type}</TableCell>
//             <TableCell>{item?.net_amount}</TableCell>
//             <TableCell>{item?.pending_amount}</TableCell>
//             <TableCell align="center">
//               <IconButton
//                 onClick={(event) => {
//                   setSelectedItem(item);
//                   setMenu1(event.currentTarget);
//                 }}
//               >
//                 <MoreVertIcon />
//               </IconButton>
//             </TableCell>
//           </TableRow>
//         ))}
//       </MuiTable>
//     </>
//   ) : (
//     <NoData value={t('invoices')} />
//   )}
