import PropTypes from 'prop-types';
import { Page, View, Text, Font, Image, Document } from '@react-pdf/renderer';
import { currencyFormate } from 'src/constants/helper';
import { pdfAbelFont, pdfTajawalMediumFont } from 'src/fonts/fonts';
import { fNumber } from 'src/utils/formatNumber';
import moment from 'moment';
import { printstyles } from 'src/features/billing-new/billing-prints/style';
// utils

// ----------------------------------------------------------------------

// const SingleSODraft = ({ printObj, footerTotalObj }) => {
//   return (
//     <>
//       {printObj?.practitioners?.map((docItem) => {
//         return (
//           <View style={[printstyles.gridContainer, { marginTop: 3 }]}>
//             <View style={printstyles.col3}>
//               <View style={printstyles.mtb3}>
//                 <Text style={printstyles.titleEng1}>
//                   Practitioner / <Text style={printstyles.titleArabic1}>اسم الأخصائي / الدكتور </Text>
//                 </Text>
//                 <Text style={printstyles.titleArabic1}>{docItem?.staff_information?.name || ''}</Text>
//               </View>
//             </View>
//             <View style={printstyles.col3}>
//               <View style={printstyles.mtb3}>
//                 {/* <Text style={printstyles.titleEng1}>
//                   Speciality / <Text style={printstyles.titleArabic1}>تخصص </Text>
//                 </Text>
//                 <Text style={printstyles.titleArabic1}>{docItem?.speciality_information?.speciality_name || ''}</Text> */}
//               </View>
//             </View>
//             <View style={printstyles.col3} />
//           </View>
//         );
//       })}
//       <View style={printstyles.table}>
//         <View style={printstyles.tableHeader}>
//           <View style={printstyles.tableRow}>
//             <View style={[printstyles.tableCell_3, printstyles.tableBorder]}>
//               <Text style={printstyles.subtitle2}>Code</Text>
//               <Text style={printstyles.titleArabic1}>الكود</Text>
//             </View>
//             <View style={[printstyles.tableCell_5, printstyles.tableBorder]}>
//               <Text style={printstyles.subtitle2}>Desc.</Text>
//               <Text style={printstyles.titleArabic1}> وصف الخدمات</Text>
//             </View>
//             <View style={[printstyles.tableCell_6, printstyles.alignCenter, printstyles.tableBorder]}>
//               <Text style={printstyles.subtitle2}>Qty</Text>
//               <Text style={printstyles.titleArabic1}> العدد</Text>
//             </View>
//             <View style={[printstyles.tableCell_1, printstyles.alignCenter, printstyles.tableBorder]}>
//               <Text style={printstyles.subtitle2}>price</Text>
//               <Text style={printstyles.titleArabic1}> السعر الواحده</Text>
//             </View>
//             <View style={[printstyles.tableCell_1, printstyles.alignCenter, printstyles.tableBorder]}>
//               <Text style={printstyles.subtitle2}>Gross</Text>
//               <Text style={printstyles.titleArabic1}> الإجمالي القيمة</Text>
//             </View>

