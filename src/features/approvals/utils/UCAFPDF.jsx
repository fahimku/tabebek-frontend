import { Page, View, Text, Image, Document, StyleSheet } from '@react-pdf/renderer';
import moment from 'moment';

// Define styles
const styles = StyleSheet.create({
  heading: {
    fontSize: 24,
    textAlign: 'center',
    textTransform: 'uppercase',
    color: '#000',
    fontWeight: 700,
  },
  flexRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
    marginBottom: 2,
  },
  flexColumn: {
    flexDirection: 'column',
  },
  cardStyle: {
    padding: '8px 16px',
    border: '2px solid black',
    borderRadius: 15,
    width: '49.5%',
  },
  title: {
    fontWeight: 700,
    fontSize: 10,
    color: '#000',
    marginBottom: 5,
  },
  dottedLine: {
    borderBottom: '1px dashed #5f5f5f',
    marginBottom: 5,
    fontWeight: 'bold',
    width: '100%',
  },
  s1textLabel: {
    fontWeight: 'normal',
    color: '#a4a4a4',
  },
  mt2: {
    marginTop: 10,
  },
  page: {
    paddingTop: 20,
    paddingBottom: 30,
    paddingHorizontal: 10,
    fontSize: 9,
    lineHeight: 1.6,
    fontFamily: 'IBM Plex Sans Arabic',
    backgroundColor: '#fff',
    textTransform: 'capitalize',
  },

  card: {
    border: '2px solid #000',
    borderRadius: 15,
    padding: 10,
    marginTop: 10,
    marginBottom: 10,
  },
  emergencyCasStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    border: '1px solid #000',
    borderRadius: 15,
    padding: 1,
    width: '70%',
    fontSize: 10,
    paddingRight: 1,
  },
  checkItem: {
    flexDirection: 'row',
    alignItems: 'center',
    fontSize: 10,
    paddingRight: 5,
  },
  textLabel: {
    fontSize: 10,
    fontWeight: 'normal',
    marginRight: 2,
  },
  table: {
    display: 'table',
    width: 'auto',
    marginTop: 10,
  },
  tableRow: {
    flexDirection: 'row',
  },
  tableCell: {
    borderTop: '0.3px solid #000',
    borderLeft: '0.3px solid #000',
    borderBottom: '0.3px solid #000',
    borderRight: '0.3px solid #000',
    padding: 5,
    flex: 1,
    textAlign: 'center',
    fontSize: 10,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: 5,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginTop: 10,
  },
  text: {
    marginBottom: 10,
    fontSize: 9,
    lineHeight: 1.3,
  },
  signatureSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  line: {
    width: 100,
    borderBottomWidth: 1,
    borderColor: '#000',
  },

  insSec: {
    marginTop: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: '#000',
    borderRadius: 5,
  },
  insRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  checkboxGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 10,
    height: 10,
    borderWidth: 1,
    borderColor: '#000',
    marginRight: 5,
  },
  commentLine: {
    marginTop: 10,
    borderBottomWidth: 1,
    borderColor: '#000',
  },
  footer: {
    left: 0,
    right: 0,
    bottom: 0,
    padding: 24,
    margin: 'auto',
    borderTopWidth: 1,
    borderStyle: 'solid',
    position: 'absolute',
    borderColor: '#DFE3E8',
  },
  pageNumber: {
    position: 'absolute',
    fontSize: 8,
    bottom: 5,
    right: 10,
    textAlign: 'right',
    color: '#a4a4a4',
  },
  createdBy: {
    position: 'absolute',
    fontSize: 8,
    bottom: 5,
    left: 10,
    textAlign: 'left',
    color: '#a4a4a4',
  },
});
// React-PDF Component
export default function UCAFPDF({
  printObj,
  printedName,
  bp,
  pulse,
  temperature,
  weight,
  height,
  rr,
  duration_of_illness,
  significant_signs,
  other_conditions,
  principal_code,
  secondary_codes,
}) {
  console.log({ printObj });
  const insInfo = printObj?.insurance_information || null;
  const pInfo = printObj?.patient_information || null;
  const pName = `${pInfo?.first_name || ''} ${pInfo?.middle_name || ''} ${pInfo?.family_name || ''}`;
  const pDOB = pInfo?.date_of_birth ? moment(pInfo?.date_of_birth).format('DD-MM-YYYY') : '';
  const aprlDate = printObj?.approval_date ? moment(printObj?.approval_date).format('DD-MM-YYYY') : '';
  const aprExpDate = printObj?.approval_expiry_date ? moment(printObj?.approval_expiry_date).format('DD-MM-YYYY') : '';
  const expDate = printObj?.approval_expiry_date ? moment(printObj?.approval_expiry_date, 'DD-MM-YYYY') : '';
  const aDate = printObj?.approval_date ? moment(printObj?.approval_date, 'DD-MM-YYYY') : '';
  const aprlValid = expDate.diff(aDate, 'days');
  console.log({ aprlValid });

  return (
    <Document>
      <Page size="A3" style={styles.page}>
        <Text style={styles.heading}>ucaf 2.0</Text>
        <View style={styles.flexRow}>
          {/* Reception Card */}
          <View style={styles.cardStyle}>
            <Text style={styles.title}>To be completed & ID verified by the reception/nurse:</Text>
            <Text style={styles.dottedLine}>
              <Text style={styles.s1textLabel}>Provider Name: </Text>
              {printObj?.business_unit_information?.name || '-'}
            </Text>
            <Text style={styles.dottedLine}>
              <Text style={styles.s1textLabel}>Insurance Company Name: </Text>
              {insInfo?.insurance_name || '-'}
            </Text>
            <Text style={styles.dottedLine}>
              <Text style={styles.s1textLabel}>TPA Company Name: </Text>
              {insInfo?.tpa_information?.name || '-'}
            </Text>
            <Text style={styles.dottedLine}>
              <Text style={styles.s1textLabel}>Patient File Number: </Text>
              {pInfo?.patient_mrn || '-'}
            </Text>
            <Text style={styles.dottedLine}>
              <Text style={styles.s1textLabel}>Dept: </Text>
              {printObj?.practitioners?.map((i) => i?.speciality_information?.name)?.toString() || '-'}
            </Text>
            <View style={styles.flexRow}>
              <Text style={styles.checkItem}>
                Single {'('} {`${pInfo?.marital_status === 'Unmarried' ? `✓` : ''}`}
                {')'}
              </Text>
              <Text style={styles.checkItem}>
                Married {'('}
                {`${pInfo?.marital_status === 'Married' ? `✓` : ''}`}
                {')'}
              </Text>
              <Text style={styles.checkItem}>Plan Type ( )</Text>
            </View>
            <Text>
              <Text style={styles.s1textLabel}>Date of visit: </Text>
              {aprlDate || '-'}
            </Text>
            <View style={styles.flexRow}>
              <Text style={styles.checkItem}>New visit ( )</Text>
              <Text style={styles.checkItem}>Follow Up ( ✓ )</Text>
              <Text style={styles.checkItem}>Refill ( )</Text>
              <Text style={styles.checkItem}>Walk In ( )</Text>
              <Text style={styles.checkItem}>Referral ( )</Text>
            </View>
            <Text style={{ marginRight: 5 }}>
              <Text style={styles.s1textLabel}>Approval Date/Time: {aprlDate || '-'} </Text>
            </Text>
            <Text style={{ marginRight: 5 }}>
              <Text style={styles.s1textLabel}>Approval Validity: {aprlValid || '-'} </Text>
            </Text>
          </View>

          {/* Emboss Card */}
          <View style={styles.cardStyle}>
            <Text style={styles.title}>Print/Fill in clear letters or Emboss Card:</Text>
            <Text style={styles.dottedLine}>
              <Text style={styles.s1textLabel}>Insured Name: </Text>
              {pName || '-'}
            </Text>
            <View style={[styles.flexRow, styles.mt2]}>
              <Text style={styles.dottedLine}>
                <Text style={styles.s1textLabel}>ID.Card No.: </Text>
                {insInfo?.member_id || '-'}
              </Text>
              <Text style={styles.dottedLine}>
                <Text style={styles.s1textLabel}>National ID: </Text>
                {pInfo?.iqama_id_no || '-'}
              </Text>
            </View>
            <View style={[styles.flexRow, styles.mt2]}>
              <Text style={styles.dottedLine}>
                <Text style={styles.s1textLabel}>Sex: </Text>
                {pInfo?.gender || '-'}
              </Text>
              <Text style={styles.dottedLine}>
                <Text style={styles.s1textLabel}>Age: </Text>
                {pDOB || '-'}
              </Text>
            </View>
            <Text style={styles.dottedLine}>
              <Text style={styles.s1textLabel}>Policy Holder: </Text>
              {insInfo?.policy_holder_name || '-'}
            </Text>
            <Text style={styles.dottedLine}>
              <Text style={styles.s1textLabel}>Policy No: </Text>
              {insInfo?.policy_number || '-'}
            </Text>
            <View style={[styles.flexRow, styles.mt2]}>
              <Text style={styles.dottedLine}>
                <Text style={styles.s1textLabel}>Member Since: </Text>
                {'-'}
              </Text>
              <Text style={styles.dottedLine}>
                <Text style={styles.s1textLabel}>Member Type: </Text>
                {'-'}
              </Text>
            </View>
            <View style={[styles.flexRow, styles.mt2]}>
              <Text style={styles.dottedLine}>
                <Text style={styles.s1textLabel}>Expiry Date: </Text>
                {aprExpDate || '-'}
              </Text>
              <Text style={styles.dottedLine}>
                <Text style={styles.s1textLabel}>Class: </Text>
                {insInfo?.class_name || '-'}
              </Text>
            </View>
            <Text style={[styles.dottedLine, styles.mt2]}>
              <Text style={styles.s1textLabel}>Approval Reference Number: </Text>
              {printObj?.approval_number || '-'}
            </Text>
            <View style={[styles.flexRow, styles.mt2]}>
              <Text style={styles.dottedLine}>
                <Text style={styles.s1textLabel}>Approval Status: </Text>
                {printObj?.approval_status === 'Completed' ? 'Approved' : printObj?.approval_status || '-'}
              </Text>
              <Text style={styles.dottedLine}>
                <Text style={styles.s1textLabel}>Approval Type: </Text>
                {'-'}
              </Text>
            </View>
            <Text style={styles.dottedLine}>
              <Text style={styles.s1textLabel}>Message: </Text>
              {'-'}
            </Text>
          </View>
        </View>
        <View style={styles.card}>
          <Text style={styles.title}>To be Completed by the Attending PHYSICIAN: Please tick(✓)</Text>
          {/* Inpatient/Outpatient Section */}
          <View style={styles.flexRow}>
            <Text style={styles.checkItem}>Inpatient ( )</Text>
            <Text style={styles.checkItem}>Outpatient ( ✓ )</Text>
            <View style={styles.emergencyCasStyle}>
              <Text style={styles.checkItem}>Emergency Case ( ) | Emergency Level:</Text>
              <Text style={styles.checkItem}> 1 ( ) </Text>
              <Text style={styles.checkItem}> 2 ( ) </Text>
              <Text style={styles.checkItem}> 3 ( )</Text>
            </View>
          </View>
          <Text style={styles.dottedLine}>
            <Text style={styles.s1textLabel}>Physician Name[ID]: </Text>
            {printObj?.practitioners?.map((i) => i?.staff_information?.name)?.toString() || '-'}
          </Text>
          {/* Vitals and Information Section */}
          <View style={styles.labelRow}>
            <Text style={styles.dottedLine}>
              <Text style={styles.textLabel}>BP:</Text> {bp || '-'}
            </Text>
            <Text style={styles.dottedLine}>
              <Text style={styles.textLabel}>Pulse:</Text> {pulse || '-'}
            </Text>
            <Text style={styles.dottedLine}>
              <Text style={styles.textLabel}>Temp:</Text> {temperature || '-'}
            </Text>
            <Text style={styles.dottedLine}>
              <Text style={styles.textLabel}>Weight:</Text> {weight || '-'}
            </Text>
            <Text style={styles.dottedLine}>
              <Text style={styles.textLabel}>Height:</Text> {height || '-'}
            </Text>
            <Text style={styles.dottedLine}>
              <Text style={styles.textLabel}>R.R:</Text> {rr || '-'}
            </Text>
            <Text style={styles.dottedLine}>
              <Text style={styles.textLabel}>Duration of illness:</Text> {duration_of_illness || '-'}
            </Text>
          </View>
          {/* Other Details */}
          <View>
            <Text style={styles.dottedLine}>
              <Text style={styles.textLabel}>Chief Complaints and Main Symptoms:</Text>{' '}
              {printObj?.chief_complaints?.map((i) => i?.chief_complaint || '')?.toString() || '-'}
            </Text>
            <Text style={styles.dottedLine}>
              <Text style={styles.textLabel}>Significant Signs:</Text> {significant_signs || '-'}
            </Text>
            <Text style={styles.dottedLine}>
              <Text style={styles.textLabel}>Possible Line Of Treatment:</Text> {other_conditions || '-'}
            </Text>
            <Text style={styles.dottedLine}>
              <Text style={styles.textLabel}>Other Conditions:</Text> {other_conditions || '-'}
            </Text>
            <Text style={styles.dottedLine}>
              <Text style={styles.title}>Diagnosis:</Text> {other_conditions || '-'}
            </Text>
            {printObj?.diagnosis?.map((i, index) => {
              return (
                <View style={styles.labelRow}>
                  <Text style={styles.dottedLine}>
                    <Text style={styles.title}>
                      {i?.type === 'principal' ? 'Principal Code:' : `${index + 2}nd Code:`}:
                    </Text>
                    {`${i?.icd_description} | ${i?.diagnosis_type}` || '-'}
                  </Text>
                </View>
              );
            })}
          </View>
          <View style={styles.commentLine} />
          <Text style={styles.title}>To be Completed by the Attending PHYSICIAN: Please tick(✓)</Text>

          <View style={styles.flexRow}>
            <Text style={styles.checkItem}>Chronic ( )</Text>
            <Text style={styles.checkItem}>Congenital ( ✓ )</Text>
            <Text style={styles.checkItem}>RTA ( ✓ )</Text>
            <Text style={styles.checkItem}>Work Related ( ✓ )</Text>
            <Text style={styles.checkItem}>Vaccination ( ✓ )</Text>
          </View>
          <View style={styles.flexRow}>
            <Text style={styles.checkItem}>Check-up ( )</Text>
            <Text style={styles.checkItem}>Psychiatric ( ✓ )</Text>
            <Text style={styles.checkItem}>Infertility ( ✓ )</Text>
            <Text style={styles.checkItem}>Pregnancy ( ✓ )</Text>
            <Text style={styles.checkItem}>Indicate LMP: ( ✓ )</Text>
          </View>
          <Text style={styles.textLabel}>
            Suggestive line(s) of management: Kindly, enumerate the recommended investigaions, and/or procedures For
            outpatient approvals only:
          </Text>

          {/* Management Table */}
          {printObj?.services?.length > 0 && (
            <View style={styles.table}>
              <View style={styles.tableRow}>
                <Text style={styles.tableCell}>(Code) Service</Text>
                <Text style={styles.tableCell}>Description</Text>
                <Text style={styles.tableCell}>Req. Qty</Text>
                <Text style={styles.tableCell}>Discount Amount</Text>
                {/* <Text style={styles.tableCell}>Req. Cost</Text>
              <Text style={styles.tableCell}>Gross amount</Text>
              <Text style={styles.tableCell}>App. Qty</Text>
              <Text style={styles.tableCell}>App. Cost</Text>
              <Text style={styles.tableCell}>App. Gross</Text> */}
                <Text style={styles.tableCell}>Cost</Text>
              </View>
              {printObj?.services?.map((item, index) => (
                <View style={styles.tableRow} key={index}>
                  <Text style={styles.tableCell}>
                    {item?.type === 'Service' ? `SER - ${item?.code}` : `PKG - ${item?.code}` || ''}
                  </Text>
                  <Text style={styles.tableCell}>{item?.english_description || ''}</Text>
                  <Text style={styles.tableCell}>{item?.quantity || ''}</Text>
                  <Text style={styles.tableCell}>{item?.discount_amount || ''}</Text>
                  {/* <Text style={styles.tableCell}>{item?.cost || ''}</Text>
                <Text style={styles.tableCell}>{item?.code || ''}</Text>
                <Text style={styles.tableCell}>{item?.description || ''}</Text>
                <Text style={styles.tableCell}>{item?.quantity || ''}</Text>
                <Text style={styles.tableCell}>{item?.cost || ''}</Text> */}
                  <Text style={styles.tableCell}>{parseInt(item?.net_amount)}</Text>
                </View>
              ))}
            </View>
          )}
          <Text style={styles.textLabel}>
            Providers Approval/Coding Staff must review/code the recommended service(s) and allocate cost and complete
            the following:
          </Text>
          {/* Medication Table */}

          <View style={styles.signatureSection}>
            <View>
              <Text>Completed/Coded By:</Text>
              <View style={styles.line} />
            </View>
            <View>
              <Text>Signature</Text>
              <View style={styles.line} />
            </View>
            <View>
              <Text>Date</Text>
              <Text>........ / ........ / ........</Text>
            </View>
          </View>
          {/* <View style={styles.table}>
            <View style={styles.tableRow}>
              <Text style={styles.tableCell}>Medication Name (Generic Name)</Text>
              <Text style={styles.tableCell}>Type</Text>
              <Text style={styles.tableCell}>Req. Qty</Text>
              <Text style={styles.tableCell}>Req. Cost</Text>
              <Text style={styles.tableCell}>Gross amount</Text>
              <Text style={styles.tableCell}>App. Qty</Text>
              <Text style={styles.tableCell}>App. Cost</Text>
              <Text style={styles.tableCell}>App. Gross</Text>
              <Text style={styles.tableCell}>Note</Text>
            </View>
            {[1, 2]?.map((med, index) => (
              <View style={styles.tableRow} key={index}>
                <Text style={styles.tableCell}>{med?.name || ''}</Text>
                <Text style={styles.tableCell}>{med?.name || ''}</Text>
                <Text style={styles.tableCell}>{med?.type || ''}</Text>
                <Text style={styles.tableCell}>{med?.quantity || ''}</Text>
                <Text style={styles.tableCell}>{med?.name || ''}</Text>
                <Text style={styles.tableCell}>{med?.type || ''}</Text>
                <Text style={styles.tableCell}>{med?.quantity || ''}</Text>
                <Text style={styles.tableCell}>{med?.type || ''}</Text>
                <Text style={styles.tableCell}>{med?.quantity || ''}</Text>
              </View>
            ))}
          </View> */}
          <Text style={styles.textLabel}>
            In case Management Form (CMF1.0) included
            <View style={styles.flexRow}>
              <Text style={styles.checkItem}>Yes ( )</Text>
              <Text style={styles.checkItem}>No ( ✓ )</Text>
            </View>
          </Text>
          <Text style={styles.textLabel}>Please specify possible line of management when applicable</Text>
          <Text style={styles.title}>Expected date of admission:</Text>

          <View style={styles.labelRow}>
            <Text style={styles.dottedLine}>
              <Text style={styles.title}>Estimated Length:</Text>
              {principal_code || '-'}
            </Text>
            <Text style={styles.dottedLine}>
              <Text style={styles.textLabel}> Estimated Gross:</Text> {secondary_codes?.[0] || '-'}
            </Text>
            <Text style={styles.dottedLine}>
              <Text style={styles.textLabel}> Estimated Length of stay:</Text> {secondary_codes?.[1] || '-'}
            </Text>
          </View>
          <Text style={styles.dottedLine}>
            <Text style={styles.textLabel}> Estimated Length of stay:</Text> {secondary_codes?.[1] || '-'}
          </Text>
          <Text style={styles.dottedLine}>
            <Text style={styles.title}>Provider Comments:</Text>
          </Text>
        </View>
        {/* Certification Section */}
        <View style={styles.flexRow}>
          {/* Left Side Certification */}
          {printObj?.practitioners?.map((item) => {
            return (
              <View style={styles.cardStyle}>
                <Text style={styles.text}>
                  I hereby certify that ALL information mentioned are correct and that the medical services shown on
                  this form were medically indicated and necessary for the management of this case.
                </Text>
                <View style={styles.signatureSection}>
                  <View>
                    <Text>Physician</Text>
                    <View style={styles.line} />
                    <Text>{item?.staff_information?.name || ''}</Text>
                  </View>
                  <View>
                    <Text>Signature</Text>
                    <View style={styles.line} />
                    {item?.staff_information?.signature ? (
                      <Image source={item?.staff_information?.signature} style={{ height: 70 }} alt="signature" />
                    ) : (
                      ''
                    )}
                  </View>
                  <View>
                    <Text>Stamp</Text>
                    <View style={styles.line} />
                    {item?.staff_information?.stamp ? (
                      <Image source={item?.staff_information?.stamp} style={{ height: 70 }} alt="stamp" />
                    ) : (
                      ''
                    )}
                  </View>
                </View>
              </View>
            );
          })}

          {/* Right Side Certification */}
          <View style={styles.cardStyle}>
            <Text style={styles.text}>
              I hereby certify that ALL statements and information provided concerning patient identification and the
              present illness or injury are TRUE.
            </Text>
            <View style={styles.signatureSection}>
              <View>
                <Text>Name (and relationship if guardian):</Text>
                <View style={styles.line} />
              </View>
              <View>
                <Text>Signature (*)</Text>
                <View style={styles.line} />
              </View>
              <View>
                <Text>Date</Text>
                <Text>........ / ........ / ........</Text>
              </View>
            </View>
          </View>
        </View>
        {/* Insurance Section */}
        <View style={styles.card}>
          <View style={styles.insRow}>
            <Text>For Insurance Company Use Only</Text>
            <View style={styles.checkboxGroup}>
              <View style={styles.checkbox} />
              <Text>Approved</Text>
              <View style={styles.checkbox} />
              <Text>Not Approved</Text>
            </View>
            <Text>Approval No: 105587045</Text>
            <Text>Approval validity: 21 Days</Text>
          </View>
          <Text>Comments (include approved days/services if different from the requested)</Text>
          <Text>..............................................................................................</Text>
          <View style={styles.signatureSection}>
            <View>
              <Text>Approved/Disapproved By:</Text>
              <View style={styles.line} />
            </View>
            <View>
              <Text>Signature</Text>
              <View style={styles.line} />
            </View>
            <View>
              <Text>Date</Text>
              <Text>........ / ........ / ........</Text>
            </View>
          </View>
        </View>
        <Text>(*)this is applicable only in case of manual UCAF</Text>

        {/* page numbering */}
        <Text style={styles.createdBy} fixed>
          {`Printed by: | ${printedName || ''} ${moment().format('lll')}`}
        </Text>
        <Text
          style={styles.pageNumber}
          render={({ pageNumber, totalPages }) => `Page ${pageNumber || ''} of ${totalPages || ''}`}
          fixed
        />
      </Page>
    </Document>
  );
}
