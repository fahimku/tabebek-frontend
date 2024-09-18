import { Text, View } from '@react-pdf/renderer';

export const fCapitalize = (str) => {
  return str
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

export function fSplitString(str, t) {
  return str
    .split(t)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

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
export const htmlToPdfComponents = (html) => {
  const elements = [];
  const tagRegex = /<\/?([a-z][a-z0-9]*)\b[^>]*>/gi;
  let lastIndex = 0;
  let inText = true;

  html?.replace(tagRegex, (match, tag, offset) => {
    if (offset > lastIndex) {
      const text = html.substring(lastIndex, offset);
      if (text.trim()) {
        elements.push(
          <Text key={`text-${elements.length}`} style={{ fontSize: 10 }}>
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
          elements.push(<View key={`p-${elements.length}`} style={{ ...style, fontSize: 8 }} />);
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
        <Text
          key={`text-${elements.length}`}
          // style={{ fontSize: 10 }}
        >
          {text}
        </Text>
      );
    }
  }

  return elements;
};

export function extractContent(s, space) {
  var span = document.createElement('span');
  span.innerHTML = s;
  if (space) {
    var children = span.querySelectorAll('*');
    for (var i = 0; i < children.length; i++) {
      if (children[i].textContent) children[i].textContent += ' ';
      else children[i].innerText += ' ';
    }
  }
  return [span.textContent || span.innerText].toString().replace(/ +/g, ' ');
}

export const getAlphaLabel = (index) => {
  let label = '';
  let num = index;
  while (num >= 0) {
    label = String.fromCharCode((num % 26) + 97) + label;
    num = Math.floor(num / 26) - 1;
  }
  return label;
};
