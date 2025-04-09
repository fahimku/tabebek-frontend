import PropTypes from 'prop-types';
import { Box, Typography, Grid, Paper } from '@mui/material';
import moment from 'moment';

const styles = {
  col3: { width: '33%' },
  col4: { width: '25%' },
  col8: { width: '100%' },
  col6: { width: '50%' },
  mb8: { mb: 1 },
  mb40: { mb: 4 },
  mTB50: { my: 5 },
  mTB40: { my: 4 },
  mTB30: { my: 3 },
  mtb3: { my: 0.5 },
  headEng: {
    color: '#354058',
    fontSize: 24,
    fontWeight: "500 !important",
  },
  headArabic: {
    color: '#354058',
    fontSize: 12,
    fontWeight: "600 !important",
  },
  titleEng: {
    color: '#354058',
    fontSize: 12,
    fontWeight: "600 !important",
  },
  titleEng1: {
    color: '#354058',
    fontSize: 14,
    fontWeight: "500 !important",
    lineHeight: 1,
    // mb: 0.5,
  },
  titleArabic1: {
    color: '#69788f',
    fontSize: 12,
    mb: 1,
  },
  subTitle: {
    color: '#354058',
    fontSize: 10,
    fontFamily: 'Abel',
  },
  lowerTitle: {
    color: '#354058',
    fontSize: 10,
    fontWeight: "500 !important",
    lineHeight: 1,
  },
  sectionTitle: {
    width: '100%',
    fontSize: 8,
    mb: 1,
    p: 0.5,
    fontWeight: "700 !important",
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    backgroundColor: 'gray',
    color: '#fff',
  },
  overline: {
    fontSize: 8,
    mb: 1,
    fontWeight: "700 !important",
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  h3: { fontSize: 16, fontWeight: "700 !important" },
  h4: { fontSize: 13, fontWeight: "700 !important" },
  body1: { fontSize: 10 },
  subtitle2: { fontSize: 9, fontWeight: "700 !important" },
  alignRight: { textAlign: 'right' },
  alignCenter: { textAlign: 'center' },
  page: {
    pt: 2,
    pb: 4,
    px: 2,
    fontSize: 13,
    lineHeight: 1.6,
    backgroundColor: '#fff',
    textTransform: 'capitalize',
    width: "900px",
    margin: "0 auto",
    // fontFamily: 'IBM Plex Sans Arabic',
    position: "relative",
    height: "100%",
    fontWeight: "500 !important"
  },
  footer: {
    left: 0,
    right: 0,
    bottom: 0,
    p: 3,
    mx: 'auto',
    borderTop: '1px solid #DFE3E8',
    position: 'absolute',
  },
  tableBorder: {
    p: 2,
    backgroundColor: '#f7f7f7',
    borderRadius: '5px',
  },
  pageNumber: {
    position: 'absolute',
    fontSize: 8,
    bottom: 5,
    right: 10,
    textAlign: 'right',
    color: '#354058',
  },
  createdBy: {
    position: 'relative',
    fontSize: 10,
    top: 10,
    left: 10,
    textAlign: 'left',
    color: '#354058',
    fontWeight: "500 !important",
  },
};

export default function InvoiceCommonHeaderNew({ invoice, titleEng, titleArab, child, printData, printedName }) {
  const createdByName = invoice?.created_by_info?.name || printData?.template_form[0]?.created_by_information?.name || '-';

  const buStamp = printData?.business_unit_information || invoice?.business_unit_information;
  const staffInfo = printData?.staff_basic_information || invoice?.staff_basic_information;
  console.log(invoice, "invoice");

  return (
    <Paper sx={styles.page}>
      {/* Header */}
      <Box sx={{ ...styles.tableBorder, mb: 4 }}>
        <Grid sx={{ mb: 2 }} container justifyContent="space-between" alignItems="center">
          <Grid item>
            <Typography sx={styles.headEng}>{titleEng || '-'}</Typography>
          </Grid>
          {invoice?.business_unit_information?.image && (
            <Grid item>
              <img src={invoice.business_unit_information.image} alt="Business Logo" style={{ height: 66 }} />
            </Grid>
          )}
        </Grid>


        {/* Details Section */}
        <Grid container spacing={2}>
          <Grid item xs={4}>
            <Typography sx={styles.titleEng1}>Name / <span style={styles.titleArabic1}>اسم </span></Typography>
            <Typography sx={styles.titleArabic1}>
              {`${invoice?.patient_information?.first_name || ''} ${invoice?.patient_information?.middle_name || ''} ${invoice?.patient_information?._name || ''} ${invoice?.name || ''}`}
            </Typography>

            <Typography sx={styles.titleEng1}>MRN / <span style={styles.titleArabic1}>رقم الملف </span></Typography>
            <Typography sx={styles.titleArabic1}>{invoice?.patient_mrn || printData?.patient_information?.patient_mrn || '-'}</Typography>

            <Typography sx={styles.titleEng1}>Nationality / <span style={styles.titleArabic1}>الجنسية </span></Typography>
            <Typography sx={styles.titleArabic1}>{invoice?.country_name || printData?.patient_information?.country_information?.name || '-'}</Typography>

            <Typography sx={styles.titleEng1}>Identification No / <span style={styles.titleArabic1}>الاقامة</span></Typography>
            <Typography sx={styles.titleArabic1}>{invoice?.iqama_id_no || printData?.patient_information?.iqama_id_no || '-'}</Typography>
          </Grid>

          <Grid item xs={4}>
            <Typography sx={styles.titleEng1}>Doctor Name / <span style={styles.titleArabic1}>اسم الأخصائي / الدكتور</span></Typography>
            <Typography sx={styles.titleArabic1}>{invoice?.staff_information?.name || '-'}</Typography>

            <Typography sx={styles.titleEng1}>Date / <span style={styles.titleArabic1}>تاريخ </span></Typography>
            <Typography sx={styles.titleArabic1}>{invoice?.appointment_date || '-'}</Typography>

            <Typography sx={styles.titleEng1}>Specialty / <span style={styles.titleArabic1}>التخصص</span></Typography>
            <Typography sx={styles.titleArabic1}>{invoice?.speciality_information?.speciality_name || '-'}</Typography>

            <Typography sx={styles.titleEng1}>Visit No / <span style={styles.titleArabic1}>رقم الزيارة</span></Typography>
            <Typography sx={styles.titleArabic1}>{invoice?.visit_id || '-'}</Typography>

            <Typography sx={styles.titleEng1}>Created By</Typography>
            <Typography sx={styles.titleArabic1}>{createdByName}</Typography>
          </Grid>

          <Grid item xs={4}>
            <Typography sx={styles.titleEng1}>Business Unit:</Typography>
            <Typography sx={styles.titleArabic1}>{invoice?.business_unit_information?.name || '-'}</Typography>
          </Grid>
        </Grid>
      </Box>

      {/* Additional Content */}
      <Box sx={styles.mb40}>{child}</Box>

      {/* Stamps & Signatures */}
      <Box sx={{ display: 'flex', justifyContent: 'space-evenly', mt: 4, pt: 2, borderTop: '1px solid #ddd' }}>
        {buStamp?.stamp && <img src={buStamp.stamp} alt="Stamp" style={{ height: 70, width: 80 }} />}
        {staffInfo?.signature && <img src={staffInfo.signature} alt="Signature" style={{ height: 70, width: 80 }} />}
        {staffInfo?.stamp && <img src={staffInfo.stamp} alt="Staff Stamp" style={{ height: 70, width: "auto" }} />}
      </Box>

      {/* Footer */}
      <Box sx={{ textAlign: 'center', fontSize: 12, color: '#354058', mt: 4 }}>
        <Typography sx={styles.createdBy}>
          Printed by: {printedName || ''} | {moment().format('lll')}
        </Typography>
      </Box>
    </Paper>
  );
}

InvoiceCommonHeaderNew.propTypes = {
  invoice: PropTypes.object.isRequired,
};