//             <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
//               <Text style={printstyles.subtitle2}>Dis.(Amt)</Text>
//               <Text style={printstyles.titleArabic1}> الخصم</Text>
//             </View>
//             <View style={[printstyles.tableCell_6, printstyles.alignCenter, printstyles.tableBorder]}>
//               <Text style={printstyles.subtitle2}>VAT(%)</Text>
//               <Text style={printstyles.titleArabic1}> ض ق م النسبة</Text>
//             </View>
//             <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
//               <Text style={printstyles.subtitle2}>VAT(Amt)</Text>
//               <Text style={printstyles.titleArabic1}> ض ق م</Text>
//             </View>
//             <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
//               <Text style={printstyles.subtitle2}>Net(Amt)</Text>
//               <Text style={printstyles.titleArabic1}> الصافي المبلغ</Text>
//             </View>
//           </View>
//         </View>
//         <View style={printstyles.tableBody}>
//           {printObj?.bill_services?.map((item) => {
//             return (
//               <>
//                 <View style={printstyles.tableRow} key={item?.id}>
//                   <View style={[printstyles.tableCell_3, printstyles.tableBorder]}>
//                     <Text style={printstyles.titleArabic1}>
//                       {item?.type === 'Service'
//                         ? // || item?.service_type === 'Service'
//                           `SER - ${item?.code}`
//                         : `PKG - ${item?.code}` || '-'}
//                     </Text>
//                   </View>
//                   <View style={[printstyles.tableCell_5, printstyles.tableBorder]}>
//                     <Text style={printstyles.titleArabic1}>{item?.english_description || '-'}</Text>
//                   </View>
//                   <View style={[printstyles.tableCell_6, printstyles.alignCenter, printstyles.tableBorder]}>
//                     <Text style={printstyles.titleArabic1}>{fNumber(item?.quantity)}</Text>
//                   </View>
//                   <View style={[printstyles.tableCell_1, printstyles.alignCenter, printstyles.tableBorder]}>
//                     <Text style={printstyles.titleArabic1}>
//                       {item?.type === 'Service' ? fNumber(item?.price) : fNumber(item?.gross_amount)}
//                     </Text>
//                   </View>
//                   <View style={[printstyles.tableCell_1, printstyles.alignCenter, printstyles.tableBorder]}>
//                     <Text style={printstyles.titleArabic1}>{fNumber(item?.gross_amount)}</Text>
//                   </View>
//                   <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
//                     <Text style={printstyles.titleArabic1}>{fNumber(item?.discount_amount)}</Text>
//                   </View>
//                   <View style={[printstyles.tableCell_6, printstyles.alignCenter, printstyles.tableBorder]}>
//                     <Text style={printstyles.titleArabic1}>{item?.type === 'Service' ? fNumber(item?.tax) : ''}</Text>
//                   </View>
//                   <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
//                     <Text style={printstyles.titleArabic1}>{fNumber(item?.vat)}</Text>
//                   </View>
//                   <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
//                     <Text style={printstyles.titleArabic1}>{fNumber(item?.net_amount)}</Text>
//                   </View>
//                 </View>
//               </>
//             );
//           })}
//         </View>
//       </View>

//       <View style={[printstyles.tableRow1, printstyles.noBorder]}>
//         <View style={printstyles.tableCell_4} />
//         <View style={printstyles.tableCell_5}>
//           <View style={[printstyles.tableRow1, printstyles.noBorder]}>
//             <View style={printstyles.tableCell_3} />
//             <View style={printstyles.tableCell_2}>
//               <Text style={[printstyles.lowerTitle]}>
//                 Gross Amount / <Text style={printstyles.titleArabic1}>المبلغ الإجمالي</Text>
//               </Text>
//             </View>
//             <View style={[printstyles.tableCell_4, printstyles.alignRight, printstyles.lowerTitle]}>
//               <Text style={printstyles.titleArabic1}>{currencyFormate(footerTotalObj?.gross_amount) || 0}</Text>
//             </View>
//           </View>
//           <View style={[printstyles.tableRow1, printstyles.noBorder]}>
//             <View style={printstyles.tableCell_3} />
//             <View style={printstyles.tableCell_2}>
//               <Text style={[printstyles.lowerTitle]}>
//                 Discount Amount / <Text style={printstyles.titleArabic1}>الخصم</Text>
//               </Text>
//             </View>
//             <View style={[printstyles.tableCell_4, printstyles.alignRight, printstyles.lowerTitle]}>
//               <Text style={printstyles.titleArabic1}>{currencyFormate(footerTotalObj?.discount_amount || 0)}</Text>
//             </View>
//           </View>
//           <View style={[printstyles.tableRow1, printstyles.noBorder]}>
//             <View style={printstyles.tableCell_3} />
//             <View style={printstyles.tableCell_2}>
//               <Text style={[printstyles.lowerTitle]}>
//                 Total Before Vat / <Text style={printstyles.titleArabic1}> قبل ض ق م</Text>
//               </Text>
//             </View>
//             <View style={[printstyles.tableCell_4, printstyles.alignRight, printstyles.lowerTitle]}>
//               <Text style={printstyles.titleArabic1}>{currencyFormate(footerTotalObj?.before_vat || 0)}</Text>
//             </View>
//           </View>

