import { Document, Page, PDFViewer, StyleSheet, Text, View } from '@react-pdf/renderer';
import { useSelector } from 'react-redux';

const EligilibilityPrint = () => {
  const { eligibilityData } = useSelector((state) => state.AppointmentSlice);
  const memberInfo = eligibilityData?.TransactionWrapper?.EligibilitySubmissionResponse?.MemberInfo;
  const coverageInfo = eligibilityData?.TransactionWrapper?.EligibilitySubmissionResponse?.CoverageInfo?.benefit;
  const status = eligibilityData?.TransactionWrapper?.EligibilitySubmissionResponse?.Status;
  const dept =
    eligibilityData?.TransactionWrapper?.EligibilitySubmissionResponse?.RequestedData?.VisitInformation?.departmentCode;
  // console.log(memberInfo);

  return (
    <PDFViewer style={{ width: '100%', height: '100vh' }}>
      <Document>
        <Page style={styles.body}>
          <Text style={styles.title} fixed>
            General Information
          </Text>
          <View style={styles.table}>
            <View style={[styles.row, styles.header]}>
              <Text style={[styles.row1, styles.head]}>Eligilibility Refrence Number</Text>
              <Text style={[styles.row2, styles.head]}>Status</Text>
              <Text style={[styles.row3, styles.head]}>Department</Text>
              <Text style={[styles.row3, styles.head]}></Text>
            </View>
            <View style={styles.row} wrap={false}>
              <Text style={styles.row1}>{status?.referenceNumber}</Text>
              <Text style={styles.row2}>{status?.statusCode}</Text>
              <Text style={styles.row3}>{dept}</Text>
              <Text style={styles.row3}></Text>
            </View>

            <View style={[styles.row, styles.header]}>
              <Text style={[styles.row5, styles.head]}>Message</Text>
            </View>
            <View style={styles.row} wrap={false}>
              <Text style={styles.row6}>{status?.statusDescription}</Text>
            </View>
          </View>

          <Text style={styles.title} fixed>
            Member Information
          </Text>
          <View style={styles.table}>
            <View style={[styles.row, styles.header]}>
              <Text style={[styles.row1, styles.head]}>Member ID</Text>
              <Text style={[styles.row2, styles.head]}>Member Name</Text>
              <Text style={[styles.row3, styles.head]}>Gender</Text>
              <Text style={[styles.row4, styles.head]}>Date of Birth</Text>
              <Text style={[styles.row4, styles.head]}>Marital Status</Text>
            </View>
            <View style={styles.row} wrap={false}>
              <Text style={styles.row1}>{memberInfo?.memberID}</Text>
              <Text style={styles.row2}>{memberInfo?.fullName}</Text>
              <Text style={styles.row3}>{memberInfo?.Gender}</Text>
              <Text style={styles.row4}>{memberInfo?.DOB}</Text>
              <Text style={styles.row4}>M status</Text>
            </View>
            <View style={[styles.row, styles.header]}>
              <Text style={[styles.row1, styles.head]}>Member Type</Text>
              <Text style={[styles.row2, styles.head]}>Class</Text>
              <Text style={[styles.row3, styles.head]}>Member Since</Text>
              <Text style={[styles.row4, styles.head]}>Expiry Date</Text>
              <Text style={[styles.row4, styles.head]}></Text>
            </View>
            <View style={styles.row} wrap={false}>
              <Text style={styles.row1}>type</Text>
              <Text style={styles.row2}>{memberInfo?.memberClass}</Text>
              <Text style={styles.row3}>{memberInfo?.startDate}</Text>
              <Text style={styles.row4}>{memberInfo?.endDate}</Text>
              <Text style={styles.row4}></Text>
            </View>
            <View style={[styles.row, styles.header]}>
              <Text style={[styles.row1, styles.head]}>Policy Number</Text>
              <Text style={[styles.row2, styles.head]}>National Id/Iqma No</Text>
              <Text style={[styles.row3, styles.head]}>Policy Holder Name</Text>
              <Text style={[styles.row4, styles.head]}>Plan Type</Text>
              <Text style={[styles.row4, styles.head]}></Text>
            </View>
            <View style={styles.row} wrap={false}>
              <Text style={styles.row1}>{memberInfo?.policyNumber}</Text>
              <Text style={styles.row2}>{memberInfo?.IDNumber}</Text>
              <Text style={styles.row3}>{memberInfo?.policyHolderName}</Text>
              <Text style={styles.row4}>{memberInfo?.planType}</Text>
              <Text style={styles.row4}></Text>
            </View>
          </View>

          <Text style={styles.title} fixed>
            Treatment and Coverage Information
          </Text>
          <View style={styles.table}>
            <View style={[styles.row, styles.header]}>
              <Text style={[styles.row1, styles.head]}>Max. Consult. Fee</Text>
              <Text style={[styles.row2, styles.head]}>Approval Limit</Text>
              <Text style={[styles.row3, styles.head]}>Approval Threshold</Text>
              <Text style={[styles.row4, styles.head]}>Deductible</Text>
              <Text style={[styles.row4, styles.head]}>Deductible Desc.</Text>
            </View>
            <View style={styles.row} wrap={false}>
              <Text style={styles.row1}>221312312</Text>
              <Text style={styles.row2}>{coverageInfo?.approvalLimit}</Text>
              <Text style={styles.row3}>{`${coverageInfo?.approvalThreshold?.value} SAR`}</Text>
              <Text style={styles.row4}>{`${coverageInfo?.patientShare?.value} %`}</Text>
              <Text style={styles.row4}>{coverageInfo?.benefitDescription}</Text>
            </View>
            <View style={[styles.row, styles.header]}>
              <Text style={[styles.row1, styles.head]}>Deductible to be Collected</Text>
              <Text style={[styles.row2, styles.head]}>Generic and Irreplaceable Brand</Text>
              <Text style={[styles.row3, styles.head]}>Replaceable Brand</Text>
              <Text style={[styles.row3, styles.head]}></Text>
            </View>
            <View style={styles.row} wrap={false}>
              <Text style={styles.row1}>yes</Text>
              {/* <Text style={styles.row2}>{coverageInfo?.CEC?.Coverage?.slice(47, 61)}</Text>
              <Text style={styles.row3}>{coverageInfo?.CEC?.Coverage?.slice(95, 111)}</Text> */}
              <Text style={styles.row3}></Text>
            </View>
            <View style={[styles.row, styles.header]}>
              <Text style={[styles.row5, styles.head]}>Special Coverage Information</Text>
            </View>
            <View style={styles.row} wrap={false}>
              <Text style={styles.row6}></Text>
            </View>
          </View>

          {/* page numbering */}
          <Text
            style={styles.pageNumber}
            render={({ pageNumber, totalPages }) => `${pageNumber} / ${totalPages}`}
            fixed
          />
        </Page>
      </Document>
    </PDFViewer>
  );
};

