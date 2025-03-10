import PropTypes from 'prop-types';
import { Page, View, Text, Image, Document } from '@react-pdf/renderer';
import { currencyFormate } from 'src/constants/helper';
import { fNumber } from 'src/utils/formatNumber';
import { printstyles } from 'src/assets/printStyles';
import moment from 'moment';
// utils
import { paidStatus, symbolSAR } from 'src/constants/images';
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

export default function CashDraft({ invoice, printedName }) {
  // console.log({ invoice });
  const buInfo = invoice?.business_unit_information || null;
  const patientInfo = invoice?.patient_information || null;
  const buId = invoice?.business_unit_id;


  return (
    <Document>
      <Page style={printstyles.page}>
        <View style={[printstyles.gridContainer, printstyles.mb40]}>
          <View style={{ alignItems: 'right', flexDirection: 'column' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }} >
              <Text style={[printstyles.headEng, { lineHeight: 1.2 }]}>
                Service Order - {invoice?.draft_number || ''}
              </Text>
              {invoice?.invoice_status && (
                <View style={[
                  {
                    backgroundColor: handleStatusColors(invoice.invoice_status).bgColor,
                    borderRadius: 4,
                    paddingHorizontal: 8,
                    paddingVertical: 2,
                    marginTop: 2
                  }
                ]}>
                  <Text style={{
                    color: handleStatusColors(invoice?.invoice_status).color,
                    fontSize: 10,
                    fontWeight: 'bold'
                  }}>
                    {invoice?.invoice_status}
                  </Text>
                </View>
              )}
            </View>
            <View>
              <Text style={printstyles.headArabic}>طلب الخدمة</Text>
            </View>
          </View>
          <Image source={buInfo?.image} style={{ height: 70 }} alt="sdfsdg" />
        </View>
        <View style={[printstyles.gridContainer, { marginTop: -30 }]}>
          <View style={printstyles.col3}>
            <View style={printstyles.mtb3}>
              <Text style={printstyles.titleEng1}>
                Name / <Text style={printstyles.titleArabic1}>اسم </Text>
              </Text>
              <Text
                style={printstyles.titleArabic1}
              >{`${patientInfo?.first_name || ''} ${patientInfo?.middle_name || ''} ${patientInfo?.family_name || ''
                }`}</Text>
            </View>

            <View style={printstyles.mtb3}>
              <Text style={printstyles.titleEng1}>
                MRN / <Text style={printstyles.titleArabic1}>رقم الملف </Text>
              </Text>
              <Text style={printstyles.titleArabic1}>{`${patientInfo?.patient_mrn || '-'}`}</Text>
            </View>

            <View style={printstyles.mtb3}>
              <Text style={printstyles.titleEng1}>
                Nationality / <Text style={printstyles.titleArabic1}>الجنسية</Text>
              </Text>
              <Text style={printstyles.titleArabic1}>{`${patientInfo?.country_information?.name || '-'}`}</Text>
            </View>

            <View style={printstyles.mtb3}>
              <Text style={printstyles.titleEng1}>
                Identification No / <Text style={printstyles.titleArabic1}>رقم الهوية / الاقامة</Text>
              </Text>
              <Text style={printstyles.titleArabic1}>{`${patientInfo?.iqama_id_no || '-'}`}</Text>
            </View>

            <View style={printstyles.mtb3}>
              <Text style={printstyles.titleEng1}>
                Draft No. / <Text style={printstyles.titleArabic1}>رقم المسودة</Text>
              </Text>
              <Text style={printstyles.titleArabic1}>{`${invoice?.draft_number || '-'}`}</Text>
            </View>
            <View style={printstyles.mtb3}>
              <Text style={printstyles.titleEng1}>
                Draft Date / <Text style={printstyles.titleArabic1}>تاريخ المسودة</Text>
              </Text>

              <Text style={printstyles.titleArabic1}>
                {invoice?.create_date ? moment(invoice?.create_date).format('DD-MM-YYYY') : ''}
              </Text>
            </View>
          </View>

          <View style={printstyles.col3}>
            <View style={printstyles.mtb3}>
              <Text style={printstyles.titleEng1}>
                Created by: / <Text style={printstyles.titleArabic1}>أنشأه</Text>
              </Text>
              <Text style={printstyles.titleArabic1}>{`${invoice?.created_by_information?.name || '-'}`}</Text>
            </View>
          </View>

          <View style={printstyles.col3}>
            <Text style={printstyles.titleEng}>{buInfo?.name || ''}</Text>
            <Text style={printstyles.titleArabic1}>{`${buInfo?.address || '-'}`}</Text>
            <Text style={printstyles.titleEng1}>Vat Registration No.</Text>
            <Text style={printstyles.titleArabic1}>رقم تسجيل ضريبة القيمة المضافة</Text>
            <Text style={printstyles.titleArabic1}>{`${buInfo?.tax_number || ''}`}</Text>
            <View style={[{ marginTop: 20 }]}>
              <Text style={printstyles.titleEng}>
                Total due. / <Text style={printstyles.titleArabic1}>رقم اﻻﺟﻤﺎﻟﻲ اﻟﻤﺴﺘﺤﻖ </Text>
              </Text>
              <Text style={[printstyles.headEng, { marginTop: 2 }]}>
                <Image source={symbolSAR} style={{ height: 15, width: 15 }} /> <Text>{fNumber(invoice?.cash_invoice_information?.pending_amount || 0) || 0}</Text>
              </Text>
            </View>
          </View>
        </View>

        <View style={[printstyles.gridContainer, { marginTop: 10 }]}>
          {invoice?.practitioners?.length > 0 &&
            invoice?.practitioners?.map((i) => {
              return (
                <>
                  <View style={printstyles.col3}>
                    <View style={printstyles.mtb3}>
                      <Text style={printstyles.titleEng1}>
                        Practitioner / <Text style={printstyles.titleArabic1}>اسم الأخصائي / الدكتور </Text>
                      </Text>
                      <Text style={printstyles.titleArabic1}>{i?.staff_information?.name || ''}</Text>
                    </View>
                  </View>
                  <View style={printstyles.col3}>
                    <View style={printstyles.mtb3}>
                      <Text style={printstyles.titleEng1}>
                        Speciality / <Text style={printstyles.titleArabic1}>التخصص </Text>
                      </Text>
                      <Text style={printstyles.titleArabic1}>{i?.speciality_information?.name || ''}</Text>
                    </View>
                  </View>
                  <View style={printstyles.col3}>
                    <View style={printstyles.mtb3}>
                      <Text style={printstyles.titleEng1}>
                        Practitioner Type / <Text style={printstyles.titleArabic1}> </Text>
                      </Text>
                      <Text style={printstyles.titleArabic1}>{i?.type || ''}</Text>
                    </View>
                  </View>
                </>
              );
            })}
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
                <Text style={printstyles.subtitle2}>Description</Text>
                <Text style={printstyles.titleArabic1}> وصف الخدمات</Text>
              </View>
              <View style={[printstyles.tableCell_1, printstyles.alignCenter, printstyles.tableBorder]}>
                <Text style={printstyles.subtitle2}>Qty</Text>
                <Text style={printstyles.titleArabic1}> العدد</Text>
              </View>
              <View style={[printstyles.tableCell_4, printstyles.alignCenter, printstyles.tableBorder]}>
                <Text style={printstyles.subtitle2}>price</Text>
                <Text style={printstyles.titleArabic1}> السعر</Text>
              </View>
              <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                <Text style={printstyles.subtitle2}>Gross</Text>
                <Text style={printstyles.titleArabic1}> الإجمالي</Text>
              </View>
              <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                <Text style={printstyles.subtitle2}>Disc.(Amt)</Text>
                <Text style={printstyles.titleArabic1}> الخصم</Text>
              </View>

              {invoice?.cash_invoice_information?.citizen_vat_exemption <= 0 && (
                <>
                  <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                    <Text style={printstyles.subtitle2}>VAT(%)</Text>
                    <Text style={printstyles.titleArabic1}>نسبة ض ق م</Text>
                  </View>
                  <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                    <Text style={printstyles.subtitle2}>VAT(Amt)</Text>
                    <Text style={printstyles.titleArabic1}> ض ق م</Text>
                  </View>
                </>
              )}
              <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                <Text style={printstyles.subtitle2}>Net(Amt)</Text>
                <Text style={printstyles.titleArabic1}> الصافي المبلغ</Text>
              </View>
            </View>
          </View>

          <View style={printstyles.tableBody}>
            {invoice?.services?.length > 0 &&
              invoice?.services?.map((item, index) => (
                <View style={printstyles.tableRow} key={item?.id || index + 1}>
                  <View style={[printstyles.tableCell_3, printstyles.tableBorder]}>
                    <Text style={printstyles.titleArabic1}>{`SER - ${item?.code}`}</Text>
                  </View>
                  <View style={[printstyles.tableCell_5, printstyles.tableBorder]}>
                    <Text style={printstyles.titleArabic1}>{item?.english_description || ''}</Text>
                  </View>
                  <View style={[printstyles.tableCell_1, printstyles.alignCenter, printstyles.tableBorder]}>
                    <Text style={printstyles.titleArabic1}>{item?.quantity}</Text>
                  </View>
                  <View style={[printstyles.tableCell_4, printstyles.alignCenter, printstyles.tableBorder]}>
                    <Text style={printstyles.titleArabic1}>
                      <Text>{fNumber(item?.price || 0) || 0}</Text>
                    </Text>
                  </View>
                  <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                    <Text style={printstyles.titleArabic1}>
                      <Text>{fNumber(item?.gross_amount || 0) || 0}</Text>
                    </Text>
                  </View>
                  <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                    <Text style={printstyles.titleArabic1}>
                      <Text>{fNumber(item?.discount_amount || 0) || 0}</Text>
                    </Text>
                  </View>

                  {invoice?.cash_invoice_information?.citizen_vat_exemption <= 0 && (
                    <>
                      <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                        <Text style={printstyles.titleArabic1}>
                          <Text>{fNumber(item?.tax || 0) || 0}</Text>
                        </Text>
                      </View>
                      <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                        <Text style={printstyles.titleArabic1}>
                          <Text>{fNumber(item?.vat || 0) || 0}</Text>
                        </Text>
                      </View>
                    </>
                  )}
                  <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                    <Text style={printstyles.titleArabic1}>
                      <Text>{fNumber(item?.net_amount || 0) || 0}</Text>
                    </Text>
                  </View>
                </View>
              ))}
          </View>
        </View>

        <View style={[printstyles.tableRow1, printstyles.noBorder]}>
          <View style={printstyles.tableCell_4} />
          <View style={printstyles.tableCell_3} />
          <View style={printstyles.tableCell_3}>
            <View style={[printstyles.tableRow1, printstyles.noBorder]}>
              <View style={printstyles.tableCell_7} />
              <View style={printstyles.tableCell_5}>
                <Text style={[printstyles.lowerTitle]}>
                  Gross Amount / <Text style={printstyles.titleArabic1}>المبلغ الإجمالي</Text>
                </Text>
              </View>
              <View style={[printstyles.tableCell_4, printstyles.alignRight, printstyles.lowerTitle]}>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: "flex-end" }}>
                  <Image
                    src={symbolSAR}
                    style={{ marginRight: 3, width: "8px", height: "8px" }} // Adjust pixel value as needed
                  />
                  <Text style={printstyles.titleArabic1}>
                    {fNumber(invoice?.fObj?.gross_amount || 0) || 0}
                  </Text>
                </View>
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
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: "flex-end" }}>
                  <Image
                    src={symbolSAR}
                    style={{ marginRight: 3, width: "8px", height: "8px" }} // Adjust pixel value as needed
                  />
                  <Text style={printstyles.titleArabic1}>
                    {fNumber(invoice?.fObj?.discount_amount || 0) || 0}
                  </Text>
                </View>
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
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: "flex-end" }}>
                  <Image
                    src={symbolSAR}
                    style={{ marginRight: 3, width: "8px", height: "8px" }} // Adjust pixel value as needed
                  />
                  <Text style={printstyles.titleArabic1}>
                    {fNumber(invoice?.fObj?.before_vat || 0) || 0}
                  </Text>
                </View>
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
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: "flex-end" }}>
                  <Image
                    src={symbolSAR}
                    style={{ marginRight: 3, width: "8px", height: "8px" }} // Adjust pixel value as needed
                  />
                  <Text style={printstyles.titleArabic1}>
                    {fNumber(invoice?.fObj?.vat || 0) || 0}
                  </Text>
                </View>
              </View>
            </View>

            <View style={[printstyles.tableRow1, printstyles.noBorder]}>
              <View style={printstyles.tableCell_7} />
              <View style={printstyles.tableCell_5}>
                <Text style={[printstyles.lowerTitle]}>
                  Net Amount / <Text style={printstyles.titleArabic1}>ض ق م</Text>
                </Text>
              </View>
              <View style={[printstyles.tableCell_4, printstyles.alignRight, printstyles.lowerTitle]}>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: "flex-end" }}>
                  <Image
                    src={symbolSAR}
                    style={{ marginRight: 3, width: "8px", height: "8px" }} // Adjust pixel value as needed
                  />
                  <Text style={printstyles.titleArabic1}>
                    {fNumber(invoice?.fObj?.net_amount || 0) || 0}
                  </Text>
                </View>
              </View>
            </View>
            {invoice?.payment_method?.length > 0 &&
              invoice?.payment_method?.map((modeItem) => {
                return (
                  <>
                    <View style={[printstyles.tableRow1, printstyles.noBorder]}>
                      <View style={printstyles.tableCell_7} />
                      <View style={printstyles.tableCell_5}>
                        <Text style={[printstyles.lowerTitle]}>
                          Payment Mode / <Text style={printstyles.titleArabic1}>طريقه الدفع أ ولا</Text>
                        </Text>
                      </View>
                      <View style={[printstyles.tableCell_4, printstyles.alignRight, printstyles.lowerTitle]}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: "flex-end" }}>
                          <Image
                            src={symbolSAR}
                            style={{ marginRight: 3, width: "8px", height: "8px" }} // Adjust pixel value as needed
                          />
                          <Text style={printstyles.titleArabic1}>
                            {fNumber(modeItem?.payment_method || 0) || 0}
                          </Text>
                        </View>
                      </View>
                    </View>
                    <View style={[printstyles.tableRow1, printstyles.noBorder]}>
                      <View style={printstyles.tableCell_7} />
                      <View style={printstyles.tableCell_5}>
                        <Text style={[printstyles.lowerTitle]}>
                          Amount / <Text style={printstyles.titleArabic1}>طريقه الدفع المبلغ</Text>
                        </Text>
                      </View>
                      <View style={[printstyles.tableCell_4, printstyles.alignRight, printstyles.lowerTitle]}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: "flex-end" }}>
                          <Image
                            src={symbolSAR}
                            style={{ marginRight: 3, width: "8px", height: "8px" }} // Adjust pixel value as needed
                          />
                          <Text style={printstyles.titleArabic1}>
                            {fNumber(modeItem?.amount || 0) || 0}
                          </Text>
                        </View>
                        <Text style={printstyles.titleArabic1}>{modeItem?.amount || '-'}</Text>
                      </View>
                    </View>
                    <View style={[printstyles.tableRow1, printstyles.noBorder]}>
                      <View style={printstyles.tableCell_7} />
                      <View style={printstyles.tableCell_5}>
                        <Text style={[printstyles.lowerTitle]}>
                          Reference ID / <Text style={printstyles.titleArabic1}> الرقم المرجعي</Text>
                        </Text>
                      </View>
                      <View style={[printstyles.tableCell_4, printstyles.alignRight, printstyles.lowerTitle]}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: "flex-end" }}>
                          <Image
                            src={symbolSAR}
                            style={{ marginRight: 3, width: "8px", height: "8px" }} // Adjust pixel value as needed
                          />
                          <Text style={printstyles.titleArabic1}>
                            {fNumber(modeItem?.payment_transaction_id || 0) || 0}
                          </Text>
                        </View>
                      </View>
                    </View>
                  </>
                );
              })}
          </View>
        </View>

        {invoice?.paid_status === 'Paid' && (
          <View style={printstyles.paidStyle}>
            <View style={printstyles.StatusWrapper}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-evenly', width: '100%' }}>
                <Text>
                  <Image source={paidStatus} style={{ height: 150, width: 150 }} />
                </Text>
              </View>
            </View>
          </View>
        )}

        {invoice?.business_unit_information?.stamp && (
          <View style={printstyles.stampStyle}>
            <Image source={invoice?.business_unit_information?.stamp} style={{ height: 100, width: 100 }} />
          </View>
        )}

        {/* page numbering */}
        {printedName && (
          <Text style={printstyles.createdBy} fixed>
            {`Printed by: | ${printedName || ''} ${moment().format('lll')}`}
          </Text>
        )}
        <Text
          style={printstyles.pageNumber}
          render={({ pageNumber, totalPages }) => `Page ${pageNumber} of ${totalPages}`}
          fixed
        />
      </Page>
    </Document>
  );
}

// insurance and credit remove

CashDraft.propTypes = {
  invoice: PropTypes.object.isRequired,
};