//           <View style={[printstyles.tableRow1, printstyles.noBorder]}>
//             <View style={printstyles.tableCell_3} />
//             <View style={printstyles.tableCell_2}>
//               <Text style={[printstyles.lowerTitle]}>
//                 Total VAT / <Text style={printstyles.titleArabic1}>ض ق م</Text>
//               </Text>
//             </View>
//             <View style={[printstyles.tableCell_4, printstyles.alignRight, printstyles.lowerTitle]}>
//               <Text style={printstyles.titleArabic1}>{currencyFormate(footerTotalObj?.vat || 0)}</Text>
//             </View>
//           </View>

//           <View style={[printstyles.tableRow1, printstyles.noBorder]}>
//             <View style={printstyles.tableCell_3} />
//             <View style={printstyles.tableCell_2}>
//               <Text style={[printstyles.lowerTitle]}>
//                 Citizen VAT Exemption / <Text style={printstyles.titleArabic1}>إعفاء ض ق م</Text>
//               </Text>
//             </View>
//             <View style={[printstyles.tableCell_4, printstyles.alignRight, printstyles.lowerTitle]}>
//               <Text style={printstyles.titleArabic1}>
//                 {currencyFormate(footerTotalObj?.citizen_vat_exemption || 0)}
//               </Text>
//             </View>
//           </View>

//           <View style={[printstyles.tableRow1, printstyles.noBorder]}>
//             <View style={printstyles.tableCell_3} />
//             <View style={printstyles.tableCell_2}>
//               <Text style={[printstyles.lowerTitle]}>
//                 Net Amount / <Text style={printstyles.titleArabic1}>صافي المبلغ </Text>
//               </Text>
//             </View>
//             <View style={[printstyles.tableCell_4, printstyles.alignRight, printstyles.lowerTitle]}>
//               <Text style={printstyles.titleArabic1}>{currencyFormate(footerTotalObj?.net_amount || 0)}</Text>
//             </View>
//           </View>
//         </View>
//       </View>
//     </>
//   );
// };

// const MultiSODraft = ({ printObj, footerTotalObj }) => {
//   console.log('printObj?.bill_services', printObj?.bill_services);
//   return (
//     <>
//       {printObj?.bill_services?.map((multiItems) => {
//         return (
//           <>
//             <View style={[printstyles.gridContainer, { marginTop: 3 }]}>
//               <View style={printstyles.col3}>
//                 <View style={printstyles.mtb3}>
//                   {/* <Text style={printstyles.titleEng1}>
//                     Practitioner / <Text style={printstyles.titleArabic1}>اسم الأخصائي / الدكتور </Text>
//                   </Text>
//                   <Text style={printstyles.titleArabic1}>{multiItems?.staff_id?.name || ''}</Text> */}
//                 </View>
//               </View>
//               <View style={printstyles.col3}>
//                 <View style={printstyles.mtb3}>
//                   {/* <Text style={printstyles.titleEng1}>
//                     Speciality / <Text style={printstyles.titleArabic1}>تخصص </Text>
//                   </Text>
//                   <Text style={printstyles.titleArabic1}>{multiItems?.specialty_id?.speciality_name || ''}</Text> */}
//                 </View>
//               </View>
//               <View style={printstyles.col3} />
//             </View>
//             <View style={printstyles.table}>
//               <View style={printstyles.tableHeader}>
//                 <View style={printstyles.tableRow}>
//                   <View style={[printstyles.tableCell_3, printstyles.tableBorder]}>
//                     <Text style={printstyles.subtitle2}>Code</Text>
//                     <Text style={printstyles.titleArabic1}>الكود</Text>
//                   </View>
//                   <View style={[printstyles.tableCell_5, printstyles.tableBorder]}>
//                     <Text style={printstyles.subtitle2}>Desc.</Text>
//                     <Text style={printstyles.titleArabic1}> وصف الخدمات</Text>
//                   </View>
//                   <View style={[printstyles.tableCell_6, printstyles.alignCenter, printstyles.tableBorder]}>
//                     <Text style={printstyles.subtitle2}>Qty</Text>
//                     <Text style={printstyles.titleArabic1}> العدد</Text>
//                   </View>
//                   <View style={[printstyles.tableCell_1, printstyles.alignCenter, printstyles.tableBorder]}>
//                     <Text style={printstyles.subtitle2}>price</Text>
//                     <Text style={printstyles.titleArabic1}> السعر الواحده</Text>
//                   </View>
//                   <View style={[printstyles.tableCell_1, printstyles.alignCenter, printstyles.tableBorder]}>
//                     <Text style={printstyles.subtitle2}>Gross</Text>
//                     <Text style={printstyles.titleArabic1}> الإجمالي القيمة</Text>
//                   </View>

