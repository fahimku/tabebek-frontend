import PropTypes from 'prop-types';
import { Page, View, Text, Font, Image, Document, StyleSheet } from '@react-pdf/renderer';
import { pdfAbelFont, pdfTajawalMediumFont } from 'src/fonts/fonts';
import InvoiceCommonHeader from './InvoiceCommonHeader';
import InvoiceCommonHeaderNew from './InvoiceCommonHeaderNew';
import {
  Box,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  List,
  ListItem,
  ListItemText,
} from '@mui/material';
const moment = require('moment');

// utils

// const styles = StyleSheet.create({
//   col3: { width: '33%' },
//   col4: { width: '25%' },
//   col8: { width: '100%' },
//   col6: { width: '50%' },
//   mb8: { marginBottom: 8 },
//   mb40: { marginBottom: 30 },
//   mTB50: { marginBottom: 50, marginTop: 50 },
//   mTB40: { marginBottom: 40, marginTop: 40 },
//   mTB30: { marginBottom: 30, marginTop: 30 },
//   mtb3: { marginBottom: 2, marginTop: 2 },
//   headEng: {
//     color: '#354058',
//     fontSize: 20,
//     fontWeight: 700,
//   },
//   headArabic: {
//     color: '#354058',
//     fontSize: 12,
//     fontWeight: 600,
//   },
//   titleEng: {
//     color: '#354058',
//     fontSize: 12,
//     fontWeight: 600,
//   },
//   titleEng1: {
//     color: '#354058',
//     fontSize: 10,
//     fontWeight: 500,
//     lineHeight: 1,
//     marginBottom: 3,
//   },
//   titleArabic1: {
//     color: '#69788f',
//     fontSize: 8,
//   },
//   subTitle: {
//     color: '#354058',
//     fontSize: 10,
//     fontFamily: 'Abel',
//   },
//   lowerTitle: {
//     color: '#354058',
//     fontSize: 10,
//     fontWeight: 500,
//     lineHeight: 1,
//   },
//   sectionTitle: {
//     width: '100%',
//     fontSize: 8,
//     marginBottom: 8,
//     padding: 5,
//     fontWeight: 700,
//     letterSpacing: 1.2,
//     textTransform: 'uppercase',
//     backgroundColor: 'gray',
//     color: '#fff',
//   },
//   overline: {
//     fontSize: 8,
//     marginBottom: 8,
//     fontWeight: 700,
//     letterSpacing: 1.2,
//     textTransform: 'uppercase',
//   },
//   h3: { fontSize: 16, fontWeight: 700 },
//   h4: { fontSize: 13, fontWeight: 700 },
//   body1: { fontSize: 10 },
//   subtitle2: { fontSize: 9, fontWeight: 700 },
//   alignRight: { textAlign: 'right' },
//   alignCenter: { textAlign: 'center' },
//   page: {
//     paddingTop: 20,
//     paddingBottom: 30,
//     paddingHorizontal: 25,
//     fontSize: 9,
//     lineHeight: 1.6,
//     fontFamily: 'Tajawal',
//     backgroundColor: '#fff',
//     textTransform: 'capitalize',
//   },
//   footer: {
//     left: 0,
//     right: 0,
//     bottom: 0,
//     padding: 24,
//     margin: 'auto',
//     borderTopWidth: 1,
//     borderStyle: 'solid',
//     position: 'absolute',
//     borderColor: '#DFE3E8',
//   },
//   gridContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//   },
//   table: { display: 'flex', width: 'auto', marginBottom: 10 },
//   tableHeader: {
//     backgroundColor: '#EBEAEA',
//     padding: 1,
//   },
//   tableBody: {},
//   tableRow: {
//     flexDirection: 'row',
//   },
//   tableRow1: {
//     padding: '1px 0',
//     flexDirection: 'row',
//     borderBottomWidth: 1,
//     borderStyle: 'solid',
//     borderColor: '#DFE3E8',
//   },
//   tableInnerRow: {
//     flexDirection: 'row',
//     marginRight: '5px',
//   },
//   noBorder: { paddingTop: 8, paddingBottom: 0, borderBottomWidth: 0 },
//   tableCell_1: { width: '40%' },
//   tableCell_2: { width: '30%' },
//   tableCell_3: { width: '50%' },
//   tableCell_4: { width: '20%' },
//   tableCell_5: { width: '90%' },
//   tableCell_6: { width: '25%' },
//   tableBorder: {
//     borderTopWidth: '.3px',
//     borderBottomWidth: '.3px',
//     borderLeftWidth: '.3px',
//     borderRightWidth: '.3px',
//     padding: '5px',
//     borderColor: '#DFE3E8',
//   },
//   padding_r: {
//     paddingRight: 10,
//   },
//   checkboxStyle: {
//     marginRight: '5px',
//     marginTop: '2.5px',
//     width: '10px',
//     height: '10px',
//   },
//   pageNumber: {
//     position: 'absolute',
//     fontSize: 8,
//     bottom: 5,
//     right: 10,
//     textAlign: 'right',
//     color: '#354058',
//   },
//   createdBy: {
//     position: 'absolute',
//     fontSize: 8,
//     bottom: 5,
//     left: 10,
//     textAlign: 'left',
//     color: '#354058',
//   },

