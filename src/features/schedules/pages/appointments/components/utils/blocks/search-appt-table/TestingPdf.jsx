import ReactPDF, { PDFDownloadLink, PDFViewer } from '@react-pdf/renderer';
import { PDFView } from './PDFView';

// Create Document Component
export const TestingPdf = () => {
  return (
    <>
      <PDFDownloadLink document={<PDFView />} fileName={`INVOICE-${123}`} style={{ textDecoration: 'none' }}>
        <p>http://localhost:3000/test/987w4589q3489qwe89rnqw8e9ufweq9fpwhfsdafsafdfsdfsdaf</p>
      </PDFDownloadLink>
    </>
  );
};

// ReactPDF.render(<PDFView />);