//                   <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
//                     <Text style={printstyles.subtitle2}>Dis.(Amt)</Text>
//                     <Text style={printstyles.titleArabic1}> الخصم</Text>
//                   </View>
//                   <View style={[printstyles.tableCell_6, printstyles.alignCenter, printstyles.tableBorder]}>
//                     <Text style={printstyles.subtitle2}>VAT(%)</Text>
//                     <Text style={printstyles.titleArabic1}> ض ق م النسبة</Text>
//                   </View>
//                   <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
//                     <Text style={printstyles.subtitle2}>VAT(Amt)</Text>
//                     <Text style={printstyles.titleArabic1}> ض ق م</Text>
//                   </View>
//                   <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
//                     <Text style={printstyles.subtitle2}>Net(Amt)</Text>
//                     <Text style={printstyles.titleArabic1}> الصافي المبلغ</Text>
//                   </View>
//                 </View>
//               </View>
//               <View style={printstyles.tableBody}>
//                 {multiItems?.srAndPkgList?.map((item) => {
//                   return (
//                     <>
//                       <View style={printstyles.tableRow} key={item?.id}>
//                         <View style={[printstyles.tableCell_3, printstyles.tableBorder]}>
//                           <Text style={printstyles.titleArabic1}>
//                             {item?.type === 'Service'
//                               ? // || item?.service_type === 'Service'
//                                 `SER - ${item?.code}`
//                               : `PKG - ${item?.code}` || '-'}
//                           </Text>
//                         </View>
//                         <View style={[printstyles.tableCell_5, printstyles.tableBorder]}>
//                           <Text style={printstyles.titleArabic1}>{item?.english_description || '-'}</Text>
//                         </View>
//                         <View style={[printstyles.tableCell_6, printstyles.alignCenter, printstyles.tableBorder]}>
//                           <Text style={printstyles.titleArabic1}>{fNumber(item?.quantity)}</Text>
//                         </View>
//                         <View style={[printstyles.tableCell_1, printstyles.alignCenter, printstyles.tableBorder]}>
//                           <Text style={printstyles.titleArabic1}>
//                             {item?.type === 'Service' ? fNumber(item?.price) : fNumber(item?.gross_amount)}
//                           </Text>
//                         </View>
//                         <View style={[printstyles.tableCell_1, printstyles.alignCenter, printstyles.tableBorder]}>
//                           <Text style={printstyles.titleArabic1}>{fNumber(item?.gross_amount)}</Text>
//                         </View>
//                         <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
//                           <Text style={printstyles.titleArabic1}>{fNumber(item?.discount_amount)}</Text>
//                         </View>
//                         <View style={[printstyles.tableCell_6, printstyles.alignCenter, printstyles.tableBorder]}>
//                           <Text style={printstyles.titleArabic1}>
//                             {item?.type === 'Service' ? fNumber(item?.tax) : ''}
//                           </Text>
//                         </View>
//                         <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
//                           <Text style={printstyles.titleArabic1}>{fNumber(item?.vat)}</Text>
//                         </View>
//                         <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
//                           <Text style={printstyles.titleArabic1}>{fNumber(item?.net_amount)}</Text>
//                         </View>
//                       </View>
//                     </>
//                   );
//                 })}
//               </View>
//             </View>
//           </>
//         );
//       })}

