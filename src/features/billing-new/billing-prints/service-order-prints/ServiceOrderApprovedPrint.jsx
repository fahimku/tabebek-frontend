import PropTypes from 'prop-types';
import { Page, View, Text, Image, Document } from '@react-pdf/renderer';
import { fNumber } from 'src/utils/formatNumber';
import moment from 'moment';
import { fTimeString } from 'src/utils/formatTime';
import { printstyles } from 'src/assets/printStyles';
import { Fragment } from 'react';
import { symbolSAR } from 'src/constants/images';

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

const handleStatusColors = (status) => {
  const colors = {
    color: 'rgb(99, 115, 129)',
    bgColor: 'rgba(145, 158, 171, 0.16)',
  };

  if (status === 'Approved') {
    colors.color = 'rgb(17, 141, 87)';
    colors.bgColor = 'rgba(34, 197, 94, 0.16)';
  } else if (status === 'Completed') {
    colors.color = 'rgb(17, 141, 87)';
    colors.bgColor = 'rgba(34, 197, 94, 0.16)';
  } else if (status === 'To Deliver and Bill' || status === 'To Deliver' || status === 'To Bill') {
    colors.color = '#9c4621';
    colors.bgColor = '#fff5f0';
  } else if (status === 'Cancelled') {
    colors.color = 'rgb(183, 29, 24)';
    colors.bgColor = 'rgba(255, 86, 48, 0.16)';
  } else if (status === 'Reviewed') {
    colors.color = 'rgb(243 206 25)';
    colors.bgColor = 'rgb(255 239 97 / 26%)';
  } else if (status === 'In-Process') {
    colors.color = 'rgb(183, 110, 0)';
    colors.bgColor = 'rgba(255, 171, 0, 0.16)';
  } else if (status === 'Rejected') {
    colors.color = 'rgb(183, 29, 24)';
    colors.bgColor = 'rgba(255, 86, 48, 0.16)';
  }

  return colors;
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

const SOTablePrintCell = (item, i) => {
  var iCodeColor = '';
  var iCodeStr = '';

  if (item?.type === 'Service' && (item?.service_type === 'Service' || item?.service_type === 'Consultation')) {
    iCodeStr = 'SER';
    iCodeColor = '';
  } else if (item?.type === 'Product') {
    iCodeStr = 'Item';
    iCodeColor = '';
  } else if (item?.services?.length > 0 && item?.type === 'Package') {
    iCodeStr = 'PKG';
    iCodeColor = '#d9d9d9';
  } else {
    iCodeStr = 'SER';
    iCodeColor = '#eaeaea3d';
  }
  return (
    <>
      <View style={printstyles.tableRow} key={i}>
        <View style={[printstyles.tableCell_2, printstyles.tableBorder, { backgroundColor: iCodeColor }]}>
          <Text style={printstyles.titleArabic1}>{`${iCodeStr} - ${item?.code}`}</Text>
        </View>
        <View style={[printstyles.tableCell_5, printstyles.tableBorder]}>
          <Text style={printstyles.titleArabic1}>
            {item?.type === 'Product' ? item?.product_name : item?.english_description || '-'}
          </Text>
        </View>
        <View style={[printstyles.tableCell_6, printstyles.alignCenter, printstyles.tableBorder]}>
          <Text style={printstyles.titleArabic1}>{fNumber(item?.quantity)}</Text>
        </View>
        <View style={[printstyles.tableCell_1, printstyles.alignCenter, printstyles.tableBorder]}>
          <Text style={printstyles.titleArabic1}>
            {item?.type === 'Package' ? fNumber(item?.gross_amount) : fNumber(item?.price)}
          </Text>
        </View>
        <View style={[printstyles.tableCell_1, printstyles.alignCenter, printstyles.tableBorder]}>
          <Text style={printstyles.titleArabic1}>
            {item?.type === 'Product' ? item?.unit_type?.unit_type || item?.unit_type : '-'}
          </Text>
        </View>
        <View style={[printstyles.tableCell_1, printstyles.alignCenter, printstyles.tableBorder]}>
          <Text style={printstyles.titleArabic1}>{fNumber(item?.gross_amount)}</Text>
        </View>
        <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
          <Text style={printstyles.titleArabic1}>{fNumber(item?.discount_amount)}</Text>
        </View>
        <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
          <Text style={printstyles.titleArabic1}>{item?.type === 'Service' ? fNumber(item?.tax) : '15.00'}</Text>
        </View>
        <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
          <Text style={printstyles.titleArabic1}>{fNumber(item?.net_amount)}</Text>
        </View>
        <View style={[printstyles.tableCell_3, printstyles.alignCenter, printstyles.tableBorder]}>
          <Text style={printstyles.titleArabic1}>{handleCQty(item)}</Text>
        </View>
        <View style={[printstyles.tableCell_3, printstyles.alignCenter, printstyles.tableBorder]}>
          <Text style={printstyles.titleArabic1}>{handleRQty(item)}</Text>
        </View>
      </View>
      {item?.services?.length > 0 && item?.services?.map((sItem, i) => SOTablePrintCell(sItem, i))}
    </>
  );
};

const SOApproveTablePrint = ({ printObj }) => {
  return printObj?.bill_services?.map((multiItems, i) => (
    <Fragment key={i}>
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
              Speciality / <Text style={printstyles.titleArabic1}>التخصص </Text>
            </Text>
            <Text style={printstyles.titleArabic1}>
              {multiItems?.specialty_id?.speciality_name || multiItems?.specialty_id?.name || ''}
            </Text>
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
            <View style={[printstyles.tableCell_2, printstyles.tableBorder]}>
              <Text style={printstyles.subtitle2}>Code</Text>
              <Text style={printstyles.titleArabic1}>الرمز</Text>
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
              <Text style={printstyles.titleArabic1}> سعر الجلسة</Text>
            </View>
            <View style={[printstyles.tableCell_1, printstyles.alignCenter, printstyles.tableBorder]}>
              <Text style={printstyles.subtitle2}>UOM</Text>
              <Text style={printstyles.titleArabic1}> وحدة القياس</Text>
            </View>
            <View style={[printstyles.tableCell_1, printstyles.alignCenter, printstyles.tableBorder]}>
              <Text style={printstyles.subtitle2}>Gross</Text>
              <Text style={printstyles.titleArabic1}> اجمالي القيمة</Text>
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

            <View style={[printstyles.tableCell_3, printstyles.alignCenter, printstyles.tableBorder]}>
              <Text style={printstyles.subtitle2}>Consumed (sess.)</Text>
              <Text style={printstyles.titleArabic1}> الجلسات المنفذة</Text>
            </View>
            <View style={[printstyles.tableCell_3, printstyles.alignCenter, printstyles.tableBorder]}>
              <Text style={printstyles.subtitle2}>Remaining (sess.)</Text>
              <Text style={printstyles.titleArabic1}> الجلسات المتبقية</Text>
            </View>
          </View>
        </View>
        <View style={printstyles.tableBody}>
          {multiItems?.srAndPkgList?.map((item, i) => SOTablePrintCell(item, i))}
        </View>
      </View>
    </Fragment>
  ));
};

export default function ServiceOrderApprovedPrint({ printObj, printedName }) {
  var fSODate = printObj?.create_date ? moment(printObj?.create_date).format('DD-MM-YYYY') : '-';
  console.log({ printObj });
  return (
    <Document>
      <Page style={printstyles.page}>
        <View style={[printstyles.gridContainer, printstyles.mb40]}>
          <View style={{ alignItems: 'right', flexDirection: 'column' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <Text style={[printstyles.headEng, { lineHeight: 1.2 }]}>
                Service Order - {printObj?.order_number || ''}
              </Text>
              {printObj?.status && (
                <View
                  style={[
                    {
                      backgroundColor: handleStatusColors(printObj.status).bgColor,
                      borderRadius: 4,
                      paddingHorizontal: 8,
                      paddingVertical: 2,
                      marginTop: 2,
                    },
                  ]}
                >
                  <Text
                    style={{
                      color: handleStatusColors(printObj.status).color,
                      fontSize: 10,
                      fontWeight: 'bold',
                    }}
                  >
                    {printObj.status}
                  </Text>
                </View>
              )}
            </View>
            <View>
              <Text style={printstyles.headArabic}>طلب الخدمة</Text>
            </View>
          </View>
          <Image source={printObj?.business_unit_information?.image} style={{ height: 70 }} alt="business unit image" />
        </View>
        <View style={[printstyles.gridContainer, { marginTop: -30 }]}>
          <View style={printstyles.col3}>
            <View style={printstyles.mtb3}>
              <Text style={printstyles.titleEng1}>
                Patient Name / <Text style={printstyles.titleArabic1}>اسم المريض </Text>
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
              <Text style={printstyles.titleArabic1}>{`${
                printObj?.patient_information?.country_information?.name || '-'
              }`}</Text>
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
                Date / <Text style={printstyles.titleArabic1}>تاريخ</Text>
              </Text>
              <Text style={printstyles.titleArabic1}>{fSODate || '-'}</Text>
            </View>
            <View style={printstyles.mtb3}>
              <Text style={printstyles.titleEng1}>
                Created By / <Text style={printstyles.titleArabic1}>أنشأه</Text>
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

        <SOApproveTablePrint printObj={printObj} />

        {/* appointments */}
        {printObj?.appointments?.length > 0 && (
          <>
            <View style={printstyles.table}>
              <Text style={[printstyles.titleEng, { marginBottom: 5, marginTop: 5 }]}>Appointments:</Text>
              <View style={printstyles.tableHeader}>
                <View style={printstyles.tableRow}>
                  <View style={[printstyles.tableCell_2, printstyles.tableBorder]}>
                    <Text style={printstyles.subtitle2}>Appt. Id</Text>
                    <Text style={printstyles.titleArabic1}>رقم الموعد</Text>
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
                  <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                    <Text style={printstyles.subtitle2}>Sign.</Text>
                    <Text style={printstyles.titleArabic1}>الوقت</Text>
                  </View>
                </View>
              </View>
              {printObj?.appointments?.map((item, i) => {
                var sign = null;
                item?.attendance_template?.content?.sections?.map((i) => {
                  i?.questionsContent?.map((j) => {
                    if (j?.qType === 'Signature' && j?.signatureType === 'Draw') {
                      sign = j?.questionAns;
                    }
                  });
                });
                return (
                  <View style={printstyles.tableBody} key={i}>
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
                        <Text style={printstyles.titleArabic1}>
                          {`${fTimeString(item?.start_time)} - ${fTimeString(item?.end_time)}`}
                        </Text>
                      </View>
                      <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                        <Text style={printstyles.titleArabic1}>
                          {item?.service_type_information?.name} - {item?.duration}{' '}
                        </Text>
                      </View>
                      <View style={[printstyles.tableCell_2, printstyles.tableBorder]}>
                        <Text style={printstyles.titleArabic1}>{item?.appt_status_information?.name || '-'}</Text>
                      </View>
                      <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                        {sign && item?.appt_status_information?.show_signature ? (
                          <Image source={sign} style={{ height: 40 }} alt="attendance certificate" />
                        ) : (
                          ''
                        )}
                      </View>
                    </View>
                  </View>
                );
              })}
            </View>
          </>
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
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end' }}>
                  <Image
                    src={symbolSAR}
                    style={{ marginRight: 3, width: '8px', height: '8px' }} // Adjust pixel value as needed
                  />
                  <Text style={printstyles.titleArabic1}>{fNumber(printObj?.fCalc?.recPaid || 0) || 0}</Text>
                </View>
              </View>
            </View>
            <View style={[printstyles.tableRow1, printstyles.noBorder]}>
              <View style={printstyles.tableCell_3} />
              <View style={printstyles.tableCell_2}>
                <Text style={[printstyles.lowerTitle]}>Outstanding Amount /</Text>
                <Text style={printstyles.titleArabic1}>المبلغ المتبقي</Text>
              </View>
              <View style={[printstyles.tableCell_4, printstyles.alignRight, printstyles.lowerTitle]}>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end' }}>
                  <Image
                    src={symbolSAR}
                    style={{ marginRight: 3, width: '8px', height: '8px' }} // Adjust pixel value as needed
                  />
                  <Text style={printstyles.titleArabic1}>{fNumber(printObj?.fCalc?.pendingTotal || 0) || 0}</Text>
                </View>
              </View>
            </View>

            <View style={[printstyles.tableRow1, printstyles.noBorder]}>
              <View style={printstyles.tableCell_3} />
              <View style={printstyles.tableCell_2}>
                <Text style={[printstyles.lowerTitle]}>Availed Amount /</Text>
                <Text style={printstyles.titleArabic1}>المبلغ المستفاد من الباقة</Text>
              </View>
              <View style={[printstyles.tableCell_4, printstyles.alignRight, printstyles.lowerTitle]}>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end' }}>
                  <Image
                    src={symbolSAR}
                    style={{ marginRight: 3, width: '8px', height: '8px' }} // Adjust pixel value as needed
                  />
                  <Text style={printstyles.titleArabic1}>{fNumber(printObj?.fCalc?.availed_amt || 0) || 0}</Text>
                </View>
              </View>
            </View>

            <View style={[printstyles.tableRow1, printstyles.noBorder]}>
              <View style={printstyles.tableCell_3} />
              <View style={printstyles.tableCell_2}>
                <Text style={[printstyles.lowerTitle]}>Balance Amount /</Text>
                <Text style={printstyles.titleArabic1}>المبلغ المتبقي من الباقة</Text>
              </View>
              <View style={[printstyles.tableCell_4, printstyles.alignRight, printstyles.lowerTitle]}>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end' }}>
                  <Image
                    src={symbolSAR}
                    style={{ marginRight: 3, width: '8px', height: '8px' }} // Adjust pixel value as needed
                  />
                  <Text style={printstyles.titleArabic1}>{fNumber(printObj?.fCalc?.balance_amt || 0) || 0}</Text>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* page numbering */}
        {printedName && (
          <Text style={printstyles.createdBy} fixed>
            {`Printed by: | ${printedName || ''} ${moment().format('lll')}`}
          </Text>
        )}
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
