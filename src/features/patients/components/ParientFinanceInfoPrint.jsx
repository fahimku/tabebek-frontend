import PropTypes from 'prop-types';
import { Page, View, Text, Font, Image, Document } from '@react-pdf/renderer';
import { currencyFormate } from 'src/constants/helper';
import { pdfAbelFont, pdfTajawalMediumFont } from 'src/fonts/fonts';
import { fNumber } from 'src/utils/formatNumber';
import moment from 'moment';
import { printstyles } from 'src/features/billing-new/billing-prints/style';

export default function PatientFinanceInfoPrint({ printObj, printedName }) {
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
            <View style={printstyles.mtb3}></View>
            <View style={printstyles.mtb3}></View>
          </View>
          <View style={[printstyles.col3, { marginTop: 20 }]}>
            <Text style={printstyles.titleEng}>{printObj?.business_unit_information?.name}</Text>
          </View>
        </View>

        <View style={printstyles.table}>
          <View style={printstyles.tableHeader}>
            <View style={printstyles.tableRow}>
              <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                <Text style={printstyles.subtitle2}>Sr</Text>
                <Text style={printstyles.titleArabic1}>الكود</Text>
              </View>
              <View style={[printstyles.tableCell_5, printstyles.alignCenter, printstyles.tableBorder]}>
                <Text style={printstyles.subtitle2}>Business Unit</Text>
                <Text style={printstyles.titleArabic1}> وصف الخدمات</Text>
              </View>
              <View style={[printstyles.tableCell_3, printstyles.alignCenter, printstyles.tableBorder]}>
                <Text style={printstyles.subtitle2}>Date</Text>
                <Text style={printstyles.titleArabic1}> العدد</Text>
              </View>
              <View style={[printstyles.tableCell_5, printstyles.alignCenter, printstyles.tableBorder]}>
                <Text style={printstyles.subtitle2}>Transaction</Text>
                <Text style={printstyles.titleArabic1}> السعر الواحده</Text>
              </View>
              <View style={[printstyles.tableCell_1, printstyles.alignCenter, printstyles.tableBorder]}>
                <Text style={printstyles.subtitle2}>Debit</Text>
                <Text style={printstyles.titleArabic1}> الإجمالي القيمة</Text>
              </View>

              <View style={[printstyles.tableCell_1, printstyles.alignCenter, printstyles.tableBorder]}>
                <Text style={printstyles.subtitle2}>Credit</Text>
                <Text style={printstyles.titleArabic1}> الخصم</Text>
              </View>
              <View style={[printstyles.tableCell_1, printstyles.alignCenter, printstyles.tableBorder]}>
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
                    <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                      <Text style={printstyles.titleArabic1}>{index + 1}</Text>
                    </View>
                    <View style={[printstyles.tableCell_5, printstyles.tableBorder]}>
                      <Text style={printstyles.titleArabic1}>{item?.business_unit || '-'}</Text>
                    </View>
                    <View style={[printstyles.tableCell_3, printstyles.alignCenter, printstyles.tableBorder]}>
                      <Text style={printstyles.titleArabic1}>{item?.date}</Text>
                    </View>
                    <View style={[printstyles.tableCell_5, printstyles.tableBorder]}>
                      <Text style={printstyles.titleArabic1}>{item?.transaction || '-'}</Text>
                    </View>
                    <View style={[printstyles.tableCell_1, printstyles.alignCenter, printstyles.tableBorder]}>
                      <Text style={printstyles.titleArabic1}>{fNumber(item?.debit)}</Text>
                    </View>
                    <View style={[printstyles.tableCell_1, printstyles.alignCenter, printstyles.tableBorder]}>
                      <Text style={printstyles.titleArabic1}>{fNumber(item?.credit)}</Text>
                    </View>
                    <View style={[printstyles.tableCell_1, printstyles.alignCenter, printstyles.tableBorder]}>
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
