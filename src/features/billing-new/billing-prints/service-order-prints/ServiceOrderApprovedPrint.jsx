import PropTypes from 'prop-types';
import { Page, View, Text, Font, Image, Document } from '@react-pdf/renderer';
import { pdfAbelFont, pdfTajawalMediumFont } from 'src/fonts/fonts';
import { fNumber } from 'src/utils/formatNumber';
import moment from 'moment';
import { fTimeString } from 'src/utils/formatTime';
import { printstyles } from '../style';

// ----------------------------------------------------------------------

const handleCQty = (item) => {
  var consumeSum = 0;
  if (item?.type === 'Service') {
    consumeSum = Number(item?.consume_quantity) - Number(item?.credit_note_qty || 0);
  } else {
    consumeSum = item?.services?.reduce(
      (a, c) => a + (Number(c?.consume_quantity || 0) - Number(item?.credit_note_qty || 0)),
      0
    );
  }

  return consumeSum || 0;
};

const handleRQty = (item) => {
  var remainingSum = 0;
  if (item?.type === 'Service') {
    remainingSum = Number(item?.quantity || 0) - Number(item?.consume_quantity || 0);
  } else {
    item?.services?.map((a) => {
      var singleItemQty = Number(a?.quantity || 0) - Number(a?.consume_quantity || 0);
      remainingSum += singleItemQty;
    });
  }

  return remainingSum || 0;
};

