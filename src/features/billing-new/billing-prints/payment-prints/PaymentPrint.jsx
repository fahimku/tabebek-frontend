import PropTypes from 'prop-types';
import { Page, View, Text, Image, Document } from '@react-pdf/renderer';
import { getDateFormate, getToday } from 'src/constants/helper';
import { printstyles } from 'src/assets/printStyles';
import SOPaymentPrintTable from './SOPaymentPrintTable';
import AdvancePaymentPrintTable from './AdvancePaymentPrintTable';
import SimplePaymentPrintTable from './SimplePaymentPrintTable';
import moment from 'moment';

// ----------------------------------------------------------------------

export default function PaymentPrint({ invoice, printedName = '' }) {
  // console.log(invoice);

  const paymentType = invoice?.receipt_status === 'Approved' ? 'Payment' : 'Draft';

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
          <Image source={invoice?.business_unit_information?.image} style={{ height: 70 }} alt="business Unit Image" />
        </View>
        <View style={[printstyles?.gridContainer, { marginTop: -30 }]}>
          <View style={printstyles?.col3}>
            <View style={printstyles?.mtb3}>
              <Text style={printstyles?.titleEng1}>
                Patient Name / <Text style={printstyles?.titleArabic1}>اسم المريض </Text>
              </Text>
              <Text
                style={printstyles?.titleArabic1}
              >{`${invoice?.patient_information?.first_name || ''} ${invoice?.patient_information?.middle_name || ''} ${
                invoice?.patient_information?.family_name || ''
              } `}</Text>
            </View>

            <View style={printstyles?.mtb3}>
              <Text style={printstyles?.titleEng1}>
                MRN / <Text style={printstyles?.titleArabic1}>رقم الملف </Text>
              </Text>
              <Text style={printstyles?.titleArabic1}>{`${invoice?.patient_information?.patient_mrn || '-'}`}</Text>
            </View>

            <View style={printstyles?.mtb3}>
              <Text style={printstyles?.titleEng1}>
                Identification No / <Text style={printstyles?.titleArabic1}>رقم الهوية / الاقامة</Text>
              </Text>
              <Text style={printstyles?.titleArabic1}>{`${invoice?.patient_information?.iqama_id_no || '-'}`}</Text>
            </View>

            <View style={printstyles?.mtb3}>
              <Text style={printstyles?.titleEng1}>
                Nationality / <Text style={printstyles?.titleArabic1}>الجنسية</Text>
              </Text>
              <Text
                style={printstyles?.titleArabic1}
              >{`${invoice?.patient_information?.country_information?.name || '-'}`}</Text>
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
            <Text style={printstyles?.subTitleArabic}>{`${invoice?.business_unit_information?.address}` || '-'}</Text>
            <Text style={printstyles?.titleEng1}>Vat Registration No.</Text>
            <Text style={printstyles?.titleArabic1}>رقم تسجيل ضريبة القيمة المضافة</Text>
            <Text style={printstyles?.titleArabic1}>{`${invoice?.business_unit_information?.tax_number}` || '-'}</Text>
          </View>
        </View>

        {invoice?.create_advance_receipt ? (
          invoice?.advance_service?.length > 0 && <AdvancePaymentPrintTable invoice={invoice} />
        ) : (
          <SimplePaymentPrintTable invoice={invoice} />
        )}
        {invoice?.service_order?.length > 0 && <SOPaymentPrintTable invoice={invoice} />}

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
