import React from 'react';
import { PDFDownloadLink } from '@react-pdf/renderer';
import MyPDFDocument from './MyPDFDocument'; // Ensure this path is correct
import { Text, View } from '@react-pdf/renderer'; // Ensure proper imports

// Utility function to parse style strings to React PDF styles
const parseHtmlStyles = (styleString) => {
  const style = {};
  const styleEntries = styleString.split(';').filter(Boolean);
  styleEntries.forEach((entry) => {
    const [key, value] = entry.split(':').map((part) => part.trim());
    if (key && value) {
      const camelCaseKey = key.replace(/-(.)/g, (match, group1) => group1.toUpperCase());
      style[camelCaseKey] = value;
    }
  });
  return style;
};

// Function to convert HTML content to an array of React PDF components
const htmlToPdfComponents = (html) => {
  const elements = [];
  const tagRegex = /<\/?([a-z][a-z0-9]*)\b[^>]*>/gi;
  let lastIndex = 0;
  let inText = true;

  html.replace(tagRegex, (match, tag, offset) => {
    if (offset > lastIndex) {
      const text = html.substring(lastIndex, offset);
      if (text.trim()) {
        elements.push(
          <Text key={`text-${elements.length}`} style={{ fontSize: 12 }}>
            {text}
          </Text>
        );
      }
    }

    if (match.startsWith('</')) {
      inText = true;
    } else {
      inText = false;
      const styleMatch = match.match(/style="([^"]*)"/);
      const style = styleMatch ? parseHtmlStyles(styleMatch[1]) : {};
      switch (tag) {
        case 'h1':
          elements.push(<View key={`h1-${elements.length}`} style={{ ...style, fontSize: 24, fontWeight: 'bold' }} />);
          break;
        case 'p':
          elements.push(<View key={`p-${elements.length}`} style={{ ...style, fontSize: 12 }} />);
          break;
        case 'span':
          elements.push(<Text key={`span-${elements.length}`} style={style} />);
          break;
        default:
          break;
      }
    }

    lastIndex = offset + match.length;
    return match;
  });

  if (lastIndex < html.length) {
    const text = html.substring(lastIndex);
    if (text.trim()) {
      elements.push(
        <Text key={`text-${elements.length}`} style={{ fontSize: 12 }}>
          {text}
        </Text>
      );
    }
  }

  return elements;
};

const TestPrint = () => {
  const htmlContent = `<h1><span style="color: rgb(0, 38, 133);">Terms and Conditions</span></h1><h3><u>These Terms &amp; Conditions ("Terms") govern the use of the Virtual A</u>fsar mobile application ("App"), the website Virtualafsar.com ("Website"), and any products or services provided by VIRTUAL ACHYUTAM&nbsp;LLP&nbsp;("Company/We/Us/Our"). Please read these Terms carefully before using the App, Website, or any products or services.<strong> Your use of the App, </strong>Website, or any <em>products or service</em>s signifies your <u>acceptance of these</u> Terms and your agreement to be legally bound by the</h3><ul><li>1</li><li>2</li><li>3</li><li>4</li><li>5</li><li>6</li></ul>`;

  const pdfComponents = htmlToPdfComponents(htmlContent);

  return (
    <div>
      <PDFDownloadLink document={<MyPDFDocument content={pdfComponents} />} fileName="document.pdf">
        {({ loading }) => (loading ? 'Loading document...' : 'Download PDF')}
      </PDFDownloadLink>
    </div>
  );
};

export default TestPrint;