const SingleSODraft = ({ printObj }) => {
  return (
    <>
      {printObj?.practitioners?.map((docItem) => {
        return (
          <View style={[printstyles.gridContainer, { marginTop: 20 }]}>
            <View style={printstyles.col3}>
              <View style={printstyles.mtb3}>
                <Text style={printstyles.titleEng1}>
                  Practitioner / <Text style={printstyles.titleArabic1}>اسم الأخصائي / الدكتور </Text>
                </Text>
                <Text style={printstyles.titleArabic1}>{docItem?.staff_information?.name || ''}</Text>
              </View>
            </View>
            <View style={printstyles.col3}>
              <View style={printstyles.mtb3}>
                <Text style={printstyles.titleEng1}>
                  Speciality / <Text style={printstyles.titleArabic1}>تخصص </Text>
                </Text>
                <Text style={printstyles.titleArabic1}>{docItem?.speciality_information?.name || ''}</Text>
              </View>
            </View>
            <View style={printstyles.col3} />
          </View>
        );
      })}
      <View style={{ marginTop: 10 }}>
        <Text style={printstyles.titleEng}>
          Services And Packages / <Text style={printstyles.titleArabic1}>الخدمات والباقات </Text>
        </Text>
      </View>
      {/* items (services package) */}
      <View style={printstyles.table}>
        <View style={printstyles.tableHeader}>
          <View style={printstyles.tableRow}>
            <View style={[printstyles.tableCell_3, printstyles.tableBorder]}>
              <Text style={printstyles.subtitle2}>Code</Text>
              <Text style={printstyles.titleArabic1}>الكود</Text>
            </View>
            <View style={[printstyles.tableCell_5, printstyles.tableBorder]}>
              <Text style={printstyles.subtitle2}>Desc.</Text>
              <Text style={printstyles.titleArabic1}> وصف الخدمات</Text>
            </View>
            <View style={[printstyles.tableCell_6, printstyles.alignCenter, printstyles.tableBorder]}>
              <Text style={printstyles.subtitle2}>Qty</Text>
              <Text style={printstyles.titleArabic1}> العدد</Text>
            </View>
            <View style={[printstyles.tableCell_1, printstyles.alignCenter, printstyles.tableBorder]}>
              <Text style={printstyles.subtitle2}>price</Text>
              <Text style={printstyles.titleArabic1}> السعر الواحده</Text>
            </View>
            <View style={[printstyles.tableCell_1, printstyles.alignCenter, printstyles.tableBorder]}>
              <Text style={printstyles.subtitle2}>Gross</Text>
              <Text style={printstyles.titleArabic1}> الإجمالي القيمة</Text>
            </View>

            <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
              <Text style={printstyles.subtitle2}>Dis.(Amt)</Text>
              <Text style={printstyles.titleArabic1}> الخصم</Text>
            </View>
            <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
              <Text style={printstyles.subtitle2}>VAT(Amt)</Text>
              <Text style={printstyles.titleArabic1}> ض ق م</Text>
            </View>
            <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
              <Text style={printstyles.subtitle2}>Net(Amt)</Text>
              <Text style={printstyles.titleArabic1}> الصافي المبلغ</Text>
            </View>

            <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
              <Text style={printstyles.subtitle2}>Consumed (sess.)</Text>
              <Text style={printstyles.titleArabic1}> ض ق م</Text>
            </View>
            <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
              <Text style={printstyles.subtitle2}>Remaining (sess.)</Text>
              <Text style={printstyles.titleArabic1}> الصافي المبلغ</Text>
            </View>
          </View>
        </View>
        <View style={printstyles.tableBody}>
          {printObj?.bill_services?.map((item) => {
            return (
              <View style={printstyles.tableRow} key={item?.id}>
                <View style={[printstyles.tableCell_3, printstyles.tableBorder]}>
                  <Text style={printstyles.titleArabic1}>
                    {item?.type === 'Service'
                      ? // || item?.service_type === 'Service'
                        `SER - ${item?.code}`
                      : `PKG - ${item?.code}` || '-'}
                  </Text>
                </View>
                <View style={[printstyles.tableCell_5, printstyles.tableBorder]}>
                  <Text style={printstyles.titleArabic1}>{item?.english_description || '-'}</Text>
                </View>
                <View style={[printstyles.tableCell_6, printstyles.alignCenter, printstyles.tableBorder]}>
                  <Text style={printstyles.titleArabic1}>{item?.quantity}</Text>
                </View>
                <View style={[printstyles.tableCell_1, printstyles.alignCenter, printstyles.tableBorder]}>
                  <Text style={printstyles.titleArabic1}>{fNumber(item?.price)}</Text>
                </View>
                <View style={[printstyles.tableCell_1, printstyles.alignCenter, printstyles.tableBorder]}>
                  <Text style={printstyles.titleArabic1}>{fNumber(item?.gross_amount)}</Text>
                </View>
                <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                  <Text style={printstyles.titleArabic1}>{fNumber(item?.discount_amount)}</Text>
                </View>
                <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                  <Text style={printstyles.titleArabic1}>{fNumber(item?.vat_amount)}</Text>
                </View>
                <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                  <Text style={printstyles.titleArabic1}>{fNumber(item?.net_amount)}</Text>
                </View>
                <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                  <Text style={printstyles.titleArabic1}>{handleCQty(item)}</Text>
                </View>
                <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                  <Text style={printstyles.titleArabic1}>{handleRQty(item)}</Text>
                </View>
              </View>
            );
          })}
        </View>
      </View>
    </>
  );
};

