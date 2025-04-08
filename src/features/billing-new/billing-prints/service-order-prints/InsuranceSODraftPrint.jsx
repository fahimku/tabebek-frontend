import PropTypes from 'prop-types';
import { Page, View, Text, Image, Document } from '@react-pdf/renderer';
import { currencyFormate } from 'src/constants/helper';
import { fNumber } from 'src/utils/formatNumber';
import moment from 'moment';
import { printstyles } from 'src/assets/printStyles';
// utils

// ----------------------------------------------------------------------
const handleStatusColors = (status) => {
  const colors = {
    color: 'rgb(99, 115, 129)',
    bgColor: 'rgba(145, 158, 171, 0.16)'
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
const singleTablePrintCell = (item) => {
  var iCodeColor = '';
  var iCodeStr = '';

  if (item?.type === 'Service' && (item?.service_type === 'Service' || item?.service_type === 'Consultation')) {
    iCodeStr = 'SER';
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
      <View style={printstyles.tableRow} key={item?.id}>
        <View style={[printstyles.tableCell_3, printstyles.tableBorder, { backgroundColor: iCodeColor }]}>
          <Text style={printstyles.titleArabic1}>{`${iCodeStr} - ${item?.code}`}</Text>
        </View>
        <View style={[printstyles.tableCell_5, printstyles.tableBorder]}>
          <Text style={printstyles.titleArabic1}>{item?.english_description || '-'}</Text>
        </View>
        <View style={[printstyles.tableCell_6, printstyles.alignCenter, printstyles.tableBorder]}>
          <Text style={printstyles.titleArabic1}>{fNumber(item?.quantity)}</Text>
        </View>
        <View style={[printstyles.tableCell_1, printstyles.alignCenter, printstyles.tableBorder]}>
          <Text style={printstyles.titleArabic1}>
            {item?.type === 'Service' ? fNumber(item?.price) : fNumber(item?.gross_amount)}
          </Text>
        </View>
        <View style={[printstyles.tableCell_1, printstyles.alignCenter, printstyles.tableBorder]}>
          <Text style={printstyles.titleArabic1}>{fNumber(item?.gross_amount)}</Text>
        </View>
        <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
          <Text style={printstyles.titleArabic1}>{fNumber(item?.discount_amount)}</Text>
        </View>
        <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
          <Text style={printstyles.titleArabic1}>
            {item?.type === 'Service' ? fNumber(item?.tax_information?.precentage) : '15.00'}
          </Text>
        </View>
        <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
          <Text style={printstyles.titleArabic1}>{fNumber(item?.vat_amount)}</Text>
        </View>
        <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
          <Text style={printstyles.titleArabic1}>{fNumber(item?.net_amount)}</Text>
        </View>
      </View>
      {item?.services?.length > 0 && item?.services?.map((sItem) => singleTablePrintCell(sItem))}
    </>
  );
};

export default function InsuranceSODraftPrint({ printObj, footerTotalObj, printedName }) {
  console.log({ printObj, footerTotalObj, printedName });
  var fSODate = printObj?.create_date ? moment(printObj?.create_date).format('DD-MM-YYYY') : '-';
  return (
    <Document>
      <Page style={printstyles.page}>
        <View style={[printstyles.gridContainer, printstyles.mb40]}>
          <View style={{ alignItems: 'right', flexDirection: 'column' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }} >
              <Text style={[printstyles.headEng, { lineHeight: 1.2 }]}>
                Service Order - {printObj?.order_number || printObj?.draft_number || ''}
              </Text>
              {printObj?.status && (
                <View style={[
                  {
                    backgroundColor: handleStatusColors(printObj.status).bgColor,
                    borderRadius: 4,
                    paddingHorizontal: 8,
                    paddingVertical: 2,
                    marginTop: 2
                  }
                ]}>
                  <Text style={{
                    color: handleStatusColors(printObj.status).color,
                    fontSize: 10,
                    fontWeight: 'bold'
                  }}>
                    {printObj.status}
                  </Text>
                </View>
              )}
            </View>
            <View>
              <Text style={printstyles.headArabic}>طلب الخدمة</Text>
            </View>
          </View>
          <Image source={printObj?.business_unit_information?.image} style={{ height: 60 }} alt="business unit image" />
        </View>
        <View style={[printstyles.gridContainer, { marginTop: -30 }]}>
          <View style={printstyles.col3}>
            <View style={printstyles.mtb3}>
              <Text style={printstyles.titleEng1}>
                Patient Name / <Text style={printstyles.titleArabic1}>اسم المريض </Text>
              </Text>
              <Text
                style={printstyles.titleArabic1}
              >{`${printObj?.patient_information?.first_name || ''} ${printObj?.patient_information?.middle_name || ''} ${printObj?.patient_information?.family_name || ''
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
              <Text style={printstyles.titleArabic1}>{`${printObj?.patient_information?.country_information?.name || '-'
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
                Created by: / <Text style={printstyles.titleArabic1}>أنشأه</Text>
              </Text>
              <Text style={printstyles.titleArabic1}>{`${printObj?.created_by_information?.name || '-'}`}</Text>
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

        {printObj?.diagnosis?.length > 0 && (
          <View style={[printstyles.gridContainer, { marginTop: 10 }]}>
            <View style={printstyles.col8}>
              <View style={printstyles.mtb3}>
                <Text style={printstyles.titleEng1}>
                  Provisional Diagnosis / <Text style={printstyles.titleArabic1}>اسم الأخصائي / الدكتور </Text>
                </Text>
                {printObj?.diagnosis?.map((i) => {
                  return (
                    <Text style={printstyles.titleArabic1}>
                      {`${i?.code_description} | ${i?.diagnosis_type} | ${i?.section}` || ''}
                    </Text>
                  );
                })}
              </View>
            </View>
          </View>
        )}
        {printObj?.chief_complaints?.length > 0 && (
          <View style={[printstyles.gridContainer, { marginTop: 10 }]}>
            <View style={printstyles.col8}>
              <View style={printstyles.mtb3}>
                <Text style={printstyles.titleEng1}>
                  Present Complaint / <Text style={printstyles.titleArabic1}>اسم الأخصائي / الدكتور </Text>
                </Text>
                {printObj?.chief_complaints?.map((i) => {
                  return <Text style={printstyles.titleArabic1}>{i?.chief_complaint || ''}</Text>;
                })}
              </View>
            </View>
          </View>
        )}

        {printObj?.bill_services?.map((multiItems) => {
          return (
            <>
              <View style={[printstyles.gridContainer, { marginTop: 10 }]}>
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
                <View style={printstyles.col3}>
                  <View style={printstyles.mtb3}>
                    <Text style={printstyles.titleEng1}>
                      Practitioner Type / <Text style={printstyles.titleArabic1}> </Text>
                    </Text>
                    <Text style={printstyles.titleArabic1}>{multiItems?.staff_type?.title || ''}</Text>
                  </View>
                </View>
              </View>
              <View style={{ marginTop: 2 }}>
                <Text style={printstyles.titleEng}>
                  Services And Packages / <Text style={printstyles.titleArabic1}>الخدمات والباقات </Text>
                </Text>
              </View>
              <View style={printstyles.table}>
                <View style={printstyles.tableHeader}>
                  <View style={printstyles.tableRow}>
                    <View style={[printstyles.tableCell_3, printstyles.tableBorder]}>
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
                      <Text style={printstyles.subtitle2}>Gross</Text>
                      <Text style={printstyles.titleArabic1}> اجمالي القيمة</Text>
                    </View>

                    <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                      <Text style={printstyles.subtitle2}>Dis.(Amt)</Text>
                      <Text style={printstyles.titleArabic1}> الخصم</Text>
                    </View>
                    <View style={[printstyles.tableCell_6, printstyles.alignCenter, printstyles.tableBorder]}>
                      <Text style={printstyles.subtitle2}>VAT(%)</Text>
                      <Text style={printstyles.titleArabic1}>نسبة ض ق م</Text>
                    </View>
                    <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                      <Text style={printstyles.subtitle2}>VAT(Amt)</Text>
                      <Text style={printstyles.titleArabic1}> ض ق م</Text>
                    </View>
                    <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                      <Text style={printstyles.subtitle2}>Net(Amt)</Text>
                      <Text style={printstyles.titleArabic1}> الصافي المبلغ</Text>
                    </View>
                  </View>
                </View>
                <View style={printstyles.tableBody}>
                  {multiItems?.srAndPkgList?.map((item) => singleTablePrintCell(item))}
                </View>
              </View>
            </>
          );
        })}

        <View style={[printstyles.tableRow1, printstyles.noBorder]}>
          <View style={printstyles.tableCell_4} />
          <View style={printstyles.tableCell_3}>
            <View style={[printstyles.tableRow1, printstyles.noBorder]}>
              <View style={printstyles.tableCell_7} />
              <View style={printstyles.tableCell_5}>
                <Text style={[printstyles.lowerTitle]}>
                  Patient share with VAT / <Text style={printstyles.titleArabic1}>المبلغ الإجمالي</Text>
                </Text>
              </View>
              <View style={[printstyles.tableCell_4, printstyles.alignRight, printstyles.lowerTitle]}>
                <Text style={printstyles.titleArabic1}>
                  {currencyFormate(footerTotalObj?.co_insurance_with_vat) || 0}
                </Text>
              </View>
            </View>

            <View style={[printstyles.tableRow1, printstyles.noBorder]}>
              <View style={printstyles.tableCell_7} />
              <View style={printstyles.tableCell_5}>
                <Text style={[printstyles.lowerTitle]}>
                  Citizen VAT Exemption / <Text style={printstyles.titleArabic1}>الخصم</Text>
                </Text>
              </View>
              <View style={[printstyles.tableCell_4, printstyles.alignRight, printstyles.lowerTitle]}>
                <Text style={printstyles.titleArabic1}>
                  {currencyFormate(footerTotalObj?.citizen_vat_exemption || 0)}
                </Text>
              </View>
            </View>

            <View style={[printstyles.tableRow1, printstyles.noBorder]}>
              <View style={printstyles.tableCell_7} />
              <View style={printstyles.tableCell_5}>
                <Text style={[printstyles.lowerTitle]}>
                  Net Amount / <Text style={printstyles.titleArabic1}> قبل ض ق م</Text>
                </Text>
              </View>
              <View style={[printstyles.tableCell_4, printstyles.alignRight, printstyles.lowerTitle]}>
                <Text style={printstyles.titleArabic1}>{currencyFormate(footerTotalObj?.net_amount || 0)}</Text>
              </View>
            </View>

            <View style={[printstyles.tableRow1, printstyles.noBorder]}>
              <View style={printstyles.tableCell_7} />
              <View style={printstyles.tableCell_5}>
                <Text style={[printstyles.lowerTitle]}>
                  Insurance Receivable / <Text style={printstyles.titleArabic1}>ض ق م</Text>
                </Text>
              </View>
              <View style={[printstyles.tableCell_4, printstyles.alignRight, printstyles.lowerTitle]}>
                <Text style={printstyles.titleArabic1}>
                  {currencyFormate(footerTotalObj?.insurance_receivable || 0)}
                </Text>
              </View>
            </View>

            <View style={[printstyles.tableRow1, printstyles.noBorder]}>
              <View style={printstyles.tableCell_7} />
              <View style={printstyles.tableCell_5}>
                <Text style={[printstyles.lowerTitle]}>
                  VAT on Insurance Receivable / <Text style={printstyles.titleArabic1}>إعفاء ض ق م</Text>
                </Text>
              </View>
              <View style={[printstyles.tableCell_4, printstyles.alignRight, printstyles.lowerTitle]}>
                <Text style={printstyles.titleArabic1}>
                  {currencyFormate(footerTotalObj?.vat_on_insurance_receivable || 0)}
                </Text>
              </View>
            </View>

            <View style={[printstyles.tableRow1, printstyles.noBorder]}>
              <View style={printstyles.tableCell_7} />
              <View style={printstyles.tableCell_5}>
                <Text style={[printstyles.lowerTitle]}>
                  Net Insurance Receivable / <Text style={printstyles.titleArabic1}>صافي المبلغ </Text>
                </Text>
              </View>
              <View style={[printstyles.tableCell_4, printstyles.alignRight, printstyles.lowerTitle]}>
                <Text style={printstyles.titleArabic1}>
                  {currencyFormate(footerTotalObj?.net_insurance_receivable || 0)}
                </Text>
              </View>
            </View>
          </View>
          <View style={printstyles.tableCell_3}>
            <View style={[printstyles.tableRow1, printstyles.noBorder]}>
              <View style={printstyles.tableCell_7} />
              <View style={printstyles.tableCell_5}>
                <Text style={[printstyles.lowerTitle]}>
                  Gross Amount / <Text style={printstyles.titleArabic1}>المبلغ الإجمالي</Text>
                </Text>
              </View>
              <View style={[printstyles.tableCell_4, printstyles.alignRight, printstyles.lowerTitle]}>
                <Text style={printstyles.titleArabic1}>{currencyFormate(footerTotalObj?.gross_amount) || 0}</Text>
              </View>
            </View>

            <View style={[printstyles.tableRow1, printstyles.noBorder]}>
              <View style={printstyles.tableCell_7} />
              <View style={printstyles.tableCell_5}>
                <Text style={[printstyles.lowerTitle]}>
                  Discount Amount / <Text style={printstyles.titleArabic1}>الخصم</Text>
                </Text>
              </View>
              <View style={[printstyles.tableCell_4, printstyles.alignRight, printstyles.lowerTitle]}>
                <Text style={printstyles.titleArabic1}>{currencyFormate(footerTotalObj?.discount_amount || 0)}</Text>
              </View>
            </View>

            <View style={[printstyles.tableRow1, printstyles.noBorder]}>
              <View style={printstyles.tableCell_7} />
              <View style={printstyles.tableCell_5}>
                <Text style={[printstyles.lowerTitle]}>
                  Total Before Vat / <Text style={printstyles.titleArabic1}> قبل ض ق م</Text>
                </Text>
              </View>
              <View style={[printstyles.tableCell_4, printstyles.alignRight, printstyles.lowerTitle]}>
                <Text style={printstyles.titleArabic1}>{currencyFormate(footerTotalObj?.net_before_vat || 0)}</Text>
              </View>
            </View>

            <View style={[printstyles.tableRow1, printstyles.noBorder]}>
              <View style={printstyles.tableCell_7} />
              <View style={printstyles.tableCell_5}>
                <Text style={[printstyles.lowerTitle]}>
                  Total VAT / <Text style={printstyles.titleArabic1}>ض ق م</Text>
                </Text>
              </View>
              <View style={[printstyles.tableCell_4, printstyles.alignRight, printstyles.lowerTitle]}>
                <Text style={printstyles.titleArabic1}>{currencyFormate(footerTotalObj?.tax || 0)}</Text>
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

InsuranceSODraftPrint.propTypes = {
  printObj: PropTypes.object.isRequired,
};
