import React from 'react';
import { Page, Text, Document, View } from '@react-pdf/renderer';

const MyPDFDocument = ({ content }) => (
  <Document>
    <Page size="A4" style={{ padding: 20 }}>
      {content.map((item, index) => {
        if (React.isValidElement(item)) {
          return React.cloneElement(item, { key: index });
        }
        return (
          <Text key={`text-${index}`} style={{ fontSize: 12 }}>
            {item}
          </Text>
        );
      })}
    </Page>
  </Document>
);

export default MyPDFDocument;