//       <View style={[printstyles.tableRow1, printstyles.noBorder]}>
//         <View style={printstyles.tableCell_4} />
//         <View style={printstyles.tableCell_5}>
//           <View style={[printstyles.tableRow1, printstyles.noBorder]}>
//             <View style={printstyles.tableCell_3} />
//             <View style={printstyles.tableCell_2}>
//               <Text style={[printstyles.lowerTitle]}>
//                 Gross Amount / <Text style={printstyles.titleArabic1}>المبلغ الإجمالي</Text>
//               </Text>
//             </View>
//             <View style={[printstyles.tableCell_4, printstyles.alignRight, printstyles.lowerTitle]}>
//               <Text style={printstyles.titleArabic1}>{currencyFormate(footerTotalObj?.gross_amount) || 0}</Text>
//             </View>
//           </View>
//           <View style={[printstyles.tableRow1, printstyles.noBorder]}>
//             <View style={printstyles.tableCell_3} />
//             <View style={printstyles.tableCell_2}>
//               <Text style={[printstyles.lowerTitle]}>
//                 Discount Amount / <Text style={printstyles.titleArabic1}>الخصم</Text>
//               </Text>
//             </View>
//             <View style={[printstyles.tableCell_4, printstyles.alignRight, printstyles.lowerTitle]}>
//               <Text style={printstyles.titleArabic1}>{currencyFormate(footerTotalObj?.discount_amount || 0)}</Text>
//             </View>
//           </View>
//           <View style={[printstyles.tableRow1, printstyles.noBorder]}>
//             <View style={printstyles.tableCell_3} />
//             <View style={printstyles.tableCell_2}>
//               <Text style={[printstyles.lowerTitle]}>
//                 Total Before Vat / <Text style={printstyles.titleArabic1}> قبل ض ق م</Text>
//               </Text>
//             </View>
//             <View style={[printstyles.tableCell_4, printstyles.alignRight, printstyles.lowerTitle]}>
//               <Text style={printstyles.titleArabic1}>{currencyFormate(footerTotalObj?.before_vat || 0)}</Text>
//             </View>
//           </View>

//           <View style={[printstyles.tableRow1, printstyles.noBorder]}>
//             <View style={printstyles.tableCell_3} />
//             <View style={printstyles.tableCell_2}>
//               <Text style={[printstyles.lowerTitle]}>
//                 Total VAT / <Text style={printstyles.titleArabic1}>ض ق م</Text>
//               </Text>
//             </View>
//             <View style={[printstyles.tableCell_4, printstyles.alignRight, printstyles.lowerTitle]}>
//               <Text style={printstyles.titleArabic1}>{currencyFormate(footerTotalObj?.vat || 0)}</Text>
//             </View>
//           </View>

//           <View style={[printstyles.tableRow1, printstyles.noBorder]}>
//             <View style={printstyles.tableCell_3} />
//             <View style={printstyles.tableCell_2}>
//               <Text style={[printstyles.lowerTitle]}>
//                 Citizen VAT Exemption / <Text style={printstyles.titleArabic1}>إعفاء ض ق م</Text>
//               </Text>
//             </View>
//             <View style={[printstyles.tableCell_4, printstyles.alignRight, printstyles.lowerTitle]}>
//               <Text style={printstyles.titleArabic1}>
//                 {currencyFormate(footerTotalObj?.citizen_vat_exemption || 0)}
//               </Text>
//             </View>
//           </View>

//           <View style={[printstyles.tableRow1, printstyles.noBorder]}>
//             <View style={printstyles.tableCell_3} />
//             <View style={printstyles.tableCell_2}>
//               <Text style={[printstyles.lowerTitle]}>
//                 Net Amount / <Text style={printstyles.titleArabic1}>صافي المبلغ </Text>
//               </Text>
//             </View>
//             <View style={[printstyles.tableCell_4, printstyles.alignRight, printstyles.lowerTitle]}>
//               <Text style={printstyles.titleArabic1}>{currencyFormate(footerTotalObj?.net_amount || 0)}</Text>
//             </View>
//           </View>
//         </View>
//       </View>
//     </>
//   );
// };

