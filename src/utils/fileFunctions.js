import * as XLSX from 'xlsx';

export const handleDownloadXLSX = async (data, fileName) => {
  // console.log('data',data)
  const s2ab = (s) => {
    const buf = new ArrayBuffer(s.length);
    const view = new Uint8Array(buf);
    for (let i = 0; i !== s.length; ++i) {
      view[i] = s.charCodeAt(i) & 0xff;
    }
    return buf;
  };

  // Create a workbook
  const workbook = XLSX.utils.book_new();

  // Add a worksheet with the data
  const worksheet = XLSX.utils.aoa_to_sheet(data);
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');

  // Convert the workbook to a binary string
  const binaryString = XLSX.write(workbook, { bookType: 'xlsx', type: 'binary' });

  // Convert the binary string to a Blob
  const blob = new Blob([s2ab(binaryString)], { type: 'application/octet-stream' });

  // Create a download link
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${fileName || 'file'}.xlsx`;

  // Trigger a click event to download the file
  a.click();

  // Clean up the URL.createObjectURL
  URL.revokeObjectURL(url);
};
