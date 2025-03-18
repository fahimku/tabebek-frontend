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

// Function to detect if text is RTL
const isRTLText = (text) => /[\u0600-\u06FF]/.test(text);

// Main function to convert HTML content to React PDF components with tag and styling support
export const htmlToPdfComponents = (html) => {
  const elements = [];
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');

  const processElement = (element, index) => {
    const tag = element.tagName.toLowerCase();
    const textContent = element.textContent || '';
    const isRTL = element.classList.contains('ql-direction-rtl');
    const alignment = isRTL ? 'right' : 'left';

    // Apply styles based on tag and inline styles
    let baseStyle = {
      fontSize: 10,
      fontWeight: element.classList.contains('ql-bold') ? 'bold' : 'normal',
      fontStyle: element.classList.contains('ql-italic') ? 'italic' : 'normal',
      textDecoration: [
        element.classList.contains('ql-underline') ? 'underline' : null,
        element.classList.contains('ql-strike') ? 'line-through' : null,
      ]
        .filter(Boolean)
        .join(' '),
      color: element.style.color || 'black',
      backgroundColor: element.style.backgroundColor || 'transparent',
      textAlign: alignment,
      direction: isRTL ? 'rtl' : 'ltr',
      marginBottom: 4,
    };

    // Set specific styles based on HTML tag
    switch (tag) {
      case 'h1':
        baseStyle.fontSize = 24;
        baseStyle.fontWeight = 'bold';
        break;
      case 'h2':
        console.log({ baseStyle, isRTL, alignment });
        baseStyle.fontSize = 20;
        baseStyle.fontWeight = 'bold';
        break;
      case 'h3':
        baseStyle.fontSize = 18;
        baseStyle.fontWeight = 'bold';
        break;
      case 'h4':
        baseStyle.fontSize = 16;
        baseStyle.fontWeight = 'bold';
        break;
      case 'h5':
        baseStyle.fontSize = 14;
        baseStyle.fontWeight = 'bold';
        break;
      case 'h6':
        baseStyle.fontSize = 12;
        baseStyle.fontWeight = 'bold';
        break;
      case 'p':
        baseStyle.fontSize = parseInt(element.style.fontSize) || 10;
        break;
      case 'span':
        // Parse any additional inline styles for spans
        baseStyle = { ...baseStyle, ...parseHtmlStyles(element.getAttribute('style') || '') };
        break;
      case 'br':
        // Add an empty Text component with marginBottom to act as a line break
        elements.push(<Text key={`br-${index}`} style={{ marginBottom: 4 }} />);
        return; // No further processing needed for <br>
      default:
        break;
    }

    // Only render if text content is not empty
    if (textContent.trim()) {
      elements.push(
        <Text key={`${tag}-${index}`} style={baseStyle}>
          {textContent}
        </Text>
      );
    }
  };

  // Process each element
  doc.body.childNodes.forEach((node, index) => {
    if (node.nodeType === Node.ELEMENT_NODE) {
      console.log({ node, index });
      processElement(node, index);
    } else if (node.nodeType === Node.TEXT_NODE && node.textContent.trim()) {
      // Handle any stray text nodes directly
      elements.push(
        <Text
          key={`text-${index}`}
          style={{
            fontSize: 10,
            marginBottom: 4,
          }}
        >
          {node.textContent}
        </Text>
      );
    }
  });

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

export function findInsCompanyName(mainString) {
  var arr = ['etihad', 'tawuniya', 'bupa', 'medgulf'];
  mainString = mainString.toLowerCase(); // Convert input string to lowercase

  for (let i = 0; i < arr.length; i++) {
    if (mainString.includes(arr[i])) {
      return arr[i]; // Returns the first found substring
    }
  }
  return null; // Returns null if no match is found
}

export const parseHTML = (html) => {
  const tempDiv = document.createElement("div");
  tempDiv.innerHTML = html;
  const nodes = tempDiv.childNodes;

  const isArabic = (text) => {
    const arabicRegex = /[\u0600-\u06FF\u0750-\u077F]/;
    return arabicRegex.test(text);
  };

  const parseNode = (node, index, parentTag) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const textContent = node.textContent.trim();
      if (!textContent) return null;

      return (
        <Text
          key={index}
          style={[
            styles.text,
            isArabic(textContent) ? styles.arabicText : styles.englishText,
          ]}
        >
          {textContent}
        </Text>
      );
    }

    if (node.nodeType === Node.ELEMENT_NODE) {
      switch (node.tagName.toLowerCase()) {
        case "h1":
          return <Text key={index} style={styles.h1}>{Array.from(node.childNodes).map((child, i) => parseNode(child, i))}</Text>;
        case "h2":
          return <Text key={index} style={styles.h2}>{Array.from(node.childNodes).map((child, i) => parseNode(child, i))}</Text>;
        case "h3":
          return <Text key={index} style={styles.h3}>{Array.from(node.childNodes).map((child, i) => parseNode(child, i))}</Text>;
        case "strong":
          return <Text key={index} style={styles.bold}>{node.textContent}</Text>;
        case "em":
          return <Text key={index} style={styles.italic}>{node.textContent}</Text>;
        case "u":
          return <Text key={index} style={styles.underline}>{node.textContent}</Text>;
        case "ul":
          return <View key={index} style={styles.list}>{Array.from(node.childNodes).map((child, i) => parseNode(child, i, "ul"))}</View>;
        case "ol":
          return <View key={index} style={styles.list}>{Array.from(node.childNodes).map((child, i) => parseNode(child, i, "ol"))}</View>;
        case "li":
          return (
            <View key={index} style={styles.listItem}>
              {parentTag === "ol" ? (
                <Text style={styles.number}>
                  {index + 1}.{" "}
                  <Text style={styles.listText}>{Array.from(node.childNodes).map((child, i) => parseNode(child, i))}</Text>
                </Text>
              ) : (
                <>
                  <Text style={styles.bullet}>• </Text>
                  <Text style={styles.listText}>{Array.from(node.childNodes).map((child, i) => parseNode(child, i))}</Text>
                </>
              )}
            </View>
          );
        case "p":
          return (
            <Text
              key={index}
              style={[
                styles.paragraph,
                isArabic(node.textContent) ? styles.arabicText : styles.englishText,
              ]}
            >
              {Array.from(node.childNodes).map((child, i) => parseNode(child, i))}
            </Text>
          );
        default:
          return <Text key={index}>{Array.from(node.childNodes).map((child, i) => parseNode(child, i))}</Text>;
      }
    }
    return null;
  };

  return Array.from(nodes).map((node, index) => parseNode(node, index, null));
};