export default function PatientFinanceInfoPrint({ printObj, printedName }) {
  console.log({ printObj });
  let debitTotal = 0;
  let creditTotal = 0;
  let balanceTotal = 0;
  return (
    <Document>
      <Page style={printstyles.page}>
        <View style={[printstyles.gridContainer, printstyles.mb40]}>
          <View style={{ alignItems: 'right', flexDirection: 'column' }}>
            <Text style={[printstyles.headEng, { lineHeight: 1.2 }]}>Financial Information</Text>
            <Text style={printstyles.headArabic}>طلب الخدمة</Text>
          </View>
          {/* <Image source={printObj?.business_unit_information?.image} style={{ height: 70 }} alt="business unit image" /> */}
          <Image source={printObj?.image} style={{ height: 70 }} alt="business unit image" />
        </View>
        <View style={[printstyles.gridContainer, { marginTop: -45 }]}>
          <View style={printstyles.col3}>
            <Text style={[printstyles.titleEng, { marginTop: -5 }]}>Patient Details:</Text>
            <View style={printstyles.mtb3}>
              <Text style={printstyles.titleEng1}>
                Name / <Text style={printstyles.titleArabic1}>اسم </Text>
              </Text>
              <Text style={printstyles.titleArabic1}>{`${printObj?.first_name || ''} ${printObj?.middle_name || ''} ${
                printObj?.family_name || ''
              }`}</Text>
            </View>

            <View style={printstyles.mtb3}>
              <Text style={printstyles.titleEng1}>
                MRN / <Text style={printstyles.titleArabic1}>رقم الملف </Text>
              </Text>
              <Text style={printstyles.titleArabic1}>{`${printObj?.patient_mrn || '-'}`}</Text>
            </View>

            <View style={printstyles.mtb3}>
              <Text style={printstyles.titleEng1}>
                Nationality / <Text style={printstyles.titleArabic1}>الجنسية</Text>
              </Text>
              <Text style={printstyles.titleArabic1}>{`${printObj?.country_id?.label || '-'}`}</Text>
            </View>

            <View style={printstyles.mtb3}>
              <Text style={printstyles.titleEng1}>
                Identification No / <Text style={printstyles.titleArabic1}>رقم الهوية / الاقامة</Text>
              </Text>
              <Text style={printstyles.titleArabic1}>{`${printObj?.iqama_id_no || '-'}`}</Text>
            </View>
          </View>
          <View style={[printstyles.col3, { marginTop: 20 }]}>
            <View style={printstyles.mtb3}>
              {/* <Text style={printstyles.titleEng1}>
                Service Order Date / <Text style={printstyles.titleArabic1}></Text>
              </Text> */}
              {/* <Text style={printstyles.titleArabic1}>{fSODate || '-'}</Text> */}
            </View>
            <View style={printstyles.mtb3}>
              {/* <Text style={printstyles.titleEng1}>Created by:</Text>
              <Text style={printstyles.titleArabic1}>{`${printObj?.created_by_information?.name || '-'}`}</Text> */}
            </View>
          </View>
          <View style={[printstyles.col3, { marginTop: 20 }]}>
            <Text style={printstyles.titleEng}>{printObj?.business_unit_information?.name}</Text>
            <Text style={printstyles.titleArabic1}>{`${printObj?.business_unit_information?.address}` || '-'}</Text>
            <Text style={printstyles.titleEng1}>Vat Registration No.</Text>
            <Text style={printstyles.titleArabic1}>رقم تسجيل ضريبة القيمة المضافة</Text>
            <Text style={printstyles.titleArabic1}>{`${printObj?.business_unit_information?.tax_number}` || '-'}</Text>
          </View>
        </View>

        <View style={printstyles.table}>
          <View style={printstyles.tableHeader}>
            <View style={printstyles.tableRow}>
              <View style={[printstyles.tableCell_3, printstyles.tableBorder]}>
                <Text style={printstyles.subtitle2}>Sr</Text>
                <Text style={printstyles.titleArabic1}>الكود</Text>
              </View>
              <View style={[printstyles.tableCell_5, printstyles.tableBorder]}>
                <Text style={printstyles.subtitle2}>Business Unit</Text>
                <Text style={printstyles.titleArabic1}> وصف الخدمات</Text>
              </View>
              <View style={[printstyles.tableCell_6, printstyles.alignCenter, printstyles.tableBorder]}>
                <Text style={printstyles.subtitle2}>Date</Text>
                <Text style={printstyles.titleArabic1}> العدد</Text>
              </View>
              <View style={[printstyles.tableCell_1, printstyles.alignCenter, printstyles.tableBorder]}>
                <Text style={printstyles.subtitle2}>Transaction</Text>
                <Text style={printstyles.titleArabic1}> السعر الواحده</Text>
              </View>
              <View style={[printstyles.tableCell_1, printstyles.alignCenter, printstyles.tableBorder]}>
                <Text style={printstyles.subtitle2}>Debit</Text>
                <Text style={printstyles.titleArabic1}> الإجمالي القيمة</Text>
              </View>

              <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                <Text style={printstyles.subtitle2}>Credit</Text>
                <Text style={printstyles.titleArabic1}> الخصم</Text>
              </View>
              <View style={[printstyles.tableCell_6, printstyles.alignCenter, printstyles.tableBorder]}>
                <Text style={printstyles.subtitle2}>Balance</Text>
                <Text style={printstyles.titleArabic1}> ض ق م النسبة</Text>
              </View>
            </View>
          </View>
          <View style={printstyles.tableBody}>
            {printObj?.tableData?.map((item, index) => {
              debitTotal = debitTotal + item?.debit === '' ? 0 : item?.debit;
              balanceTotal = balanceTotal + item?.balance === '' ? 0 : item?.balance;
              creditTotal = creditTotal + item?.credit === '' ? 0 : item?.credit;
              return (
                <>
                  <View style={printstyles.tableRow} key={item?.id}>
                    <View style={[printstyles.tableCell_3, printstyles.tableBorder]}>
                      <Text style={printstyles.titleArabic1}>{index + 1}</Text>
                    </View>
                    <View style={[printstyles.tableCell_5, printstyles.tableBorder]}>
                      <Text style={printstyles.titleArabic1}>{item?.business_unit || '-'}</Text>
                    </View>
                    <View style={[printstyles.tableCell_6, printstyles.alignCenter, printstyles.tableBorder]}>
                      <Text style={printstyles.titleArabic1}>{item?.date}</Text>
                    </View>
                    <View style={[printstyles.tableCell_5, printstyles.tableBorder]}>
                      <Text style={printstyles.titleArabic1}>{item?.transaction || '-'}</Text>
                    </View>
                    <View style={[printstyles.tableCell_1, printstyles.alignCenter, printstyles.tableBorder]}>
                      <Text style={printstyles.titleArabic1}>{fNumber(item?.debit)}</Text>
                    </View>
                    <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                      <Text style={printstyles.titleArabic1}>{fNumber(item?.credit)}</Text>
                    </View>
                    <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                      <Text style={printstyles.titleArabic1}>{item?.balance || 0}</Text>
                    </View>
                  </View>
                </>
              );
            })}
          </View>
        </View>
        {/* page numbering */}
        <Text style={printstyles.createdBy} fixed>
          {`Printed by: | ${printedName || ''} ${moment().format('lll')}`}
        </Text>
        <Text
          style={printstyles.pageNumber}
          render={({ pageNumber, totalPages }) => `Page ${pageNumber || ''} of ${totalPages || ''}`}
          fixed
        />
      </Page>
    </Document>
  );
}

PatientFinanceInfoPrint.propTypes = {
  printObj: PropTypes.object.isRequired,
};

Font.register({
  family: 'Abel',
  src: pdfAbelFont,
});

// Register Font
Font.register({
  family: 'Tajawal',
  src: pdfTajawalMediumFont,
});
