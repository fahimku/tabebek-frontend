import PropTypes from 'prop-types';
import { Page, View, Text, Image, Document } from '@react-pdf/renderer';
import { getDateFormate, getToday } from 'src/constants/helper';
import { printstyles } from 'src/assets/printStyles';
import SOPaymentPrintTable from './SOPaymentPrintTable';
import SimplePaymentPrintTable from './SimplePaymentPrintTable';
import moment from 'moment';
import PaymentTypePayPrintTable from './PaymentTypePayPrintTable';

// ----------------------------------------------------------------------

export default function PaymentPrint({ invoice, printedName = '' }) {
  var SOArr =
    invoice?.service_order && invoice?.receipt_status === 'Draft' ? [invoice?.service_order] : invoice?.service_order;
  // var invArr =
  //   invoice?.receipt_invoice && invoice?.receipt_status === 'Draft' && invoice?.section === 'Invoice'
  //     ? [invoice?.receipt_invoice]
  //     : invoice?.receipt_invoice;
  console.log({ invoice });

  // console.log(invoice?.section === 'Pay', invoice?.advance_service?.length, 'helo::::');s
  const paymentType = invoice?.receipt_status === 'Approved' ? 'Payment' : 'Draft';
  const advanceArr = invoice?.advance_service || invoice?.advance_entry || [];

  return (
    <Document>
      <Page style={printstyles?.page}>
        <View style={[printstyles?.gridContainer, printstyles?.mb40]}>
          <View style={{ alignItems: 'right', flexDirection: 'column' }}>
            <Text style={[printstyles?.headEng, { lineHeight: 1.2 }]}>
              {invoice?.receipt_status === 'Approved' ? 'Payment' : 'Draft Payment'}
            </Text>
            <Text style={printstyles?.headArabic}> {invoice?.pay_receipts?.length > 0 ? 'سند الدفع' : 'سند قبض'} </Text>
          </View>
          {invoice?.business_unit_information && (
            <Image
              source={invoice?.business_unit_information?.image}
              style={{ height: 70 }}
              alt="business Unit Image"
            />
          )}
        </View>
        <View style={[printstyles?.gridContainer, { marginTop: -30 }]}>
          <View style={printstyles?.col3}>
            <View style={printstyles?.mtb3}>
              <Text style={printstyles?.titleEng1}>
                Patient Name / <Text style={printstyles?.titleArabic1}>اسم المريض </Text>
              </Text>
              <Text
                style={printstyles?.titleArabic1}
              >{`${invoice?.patient_informations?.first_name || ''} ${invoice?.patient_informations?.middle_name || ''} ${
                invoice?.patient_informations?.family_name || ''
              } `}</Text>
            </View>

            <View style={printstyles?.mtb3}>
              <Text style={printstyles?.titleEng1}>
                MRN / <Text style={printstyles?.titleArabic1}>رقم الملف </Text>
              </Text>
              <Text style={printstyles?.titleArabic1}>{`${invoice?.patient_informations?.patient_mrn || '-'}`}</Text>
            </View>

            <View style={printstyles?.mtb3}>
              <Text style={printstyles?.titleEng1}>
                Identification No / <Text style={printstyles?.titleArabic1}>رقم الهوية / الاقامة</Text>
              </Text>
              <Text style={printstyles?.titleArabic1}>{`${invoice?.patient_informations?.iqama_id_no || '-'}`}</Text>
            </View>

            <View style={printstyles?.mtb3}>
              <Text style={printstyles?.titleEng1}>
                Nationality / <Text style={printstyles?.titleArabic1}>الجنسية</Text>
              </Text>
              <Text
                style={printstyles?.titleArabic1}
              >{`${invoice?.patient_informations?.country_information?.name || '-'}`}</Text>
            </View>
          </View>
          <View style={printstyles?.col3}>
            {/* <Text style={[printstyles?.titleEng, { marginTop: -5 }]}>Receipt Detail:</Text> */}
            <View style={printstyles?.mtb3}>
              <Text style={printstyles?.titleEng1}>
                {paymentType} Number / <Text style={printstyles?.titleArabic1}>رقم الدفع </Text>
              </Text>
              <Text style={printstyles?.titleArabic1}>
                {paymentType === 'Payment' ? invoice?.receipt_number : invoice?.draft_number}
              </Text>
            </View>

            <View style={printstyles?.mtb3}>
              <Text style={printstyles?.titleEng1}>
                {paymentType} Date / <Text style={printstyles?.titleArabic1}>تاريخ الدفع</Text>
              </Text>
              <Text style={printstyles?.titleArabic1}>
                {getDateFormate(new Date(invoice?.create_date || getToday())) || '-'}
              </Text>
            </View>

            <View style={printstyles?.mtb3}>
              <Text style={printstyles?.titleEng1}>
                {paymentType} Type / <Text style={printstyles?.titleArabic1}>نوع الدفع</Text>
              </Text>
              <Text style={printstyles?.titleArabic1}>{`${
                invoice?.create_advance_receipt ? 'Advance Receipt' : 'Receipt'
              }`}</Text>
            </View>
          </View>
          <View style={printstyles?.col3}>
            <Text style={printstyles?.titleEng}>{invoice?.business_unit_information?.name}</Text>
            <Text style={printstyles?.titleArabic1}>{`${invoice?.business_unit_information?.address}` || '-'}</Text>
            <Text style={printstyles?.titleEng1}>Vat Registration No.</Text>
            <Text style={printstyles?.titleArabic1}>رقم تسجيل ضريبة القيمة المضافة</Text>
            <Text style={printstyles?.titleArabic1}>{`${invoice?.business_unit_information?.tax_number}` || '-'}</Text>
          </View>
        </View>
        {invoice?.practitioners?.map((docItem) => {
          return (
            <View style={[printstyles.gridContainer, { marginTop: 3, marginBottom: 3 }]}>
              <View style={printstyles.col3}>
                <View style={printstyles.mtb3}>
                  <Text style={printstyles.titleEng1}>
                    Practitioner / <Text style={printstyles.titleArabic1}>اسم الأخصائي / الدكتور </Text>
                  </Text>
                  <Text style={printstyles.titleArabic1}>{docItem?.staff_information?.name || ''}</Text>
                </View>
              </View>
              {/* <View style={printstyles.col3}>
                <View style={printstyles.mtb3}>
                  <Text style={printstyles.titleEng1}>
                    Speciality / <Text style={printstyles.titleArabic1}>التخصص </Text>
                  </Text>
                  <Text style={printstyles.titleArabic1}>{docItem?.speciality_information?.name || ''}</Text>
                </View>
              </View> */}
              <View style={printstyles.col3} />
              <View style={printstyles.col3} />
            </View>
          );
        })}

        {(invoice?.type === 'Receive' || invoice?.section === 'Invoice') && invoice?.receipt_invoice?.length > 0 && (
          <SimplePaymentPrintTable invoice={invoice} />
        )}

        {invoice?.type === 'Pay' && advanceArr?.length > 0 && <PaymentTypePayPrintTable invoice={invoice} />}

        {invoice?.section === 'Service Order' && SOArr && SOArr?.length > 0 && (
          <SOPaymentPrintTable invoice={invoice} />
        )}

        {/* page numbering */}
        <Text style={printstyles?.createdBy} fixed>
          {`Printed by: | ${printedName || ''} ${moment().format('lll')}`}
        </Text>
        <Text
          style={printstyles?.pageNumber}
          render={({ pageNumber, totalPages }) => `Page ${pageNumber || ''} of ${totalPages || ''}`}
          fixed
        />
      </Page>
    </Document>
  );
}

PaymentPrint.propTypes = {
  invoice: PropTypes.object.isRequired,
};
