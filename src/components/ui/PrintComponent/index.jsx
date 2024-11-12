import { BlobProvider } from '@react-pdf/renderer';

const PrintComponent = ({ child, onPrintOpen }) => {
  let openOnce = false;
  console.log({ child, onPrintOpen });
  return (
    <div>
      <BlobProvider document={child}>
        {({ url }) => {
          console.log({ url });
          if (!openOnce && url) {
            window.open(url);
            openOnce = true;
            if (onPrintOpen) {
              onPrintOpen();
            }
          }
        }}
      </BlobProvider>
    </div>
  );
};

export default PrintComponent;