//   ul: {
//     flexDirection: 'column',
//     margin: 10,
//   },
//   listItem: {
//     flexDirection: 'row',
//     marginBottom: 5,
//   },
//   bullet: {
//     width: 10,
//     marginRight: 5,
//     fontSize: 10,
//   },
//   text: {
//     fontSize: 10,
//   },
//   titleMain: {
//     fontSize: 10,
//     marginBottom: 10,
//   },
//   titleNA: {
//     color: '#69788f',
//     fontSize: 10,
//     fontWeight: 500,
//   },
//   bgTitle: { backgroundColor: '#d9d9d9', paddingTop: 10, paddingLeft: 5 },
// });

// ----------------------------------------------------------------------

export default function InvoiceCCHPI({
  invoice,
  SingleAptClinicObj,
  body_sites,
  hpi_remarks,
  present_illness,
  provisional_diagnosis,
  chief_complaints,
  isPrintAll,
  index,
  printedName,
  show_only_added_clinical_notes,
}) {
  // const PrintView = (
  //   <>
  //     {chief_complaints.length === 0 &&
  //     provisional_diagnosis.length === 0 &&
  //     body_sites.length === 0 &&
  //     present_illness.length === 0 &&
  //     !(hpi_remarks?.title || false) &&
  //     !show_only_added_clinical_notes ? (
  //       <></>
  //     ) : (
  //       <View style={{ paddingTop: 10 }}>
  //         <View style={{ marginBottom: 10 }}>
  //           <Text style={[styles.titleEng, styles.bgTitle]}>
  //             {isPrintAll && `${index}-`} CCHPI/ <Text style={styles.titleArabic1}>تاريخ </Text>
  //           </Text>
  //         </View>
  //         {chief_complaints.length === 0 && !show_only_added_clinical_notes ? (
  //           <></>
  //         ) : (
  //           <View>
  //             <Text style={styles.titleEng1}>
  //               Present Complaint / <Text style={styles.titleArabic1}>تاريخ </Text>
  //             </Text>

  //             {chief_complaints && chief_complaints.length === 0 ? (
  //               <View style={{ marginLeft: 10 }}>
  //                 <Text style={[styles.titleNA]}>N/A</Text>
  //               </View>
  //             ) : (
  //               <View style={styles.ul}>
  //                 {chief_complaints &&
  //                   chief_complaints.length > 0 &&
  //                   chief_complaints.map((val) => (
  //                     <View style={styles.listItem}>
  //                       <Text style={styles.bullet}>•</Text>
  //                       <Text style={styles.text}>{val?.chief_complaint}</Text>
  //                     </View>
  //                   ))}
  //               </View>
  //             )}
  //           </View>
  //         )}
  //         {provisional_diagnosis.length === 0 && !show_only_added_clinical_notes ? (
  //           <></>
  //         ) : (
  //           <View>
  //             <Text style={styles.titleEng1}>
  //               Provisional Diagonisis / <Text style={styles.titleArabic1}>تاريخ </Text>
  //             </Text>
  //             {provisional_diagnosis && provisional_diagnosis.length === 0 ? (
  //               <View style={{ marginLeft: 10 }}>
  //                 <Text style={[styles.titleNA]}>N/A</Text>
  //               </View>
  //             ) : (
  //               <View style={styles.ul}>
  //                 {provisional_diagnosis &&
  //                   provisional_diagnosis.length > 0 &&
  //                   provisional_diagnosis.map((val) => (
  //                     <View style={styles.listItem}>
  //                       <Text style={styles.bullet}>•</Text>
  //                       <Text style={styles.text}>{val?.icd_description}</Text>
  //                     </View>
  //                   ))}
  //               </View>
  //             )}
  //           </View>
  //         )}

  //         {body_sites.length === 0 && !show_only_added_clinical_notes ? (
  //           <></>
  //         ) : (
  //           <>
  //             <Text style={styles.titleEng1}>
  //               Body Site/ <Text style={styles.titleArabic1}>تاريخ </Text>
  //             </Text>

  //             {body_sites && body_sites.length === 0 ? (
  //               <View style={{ marginLeft: 10 }}>
  //                 <Text style={[styles.titleNA]}>N/A</Text>
  //               </View>
  //             ) : (
  //               <View style={styles.table}>
  //                 <View style={styles.tableHeader}>
  //                   <View style={styles.tableRow}>
  //                     <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                       <Text style={styles.subtitle2}>Body Site</Text>
  //                       <Text style={styles.titleArabic1}> وصف </Text>
  //                     </View>
  //                     <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                       <Text style={styles.subtitle2}>Laterality</Text>
  //                       <Text style={styles.titleArabic1}> وصف </Text>
  //                     </View>
  //                     <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                       <Text style={styles.subtitle2}>Onset</Text>
  //                       <Text style={styles.titleArabic1}> وصف </Text>
  //                     </View>
  //                     <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                       <Text style={styles.subtitle2}>Onset Type</Text>
  //                       <Text style={styles.titleArabic1}> وصف </Text>
  //                     </View>
  //                     <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                       <Text style={styles.subtitle2}>Pain Score</Text>
  //                       <Text style={styles.titleArabic1}> وصف </Text>
  //                     </View>
  //                   </View>
  //                 </View>
  //                 <View style={styles.tableBody}>
  //                   {body_sites.length > 0 &&
  //                     body_sites?.map((item) => (
  //                       <View style={styles.tableRow}>
  //                         <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                           <Text style={styles.subtitle2}>{item?.body_site || '-'}</Text>
  //                         </View>
  //                         <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                           <Text style={styles.subtitle2}>{item?.laterality || '-'}</Text>
  //                         </View>
  //                         <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                           <Text style={styles.subtitle2}>{item?.onset || '-'}</Text>
  //                         </View>
  //                         <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                           <Text style={styles.subtitle2}> {item?.onset_type || '-'}</Text>
  //                         </View>
  //                         <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                           <Text style={styles.subtitle2}>{item?.pain_score || '-'}</Text>
  //                         </View>
  //                       </View>
  //                     ))}
  //                 </View>
  //               </View>
  //             )}
  //           </>
  //         )}
  //         {!hpi_remarks?.title && !show_only_added_clinical_notes ? (
  //           <></>
  //         ) : (
  //           <View>
  //             <Text style={styles.titleEng1}>
  //               History Of Present Illness / <Text style={styles.titleArabic1}>تاريخ </Text>
  //             </Text>
  //             {hpi_remarks?.title ? (
  //               <Text style={styles.titleArabic1}>{hpi_remarks?.title}</Text>
  //             ) : (
  //               <View style={{ marginLeft: 10 }}>
  //                 <Text style={[styles.titleNA]}>N/A</Text>
  //               </View>
  //             )}
  //           </View>
  //         )}

  //         {present_illness.length === 0 && !show_only_added_clinical_notes ? (
  //           <></>
  //         ) : (
  //           <>
  //             <Text style={styles.titleEng1}>
  //               Present illness / <Text style={styles.titleArabic1}>تاريخ </Text>
  //             </Text>
  //             {present_illness && present_illness.length === 0 ? (
  //               <View style={{ marginLeft: 10 }}>
  //                 <Text style={[styles.titleNA]}>N/A</Text>
  //               </View>
  //             ) : (
  //               <>
  //                 <View style={styles.table}>
  //                   <View style={styles.tableHeader}>
  //                     <View style={styles.tableRow}>
  //                       <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                         <Text style={styles.subtitle2}>Location</Text>
  //                         <Text style={styles.titleArabic1}> وصف </Text>
  //                       </View>
  //                       <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                         <Text style={styles.subtitle2}>Duration</Text>
  //                         <Text style={styles.titleArabic1}> وصف </Text>
  //                       </View>
  //                       <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                         <Text style={styles.subtitle2}>Quality</Text>
  //                         <Text style={styles.titleArabic1}> وصف </Text>
  //                       </View>
  //                       <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                         <Text style={styles.subtitle2}>Date Of Onset</Text>
  //                         <Text style={styles.titleArabic1}> وصف </Text>
  //                       </View>
  //                       <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                         <Text style={styles.subtitle2}>Signs</Text>
  //                         <Text style={styles.titleArabic1}> وصف </Text>
  //                       </View>
  //                       <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                         <Text style={styles.subtitle2}>Severity</Text>
  //                         <Text style={styles.titleArabic1}> وصف </Text>
  //                       </View>
  //                       <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                         <Text style={styles.subtitle2}>Modifying Factors</Text>
  //                         <Text style={styles.titleArabic1}> وصف </Text>
  //                       </View>
  //                       <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                         <Text style={styles.subtitle2}>Notes</Text>
  //                         <Text style={styles.titleArabic1}> وصف </Text>
  //                       </View>
  //                     </View>
  //                   </View>
  //                 </View>
  //                 <View style={styles.tableBody}>
  //                   {present_illness.length > 0 &&
  //                     present_illness?.map((item) => (
  //                       <View style={styles.tableRow}>
  //                         <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                           <Text style={styles.subtitle2}>{item.location || '-'}</Text>
  //                         </View>
  //                         <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                           <Text style={styles.subtitle2}>{item.duration || '-'}</Text>
  //                         </View>
  //                         <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                           <Text style={styles.subtitle2}>{item.quality || '-'}</Text>
  //                         </View>
  //                         <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                           <Text style={styles.subtitle2}>
  //                             {moment(item.date_of_onset).format('DD-MM-YYYY HH:mm') || '-'}
  //                           </Text>
  //                         </View>
  //                         <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                           <Text style={styles.subtitle2}>{item.sign || '-'}</Text>
  //                         </View>
  //                         <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                           <Text style={styles.subtitle2}>{item.severity || '-'}</Text>
  //                         </View>
  //                         <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                           <Text style={styles.subtitle2}>{item.modifying_factors || '-'}</Text>
  //                         </View>
  //                         <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                           <Text style={styles.subtitle2}>{item.notes || '-'}</Text>
  //                         </View>
  //                       </View>
  //                     ))}
  //                 </View>
  //               </>
  //             )}
  //           </>
  //         )}
  //       </View>
  //     )}
  //   </>
  // );
  const renderList = (items, keyName) => (
    <List dense sx={{ pl: 2 }}>
      {items?.map((item, idx) => (
        <ListItem key={idx} disablePadding sx={{ alignItems: 'flex-start' }}>
          <Typography variant="body1" sx={{ mr: 1 }}>
            •
          </Typography>
          <ListItemText primary={item?.[keyName] || '-'} />
        </ListItem>
      ))}
    </List>
  );
  const renderChifComp = (item) => (
    <List dense sx={{ pl: 2 }}>
      <ListItem disablePadding sx={{ alignItems: 'flex-start' }}>
        <Typography variant="body1" sx={{ mr: 1 }}>
          •
        </Typography>
        <ListItemText primary={item || '-'} />
      </ListItem>
    </List>
  );

  const renderNA = () => (
    <Typography variant="body2" sx={{ marginLeft: 2 }} color="text.secondary">
      N/A
    </Typography>
  );

  const PrintView = (
    <>
      {chief_complaints &&
      provisional_diagnosis.length === 0 &&
      body_sites.length === 0 &&
      present_illness.length === 0 &&
      !(hpi_remarks?.title || false) &&
      !show_only_added_clinical_notes ? (
        <></>
      ) : (
        <Box pt={2}>
          <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2, bgcolor: '#f5f5f5', p: 1 }}>
            {isPrintAll && `${index}-`} CCHPI / <span style={{ fontFamily: 'Arial' }}>تاريخ</span>
          </Typography>

          {/* Chief Complaints */}
          {(chief_complaints || show_only_added_clinical_notes) && (
            <Box mb={2}>
              <Typography variant="subtitle1">
                Present Complaint / <span style={{ fontFamily: 'Arial' }}>تاريخ</span>
              </Typography>
              {chief_complaints.length === 0 ? renderNA() : renderChifComp(chief_complaints)}
            </Box>
          )}

          {/* Provisional Diagnosis */}
          {(provisional_diagnosis?.length > 0 || show_only_added_clinical_notes) && (
            <Box mb={2}>
              <Typography variant="subtitle1">
                Provisional Diagnosis / <span style={{ fontFamily: 'Arial' }}>تاريخ</span>
              </Typography>
              {provisional_diagnosis?.length === 0 ? renderNA() : renderList(provisional_diagnosis, 'icd_description')}
            </Box>
          )}

          {/* Body Sites Table */}
          {(body_sites.length > 0 || show_only_added_clinical_notes) && (
            <Box mb={2}>
              <Typography variant="subtitle1">
                Body Site / <span style={{ fontFamily: 'Arial' }}>تاريخ</span>
              </Typography>
              {body_sites.length === 0 ? (
                renderNA()
              ) : (
                <Paper variant="outlined">
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        {['Body Site', 'Laterality', 'Onset', 'Onset Type', 'Pain Score'].map((header) => (
                          <TableCell key={header}>
                            <Typography variant="body2" fontWeight="bold">
                              {header}
                            </Typography>
                            <Typography variant="caption">وصف</Typography>
                          </TableCell>
                        ))}
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {body_sites.map((item, idx) => (
                        <TableRow key={idx}>
                          <TableCell>{item.body_site || '-'}</TableCell>
                          <TableCell>{item.laterality || '-'}</TableCell>
                          <TableCell>{item.onset || '-'}</TableCell>
                          <TableCell>{item.onset_type || '-'}</TableCell>
                          <TableCell>{item.pain_score || '-'}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </Paper>
              )}
            </Box>
          )}

          {/* HPI Remarks */}
          {(hpi_remarks?.title || show_only_added_clinical_notes) && (
            <Box mb={2}>
              <Typography variant="subtitle1">
                History Of Present Illness / <span style={{ fontFamily: 'Arial' }}>تاريخ</span>
              </Typography>
              {hpi_remarks?.title ? (
                <Typography variant="body2" sx={{ ml: 2 }}>
                  {hpi_remarks.title}
                </Typography>
              ) : (
                renderNA()
              )}
            </Box>
          )}

          {/* Present Illness Table */}
          {(present_illness.length > 0 || show_only_added_clinical_notes) && (
            <Box mb={2}>
              <Typography variant="subtitle1">
                Present Illness / <span style={{ fontFamily: 'Arial' }}>تاريخ</span>
              </Typography>
              {present_illness.length === 0 ? (
                renderNA()
              ) : (
                <Paper variant="outlined">
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        {[
                          'Location',
                          'Duration',
                          'Quality',
                          'Date Of Onset',
                          'Signs',
                          'Severity',
                          'Modifying Factors',
                          'Notes',
                        ].map((header) => (
                          <TableCell key={header}>
                            <Typography variant="body2" fontWeight="bold">
                              {header}
                            </Typography>
                            <Typography variant="caption">وصف</Typography>
                          </TableCell>
                        ))}
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {present_illness.map((item, idx) => (
                        <TableRow key={idx}>
                          <TableCell>{item.location || '-'}</TableCell>
                          <TableCell>{item.duration || '-'}</TableCell>
                          <TableCell>{item.quality || '-'}</TableCell>
                          <TableCell>
                            {item.date_of_onset ? moment(item.date_of_onset).format('DD-MM-YYYY HH:mm') : '-'}
                          </TableCell>
                          <TableCell>{item.sign || '-'}</TableCell>
                          <TableCell>{item.severity || '-'}</TableCell>
                          <TableCell>{item.modifying_factors || '-'}</TableCell>
                          <TableCell>{item.notes || '-'}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </Paper>
              )}
            </Box>
          )}
        </Box>
      )}
    </>
  );

  return isPrintAll ? (
    PrintView
  ) : (
    <InvoiceCommonHeaderNew
      invoice={invoice}
      titleArab={''}
      titleEng={'CCHPI'}
      child={PrintView}
      printedName={printedName}
    />
  );
}

InvoiceCCHPI.propTypes = {
  invoice: PropTypes.object.isRequired,
};

// Font.register({
//   family: 'Abel',
//   src: pdfAbelFont,
// });

// // Register Font
// Font.register({
//   family: 'Tajawal',
//   src: pdfTajawalMediumFont,
// });