const MultiSODraft = ({ printObj }) => {
  return printObj?.bill_services?.map((multiItems) => {
    return (
      <>
        <View style={[printstyles.gridContainer, { marginTop: 20 }]}>
          <View style={printstyles.col3}>
            <View style={printstyles.mtb3}>
              <Text style={printstyles.titleEng1}>
                Practitioner / <Text style={printstyles.titleArabic1}>اسم الأخصائي / الدكتور </Text>
              </Text>
              <Text style={printstyles.titleArabic1}>{multiItems?.staff_id?.name || ''}</Text>
            </View>
          </View>
          <View style={printstyles.col3}>
            <View style={printstyles.mtb3}>
              <Text style={printstyles.titleEng1}>
                Speciality / <Text style={printstyles.titleArabic1}>تخصص </Text>
              </Text>
              <Text style={printstyles.titleArabic1}>{multiItems?.specialty_id?.speciality_name || ''}</Text>
            </View>
          </View>
          <View style={printstyles.col3} />
        </View>
        <View style={{ marginTop: 10 }}>
          <Text style={printstyles.titleEng}>
            Services And Packages / <Text style={printstyles.titleArabic1}>الخدمات والباقات </Text>
          </Text>
        </View>
        {/* items (services package) */}
        <View style={printstyles.table}>
          <View style={printstyles.tableHeader}>
            <View style={printstyles.tableRow}>
              <View style={[printstyles.tableCell_3, printstyles.tableBorder]}>
                <Text style={printstyles.subtitle2}>Code</Text>
                <Text style={printstyles.titleArabic1}>الكود</Text>
              </View>
              <View style={[printstyles.tableCell_5, printstyles.tableBorder]}>
                <Text style={printstyles.subtitle2}>Desc.</Text>
                <Text style={printstyles.titleArabic1}> وصف الخدمات</Text>
              </View>
              <View style={[printstyles.tableCell_6, printstyles.alignCenter, printstyles.tableBorder]}>
                <Text style={printstyles.subtitle2}>Qty</Text>
                <Text style={printstyles.titleArabic1}> العدد</Text>
              </View>
              <View style={[printstyles.tableCell_1, printstyles.alignCenter, printstyles.tableBorder]}>
                <Text style={printstyles.subtitle2}>price</Text>
                <Text style={printstyles.titleArabic1}> السعر الواحده</Text>
              </View>
              <View style={[printstyles.tableCell_1, printstyles.alignCenter, printstyles.tableBorder]}>
                <Text style={printstyles.subtitle2}>Gross</Text>
                <Text style={printstyles.titleArabic1}> الإجمالي القيمة</Text>
              </View>

              <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                <Text style={printstyles.subtitle2}>Dis.(Amt)</Text>
                <Text style={printstyles.titleArabic1}> الخصم</Text>
              </View>
              <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                <Text style={printstyles.subtitle2}>VAT(Amt)</Text>
                <Text style={printstyles.titleArabic1}> ض ق م</Text>
              </View>
              <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                <Text style={printstyles.subtitle2}>Net(Amt)</Text>
                <Text style={printstyles.titleArabic1}> الصافي المبلغ</Text>
              </View>

              <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                <Text style={printstyles.subtitle2}>Consumed (sess.)</Text>
                <Text style={printstyles.titleArabic1}> ض ق م</Text>
              </View>
              <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                <Text style={printstyles.subtitle2}>Remaining (sess.)</Text>
                <Text style={printstyles.titleArabic1}> الصافي المبلغ</Text>
              </View>
            </View>
          </View>
          <View style={printstyles.tableBody}>
            {multiItems?.srAndPkgList?.map((item) => {
              return (
                <View style={printstyles.tableRow} key={item?.id}>
                  <View style={[printstyles.tableCell_3, printstyles.tableBorder]}>
                    <Text style={printstyles.titleArabic1}>
                      {item?.type === 'Service'
                        ? // || item?.service_type === 'Service'
                          `SER - ${item?.code}`
                        : `PKG - ${item?.code}` || '-'}
                    </Text>
                  </View>
                  <View style={[printstyles.tableCell_5, printstyles.tableBorder]}>
                    <Text style={printstyles.titleArabic1}>{item?.english_description || '-'}</Text>
                  </View>
                  <View style={[printstyles.tableCell_6, printstyles.alignCenter, printstyles.tableBorder]}>
                    <Text style={printstyles.titleArabic1}>{item?.quantity}</Text>
                  </View>
                  <View style={[printstyles.tableCell_1, printstyles.alignCenter, printstyles.tableBorder]}>
                    <Text style={printstyles.titleArabic1}>{fNumber(item?.price)}</Text>
                  </View>
                  <View style={[printstyles.tableCell_1, printstyles.alignCenter, printstyles.tableBorder]}>
                    <Text style={printstyles.titleArabic1}>{fNumber(item?.gross_amount)}</Text>
                  </View>
                  <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                    <Text style={printstyles.titleArabic1}>{fNumber(item?.discount_amount)}</Text>
                  </View>
                  <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                    <Text style={printstyles.titleArabic1}>{fNumber(item?.vat_amount)}</Text>
                  </View>
                  <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                    <Text style={printstyles.titleArabic1}>{fNumber(item?.net_amount)}</Text>
                  </View>
                  <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                    <Text style={printstyles.titleArabic1}>{handleCQty(item)}</Text>
                  </View>
                  <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                    <Text style={printstyles.titleArabic1}>{handleRQty(item)}</Text>
                  </View>
                </View>
              );
            })}
          </View>
        </View>
      </>
    );
  });
};