// Font.register({
//   family: 'Oswald',
//   src: 'https://fonts.gstatic.com/s/oswald/v13/Y_TKV6o8WovbUd3m_X9aAA.ttf',
// });

const styles = StyleSheet.create({
  body: {
    paddingTop: 35,
    paddingBottom: 65,
    paddingHorizontal: 25,
  },
  title: {
    fontSize: 14,
    margin: '16px 0',
  },
  pageNumber: {
    position: 'absolute',
    fontSize: 12,
    bottom: 30,
    left: 0,
    right: 0,
    textAlign: 'center',
    color: 'grey',
  },
  // table

  table: {
    width: '100%',
    border: '1px solid #EBEAEA',
  },
  head: {
    fontSize: '10px',
    backgroundColor: '#EBEAEA',
    paddingTop: 'auto !important',
    paddingBottom: 'auto !important',
  },
  row: {
    display: 'flex',
    flexDirection: 'row',
    fontSize: '16px',
    borderTop: '1px solid #EEE',
  },
  header: {
    borderTop: 'none',
  },
  bold: {
    fontWeight: 'bold',
  },
  // So Declarative and unDRY 👌
  row1: {
    width: '35%',
    fontSize: '10px',
    padding: '5px',
    paddingTop: '10px',
    paddingBottom: '10px',
  },
  row2: {
    width: '20%',
    fontSize: '10px',
    padding: '5px',
    paddingTop: '10px',
    paddingBottom: '10px',
  },
  row3: {
    width: '30%',
    fontSize: '10px',
    padding: '5px',
    paddingTop: '10px',
    paddingBottom: '10px',
  },
  row4: {
    width: '20%',
    fontSize: '10px',
    padding: '5px',
    paddingTop: '10px',
    paddingBottom: '10px',
  },
  row5: {
    width: '100%',
    fontSize: '10px',
    padding: '5px',
    paddingTop: '10px',
    paddingBottom: '10px',
  },
  row6: {
    width: '100%',
    fontSize: '10px',
    padding: '5px',
    paddingTop: '10px',
    paddingBottom: '10px',
  },
});

export default EligilibilityPrint;
