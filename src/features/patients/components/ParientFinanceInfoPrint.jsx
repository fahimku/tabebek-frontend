import PropTypes from 'prop-types';
import { Page, View, Text, Font, Image, Document } from '@react-pdf/renderer';
import { currencyFormate } from 'src/constants/helper';
import { pdfAbelFont, pdfTajawalMediumFont } from 'src/fonts/fonts';
import { fNumber } from 'src/utils/formatNumber';
import moment from 'moment';
import { printstyles } from 'src/assets/printStyles';

export default function PatientFinanceInfoPrint({ printObj, printedName, endDate, startDate, patientBalanceForward, businessUnitName }) {
  let debitTotal = 0;
  let creditTotal = 0;
  let balanceTotal = 0;
  const truncateToSixDecimals = (num) => {
    if (Math.abs(num) < 0.000001) return 0;
    return Math.floor(num * 1000000) / 1000000; // Truncates without rounding
  };

  const getFixedAmountBalance = (num) => {
    if (num === 0) return 0;
    return truncateToSixDecimals(num).toFixed(2); // Ensures display format
  };

  console.log({ printObj })

  const totalDebitPdf = printObj?.tableData?.length > 0 ? printObj?.tableData?.reduce((sum, row) => (row.type === 'Debit' ? sum + (row.amount || 0) : sum), 0) : 0;
  const totalCreditPdf = printObj?.tableData?.length > 0 ? printObj?.tableData?.reduce((sum, row) => (row.type === 'Credit' ? sum + (row.amount || 0) : sum), 0) : 0;
  const totalBalancePdf = totalCreditPdf - totalDebitPdf; // Or use your balance calculation logic
  const totalbalanceForward = patientBalanceForward?.due_balance - patientBalanceForward?.advance_balance;

  return (
    <Document>
      <Page style={printstyles.page}>
        <View style={[printstyles.gridContainer, printstyles.mb40]}>
          <View style={{ alignItems: 'right', flexDirection: 'column' }}>
            <Text style={[printstyles.headEng, { lineHeight: 1.2 }]}>Financial Information</Text>
            <Text style={printstyles.headArabic}>معلومات مالية</Text>
          </View>

          <Image source={printObj?.businessUnitInfo?.image} style={{ height: 70 }} alt="business unit image" />
        </View>

        <View style={[printstyles.gridContainer, { marginTop: -45 }]}>
          <View style={printstyles.col3}>
            <Text style={[printstyles.titleEng, { marginTop: -5 }]}>Patient Details:</Text>
            <View style={printstyles.mtb3}>
              <Text style={printstyles.titleEng1}>
                Name / <Text style={printstyles.titleArabic1}>الاسم </Text>
              </Text>
              <Text style={printstyles.titleArabic1}>{`${printObj?.first_name || ''} ${printObj?.middle_name || ''} ${printObj?.family_name || ''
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
        <View style={[printstyles.gridContainer, { marginTop: 0 }]}>
          <View style={printstyles.col3}>
            <View style={printstyles.mtb3}>
              <Text style={printstyles.titleEng1}>
                From Date / <Text style={printstyles.titleArabic1}>من تاريخ  </Text>
              </Text>
              <Text style={printstyles.titleArabic1}>{startDate || "-"}</Text>
            </View>
          </View>
          <View style={printstyles.col3}>
            <View style={printstyles.mtb3}>
              <Text style={printstyles.titleEng1}>
                to Date / <Text style={printstyles.titleArabic1}>إلي تاريخ  </Text>
              </Text>
              <Text style={printstyles.titleArabic1}>{endDate || "-"}</Text>
            </View>
          </View>
        </View>

        <View style={printstyles.table}>
          <View style={printstyles.tableHeader}>
            <View style={printstyles.tableRow}>
              <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                <Text style={printstyles.subtitle2}>Sr</Text>
                <Text style={printstyles.titleArabic1}>رقم التسلسل</Text>
              </View>
              <View style={[printstyles.tableCell_5, printstyles.alignCenter, printstyles.tableBorder]}>
                <Text style={printstyles.subtitle2}>Business Unit</Text>
                <Text style={printstyles.titleArabic1}> اسم المركز</Text>
              </View>
              <View style={[printstyles.tableCell_3, printstyles.alignCenter, printstyles.tableBorder]}>
                <Text style={printstyles.subtitle2}>Date</Text>
                <Text style={printstyles.titleArabic1}> التاريخ</Text>
              </View>
              <View style={[printstyles.tableCell_5, printstyles.alignCenter, printstyles.tableBorder]}>
                <Text style={printstyles.subtitle2}>Transaction</Text>
                <Text style={printstyles.titleArabic1}> العملية</Text>
              </View>
              <View style={[printstyles.tableCell_1, printstyles.alignCenter, printstyles.tableBorder]}>
                <Text style={printstyles.subtitle2}>Debit</Text>
                <Text style={printstyles.titleArabic1}> مدين</Text>
              </View>

              <View style={[printstyles.tableCell_1, printstyles.alignCenter, printstyles.tableBorder]}>
                <Text style={printstyles.subtitle2}>Credit</Text>
                <Text style={printstyles.titleArabic1}> دائن</Text>
              </View>
              <View style={[printstyles.tableCell_1, printstyles.alignCenter, printstyles.tableBorder]}>
                <Text style={printstyles.subtitle2}>Balance</Text>
                <Text style={printstyles.titleArabic1}>الرصيد المستحق</Text>
              </View>
            </View>
          </View>
          <View style={printstyles.tableBody}>
            {patientBalanceForward && (
              <View style={printstyles.tableRow}>
                <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                  <Text style={printstyles.titleArabic1}>{1}</Text>
                </View>
                <View style={[printstyles.tableCell_5, printstyles.alignCenter, printstyles.tableBorder]}>
                  <Text style={printstyles.titleArabic1}>{businessUnitName || '-'}</Text>
                </View>
                <View style={[printstyles.tableCell_3, printstyles.alignCenter, printstyles.tableBorder]}>
                  <Text style={printstyles.titleArabic1}>{patientBalanceForward?.create_date ? moment(patientBalanceForward?.create_date).format('DD-MM-YYYY') : "-"}</Text>
                </View>
                <View style={[printstyles.tableCell_5, printstyles.alignCenter, printstyles.tableBorder]}>
                  <Text style={printstyles.titleArabic1}>
                    Balance Forward
                  </Text>

                </View>
                <View style={[printstyles.tableCell_1, printstyles.alignCenter, printstyles.tableBorder]}>
                  <Text style={printstyles.titleArabic1}>{fNumber(patientBalanceForward?.due_balance)}</Text>
                </View>
                <View style={[printstyles.tableCell_1, printstyles.alignCenter, printstyles.tableBorder]}>
                  <Text style={printstyles.titleArabic1}>{fNumber(patientBalanceForward?.advance_balance)}</Text>
                </View>
                <View style={[printstyles.tableCell_1, printstyles.alignCenter, printstyles.tableBorder]}>
                  <Text style={printstyles.titleArabic1}>{totalbalanceForward < 0 ? `(${Math.abs(getFixedAmountBalance(totalbalanceForward))})` : getFixedAmountBalance(totalbalanceForward)}</Text>
                </View>
              </View>
            )}
            {printObj?.tableData?.map((item, index) => {
              // debitTotal = debitTotal + item?.debit === '' ? 0 : item?.debit;
              // balanceTotal = balanceTotal + item?.balance === '' ? 0 : item?.balance;
              // creditTotal = creditTotal + item?.credit === '' ? 0 : item?.credit;
              var debitTotal = item?.type === 'Debit' ? item?.amount : 0;
              var creditTotal = item?.type === 'Credit' ? item?.amount : 0;
              const balanceValue = item?.balance === '' ? 0 : truncateToSixDecimals(item?.balance);
              return (
                <>
                  <View style={printstyles.tableRow} key={item?.id}>
                    <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                      <Text style={printstyles.titleArabic1}>{patientBalanceForward ? index + 2 : index + 1}</Text>
                    </View>
                    <View style={[printstyles.tableCell_5, printstyles.alignCenter, printstyles.tableBorder]}>
                      <Text style={printstyles.titleArabic1}>{item?.business_unit_information?.name || '-'}</Text>
                    </View>
                    <View style={[printstyles.tableCell_3, printstyles.alignCenter, printstyles.tableBorder]}>
                      <Text style={printstyles.titleArabic1}>{item?.create_date ? moment(item?.create_date).format('DD-MM-YYYY') : "-"}</Text>
                    </View>
                    <View style={[printstyles.tableCell_5, printstyles.alignCenter, printstyles.tableBorder]}>
                      <Text style={printstyles.titleArabic1}>
                        {item?.transaction_type === "Invoice"
                          ? `Invoice No. ${item?.code}`
                          : item?.transaction_type === "Receipt"
                            ? `Receipt No. ${item?.code}`
                            : item?.transaction_type === "Pay Receipt"
                              ? `Pay No. ${item?.code}`
                              : item?.transaction_type === "Transfer Amount"
                                ? `Balance Transfer to ${item?.patient_mrn ? item?.patient_mrn + " - " : ""}${item?.first_name || ""} ${item?.middle_name || ""} ${item?.family_name || ""}`
                                : item?.transaction_type === "Receive Amount"
                                  ? `Balance Transfer from ${item?.patient_mrn ? item?.patient_mrn + " - " : ""}${item?.first_name || ""} ${item?.middle_name || ""} ${item?.family_name || ""}`
                                  : item?.transaction_type === "Debit Opening Balance" || item?.transaction_type === "Credit Opening Balance"
                                    ? item?.opening_balance_description || ""
                                    : "-"}
                      </Text>

                    </View>
                    <View style={[printstyles.tableCell_1, printstyles.alignCenter, printstyles.tableBorder]}>
                      <Text style={printstyles.titleArabic1}>{fNumber(debitTotal)}</Text>
                    </View>
                    <View style={[printstyles.tableCell_1, printstyles.alignCenter, printstyles.tableBorder]}>
                      <Text style={printstyles.titleArabic1}>{fNumber(creditTotal)}</Text>
                    </View>
                    <View style={[printstyles.tableCell_1, printstyles.alignCenter, printstyles.tableBorder]}>
                      <Text style={printstyles.titleArabic1}>{balanceValue < 0 ? `(${Math.abs(getFixedAmountBalance(balanceValue))})` : getFixedAmountBalance(balanceValue)}</Text>
                    </View>
                  </View>
                </>
              );
            })}
            <View style={printstyles.tableRow}>
              <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                <Text style={printstyles.titleArabic1}></Text>
              </View>
              <View style={[printstyles.tableCell_5, printstyles.alignCenter, printstyles.tableBorder]}>
                <Text style={printstyles.titleArabic1}></Text>
              </View>
              <View style={[printstyles.tableCell_3, printstyles.alignCenter, printstyles.tableBorder]}>
                <Text style={printstyles.titleArabic1}></Text>
              </View>
              <View style={[printstyles.tableCell_5, printstyles.alignCenter, printstyles.tableBorder]}>
                <Text style={printstyles.titleArabic1}>
                  Total
                </Text>

              </View>
              <View style={[printstyles.tableCell_1, printstyles.alignCenter, printstyles.tableBorder]}>
                <Text style={printstyles.titleArabic1}>{fNumber(totalDebitPdf)}</Text>
              </View>
              <View style={[printstyles.tableCell_1, printstyles.alignCenter, printstyles.tableBorder]}>
                <Text style={printstyles.titleArabic1}>{fNumber(totalCreditPdf)}</Text>
              </View>
              <View style={[printstyles.tableCell_1, printstyles.alignCenter, printstyles.tableBorder]}>
                <Text style={printstyles.titleArabic1}>{totalBalancePdf > 0 ? `(${Math.abs(getFixedAmountBalance(totalBalancePdf))})` : Math.abs(getFixedAmountBalance(totalBalancePdf))}</Text>
              </View>
            </View>
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 20 }}>
            {printObj?.businessUnitInfo?.signature && (
              <Image
                source={printObj?.businessUnitInfo?.signature || '-'}
                style={{ height: 70, marginRight: 2 }}
              />
            )}
            {printObj?.businessUnitInfo?.stamp && (
              <Image source={printObj?.businessUnitInfo?.stamp || '-'} style={{ height: 70, marginLeft: 2 }} />
            )}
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