export default function ServiceOrderApprovedPrint({ printObj, printedName }) {
  var fSODate = printObj?.create_date ? moment(printObj?.create_date).format('DD-MM-YYYY') : '-';
  // console.log({ printObj });
  return (
    <Document>
      <Page style={printstyles.page}>
        <View style={[printstyles.gridContainer, printstyles.mb40]}>
          <View style={{ alignItems: 'right', flexDirection: 'column' }}>
            <Text style={[printstyles.headEng, { lineHeight: 1.2 }]}>
              Service Order - {printObj?.order_number || ''}
            </Text>
            <Text style={printstyles.headArabic}>طلب الخدمة</Text>
          </View>
          <Image source={printObj?.business_unit_information?.image} style={{ height: 70 }} alt="business unit image" />
        </View>
        <View style={[printstyles.gridContainer, { marginTop: -45 }]}>
          <View style={printstyles.col3}>
            {/* <Text style={[printstyles.titleEng, { marginTop: -5 }]}>Patient Details:</Text> */}
            <View style={printstyles.mtb3}>
              <Text style={printstyles.titleEng1}>
                Patient Name / <Text style={printstyles.titleArabic1}>اسم </Text>
              </Text>
              <Text
                style={printstyles.titleArabic1}
              >{`${printObj?.patient_information?.first_name || ''} ${printObj?.patient_information?.middle_name || ''} ${
                printObj?.patient_information?.family_name || ''
              }`}</Text>
            </View>

            <View style={printstyles.mtb3}>
              <Text style={printstyles.titleEng1}>
                MRN / <Text style={printstyles.titleArabic1}>رقم الملف </Text>
              </Text>
              <Text style={printstyles.titleArabic1}>{`${printObj?.patient_information?.patient_mrn || '-'}`}</Text>
            </View>

            <View style={printstyles.mtb3}>
              <Text style={printstyles.titleEng1}>
                Nationality / <Text style={printstyles.titleArabic1}>الجنسية</Text>
              </Text>
              <Text style={printstyles.titleArabic1}>{`${printObj?.patient_information?.name || '-'}`}</Text>
            </View>

            <View style={printstyles.mtb3}>
              <Text style={printstyles.titleEng1}>
                Identification No / <Text style={printstyles.titleArabic1}>رقم الهوية / الاقامة</Text>
              </Text>
              <Text style={printstyles.titleArabic1}>{`${printObj?.patient_information?.iqama_id_no || '-'}`}</Text>
            </View>
          </View>
          <View style={printstyles.col3}>
            <View style={printstyles.mtb3}>
              <Text style={printstyles.titleEng1}>
                Date / <Text style={printstyles.titleArabic1}></Text>
              </Text>
              <Text style={printstyles.titleArabic1}>{fSODate || '-'}</Text>
            </View>
            <View style={printstyles.mtb3}>
              <Text style={printstyles.titleEng1}>
                Created By / <Text style={printstyles.titleArabic1}></Text>
              </Text>
              <Text style={printstyles.titleArabic1}>{printObj?.created_by_information?.name || '-'}</Text>
            </View>
          </View>
          <View style={printstyles.col3}>
            <Text style={printstyles.titleEng}>{printObj?.business_unit_information?.name}</Text>
            <Text style={printstyles.titleArabic1}>{`${printObj?.business_unit_information?.address}` || '-'}</Text>
            <Text style={printstyles.titleEng1}>Vat Registration No.</Text>
            <Text style={printstyles.titleArabic1}>رقم تسجيل ضريبة القيمة المضافة</Text>
            <Text style={printstyles.titleArabic1}>{`${printObj?.business_unit_information?.tax_number}` || '-'}</Text>
          </View>
        </View>

        {printObj?.so_section === 'Multiple' ? (
          <MultiSODraft printObj={printObj} />
        ) : (
          <SingleSODraft printObj={printObj} />
        )}

        {printObj?.appointments?.length > 0 && (
          <View style={{ marginTop: 10 }}>
            <Text style={printstyles.titleEng}>Appointments /</Text>
          </View>
        )}

        {/* appointments */}
        {printObj?.appointments?.length > 0 && (
          <View style={printstyles.table}>
            <Text style={[printstyles.titleEng, { marginBottom: 5, marginTop: 5 }]}>Appointments:</Text>
            <View style={printstyles.tableHeader}>
              <View style={printstyles.tableRow}>
                <View style={[printstyles.tableCell_2, printstyles.tableBorder]}>
                  <Text style={printstyles.subtitle2}>Appt. Id</Text>
                  <Text style={printstyles.titleArabic1}>الكود</Text>
                </View>
                <View style={[printstyles.tableCell_3, printstyles.alignCenter, printstyles.tableBorder]}>
                  <Text style={printstyles.subtitle2}>Dr. Name</Text>
                  <Text style={printstyles.titleArabic1}> التاريخ</Text>
                </View>
                <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                  <Text style={printstyles.subtitle2}>Appt. Date</Text>
                  <Text style={printstyles.titleArabic1}> الوقت</Text>
                </View>
                <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                  <Text style={printstyles.subtitle2}>Delivery Date</Text>
                  <Text style={printstyles.titleArabic1}>الوقت</Text>
                </View>
                <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                  <Text style={printstyles.subtitle2}>Time</Text>
                  <Text style={printstyles.titleArabic1}> الوقت</Text>
                </View>
                <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                  <Text style={printstyles.subtitle2}>Service</Text>
                  <Text style={printstyles.titleArabic1}>الحالة</Text>
                </View>
                <View style={[printstyles.tableCell_2, printstyles.tableBorder]}>
                  <Text style={printstyles.subtitle2}>Status</Text>
                  <Text style={printstyles.titleArabic1}> وصف الخدمات</Text>
                </View>
              </View>
            </View>
            {printObj?.appointments?.map((item) => {
              var dnDate = item?.dn_information?.create_date;
              var fDnDate = dnDate ? moment(dnDate).format('DD-MM-YYYY') : '-';
              return (
                <View style={printstyles.tableBody} key={item?.appointment_id}>
                  <View style={[printstyles.tableRow]}>
                    <View style={[printstyles.tableCell_2, printstyles.tableBorder]}>
                      <Text style={printstyles.titleArabic1}>{item?.appointment_id}</Text>
                    </View>
                    <View style={[printstyles.tableCell_3, printstyles.alignCenter, printstyles.tableBorder]}>
                      <Text style={printstyles.titleArabic1}>{item?.staff_information?.name || '-'}</Text>
                    </View>
                    <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                      <Text style={printstyles.titleArabic1}>
                        {moment(item?.appointment_date).format('DD-MM-YYYY')}
                      </Text>
                    </View>
                    <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                      <Text style={printstyles.titleArabic1}>{fDnDate}</Text>
                    </View>
                    <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                      <Text style={printstyles.titleArabic1}>{fTimeString(item?.start_time)}</Text>
                    </View>
                    <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                      <Text style={printstyles.titleArabic1}>
                        {item?.service_type} - {item?.duration}{' '}
                      </Text>
                    </View>
                    <View style={[printstyles.tableCell_2, printstyles.tableBorder]}>
                      <Text style={printstyles.titleArabic1}>{item?.appointment_status || '-'}</Text>
                    </View>
                  </View>
                </View>
              );
            })}
          </View>
        )}

        {/* calc */}
        <View style={[printstyles.tableRow1, printstyles.noBorder]}>
          <View style={printstyles.tableCell_4} />
          <View style={printstyles.tableCell_5}>
            <View style={[printstyles.tableRow1, printstyles.noBorder]}>
              <View style={printstyles.tableCell_3} />
              <View style={printstyles.tableCell_2}>
                <Text style={[printstyles.lowerTitle]}>
                  Paid Amount / <Text style={printstyles.titleArabic1}>المبلغ المدفوع</Text>
                </Text>
              </View>
              <View style={[printstyles.tableCell_4, printstyles.alignRight, printstyles.lowerTitle]}>
                <Text style={printstyles.titleArabic1}>{Number(printObj?.fCalc?.recPaid)?.toFixed(2)}</Text>
              </View>
            </View>
            <View style={[printstyles.tableRow1, printstyles.noBorder]}>
              <View style={printstyles.tableCell_3} />
              <View style={printstyles.tableCell_2}>
                <Text style={[printstyles.lowerTitle]}>Outstanding Amount /</Text>
                <Text style={printstyles.titleArabic1}>المبلغ المتبقي</Text>
              </View>
              <View style={[printstyles.tableCell_4, printstyles.alignRight, printstyles.lowerTitle]}>
                <Text style={printstyles.titleArabic1}>{Number(printObj?.fCalc?.pendingTotal)?.toFixed(2)}</Text>
              </View>
            </View>

            <View style={[printstyles.tableRow1, printstyles.noBorder]}>
              <View style={printstyles.tableCell_3} />
              <View style={printstyles.tableCell_2}>
                <Text style={[printstyles.lowerTitle]}>Availed Amount /</Text>
                <Text style={printstyles.titleArabic1}>المبلغ المستفاد من الباقة</Text>
              </View>
              <View style={[printstyles.tableCell_4, printstyles.alignRight, printstyles.lowerTitle]}>
                <Text style={printstyles.titleArabic1}>{Number(printObj?.fCalc?.availed_amt)?.toFixed(2)}</Text>
              </View>
            </View>

            <View style={[printstyles.tableRow1, printstyles.noBorder]}>
              <View style={printstyles.tableCell_3} />
              <View style={printstyles.tableCell_2}>
                <Text style={[printstyles.lowerTitle]}>Balance Amount /</Text>
                <Text style={printstyles.titleArabic1}>المبلغ المتبقي من الباقة</Text>
              </View>
              <View style={[printstyles.tableCell_4, printstyles.alignRight, printstyles.lowerTitle]}>
                <Text style={printstyles.titleArabic1}>{Number(printObj?.fCalc?.balance_amt)?.toFixed(2)}</Text>
              </View>
            </View>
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

ServiceOrderApprovedPrint.propTypes = {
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
//  useEffect(() => {
//     var main_qty = parseFloat(printObj?.quantity);
//     var totalValue = parseFloat(printObj?.grand_total);
//     var t_consumed_qty = 0;
//     var t_remaining_qty = 0; // paid + receipt
//     printObj?.bill_services?.forEach((i) => {
//       t_consumed_qty += Number(i?.consume_quantity) || 0;
//       t_remaining_qty += Number(i?.quantity) - Number(i?.consume_quantity) || 0;
//       i?.services?.length > 0 &&
//         i?.services?.forEach((j) => {
//           t_consumed_qty += Number(j?.consume_quantity) || 0;
//           t_remaining_qty += Number(j?.quantity) - Number(j?.consume_quantity) || 0;
//         });
//     });

//     var singleItemValue = totalValue / main_qty;
//     // setTotalConsumed(singleItemValue * t_consumed_qty);
//     setTotalOutStanding(singleItemValue * t_remaining_qty);
//   }, [printObj]);