const styles = {
  text: { fontSize: 10, color: "#69788f" },
  h1: { fontWeight: "bold", color: "#69788f", fontSize: 20 },
  h2: { fontWeight: "bold", color: "#69788f", fontSize: 18 },
  h3: { fontWeight: "bold", color: "#69788f", fontSize: 16 },
  bold: { fontWeight: "bold", color: "#69788f", fontSize: 10 },
  italic: { fontStyle: "italic", fontSize: 10 },
  underline: { textDecoration: "underline", fontSize: 10 },
  paragraph: { fontSize: 10, marginBottom: 5, color: "#69788f" },
  list: { marginVertical: 5 },
  listItem: { flexDirection: "row", alignItems: "center", marginLeft: 8, marginVertical: 2 },
  bullet: { fontSize: 10, marginRight: 8, color: "#69788f" },
  number: { fontSize: 10, fontWeight: "bold", marginRight: 5, color: "#69788f" },
  listText: { fontSize: 10 },
  englishText: { textAlign: "left", direction: "ltr" },
  arabicText: { textAlign: "right", direction: "rtl" },
};


// export const parseHTML = (html) => {
//   const tempDiv = document.createElement("div");
//   tempDiv.innerHTML = html;
//   const nodes = tempDiv.childNodes;

//   const parseNode = (node, index, parentTag) => {
//     if (node.nodeType === Node.TEXT_NODE) {
//       return <Text key={index} style={styles.text}>{node.textContent}</Text>;
//     }

//     if (node.nodeType === Node.ELEMENT_NODE) {
//       switch (node.tagName.toLowerCase()) {
//         case "h1":
//           return <Text key={index} style={styles.h1}>{Array.from(node.childNodes).map((child, i) => parseNode(child, i))}</Text>;
//         case "h2":
//           return <Text key={index} style={styles.h2}>{Array.from(node.childNodes).map((child, i) => parseNode(child, i))}</Text>;
//         case "h3":
//           return <Text key={index} style={styles.h3}>{Array.from(node.childNodes).map((child, i) => parseNode(child, i))}</Text>;
//         case "strong":
//           return <Text key={index} style={styles.bold}>{node.textContent}</Text>;
//         case "em":
//           return <Text key={index} style={styles.italic}>{node.textContent}</Text>;
//         case "u":
//           return <Text key={index} style={styles.underline}>{node.textContent}</Text>;
//         case "ul":
//           return <View key={index} style={styles.list}>{Array.from(node.childNodes).map((child, i) => parseNode(child, i, "ul"))}</View>;
//         case "ol":
//           return <View key={index} style={styles.list}>{Array.from(node.childNodes).map((child, i) => parseNode(child, i, "ol"))}</View>;
//         case "li":
//           return (
//             <View key={index} style={styles.listItem}>
//               {parentTag === "ol" ? (
//                 <Text style={styles.number}>
//                   {index + 1}.{" "}
//                   <Text style={styles.listText}>{Array.from(node.childNodes).map((child, i) => parseNode(child, i))}</Text>
//                 </Text>
//               ) : (
//                 <>
//                   <Text style={styles.bullet}>• </Text>
//                   <Text style={styles.listText}>{Array.from(node.childNodes).map((child, i) => parseNode(child, i))}</Text>
//                 </>
//               )}
//             </View>
//           );
//         case "p":
//           return <Text key={index} style={styles.paragraph}>{Array.from(node.childNodes).map((child, i) => parseNode(child, i))}</Text>;
//         default:
//           return <Text key={index}>{Array.from(node.childNodes).map((child, i) => parseNode(child, i))}</Text>;
//       }
//     }

//     return null;
//   };

//   return Array.from(nodes).map((node, index) => parseNode(node, index, null));
// };


// const styles = {
//   text: { fontSize: 8, color: "#69788f" },
//   h1: { fontWeight: "bold", color: "#69788f", fontSize: 20 },
//   h2: { fontWeight: "bold", color: "#69788f", fontSize: 18 },
//   h3: { fontWeight: "bold", color: "#69788f", fontSize: 16 },
//   bold: { fontWeight: "bold", color: "#69788f", fontSize: 10 },
//   italic: { fontStyle: "italic", fontSize: 8 },
//   underline: { textDecoration: "underline", fontSize: 8 },
//   paragraph: { fontSize: 8, marginBottom: 2, color: "#69788f" },
//   list: { marginVertical: 5 },
//   listItem: { flexDirection: "row", alignItems: "center", marginLeft: 8, marginVertical: 2 },
//   bullet: { fontSize: 8, marginRight: 8, color: "#69788f" },
//   number: { fontSize: 8, fontWeight: "bold", marginRight: 5, color: "#69788f" },
//   listText: { fontSize: 8 },
// };