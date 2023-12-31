import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { IconButton, MenuItem } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { ImportClassification, GetClassifications } from '../config/ClassificationApi';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';
import DropDown from 'src/components/ui/DropDown';
import ImportFileModel from 'src/components/ui/ImportFileModel';
const OptionsDropdown = () => {
  const [show, setShow] = useState(null);
  const [importShow, setImportShow] = useState(false);
  const [successData, setSuccessData] = useState({ disabled: true, data: [] });
  const [failedData, setFailedData] = useState({ disabled: true, data: [] });

  const dispatch = useDispatch();
  const { classificationsList } = useSelector((s) => s.ClassificationSlice);

  return (
    <>
      <IconButton onClick={(e) => setShow(e.currentTarget)}>
        <MoreVertIcon />
      </IconButton>

      {/* three dot dropdown */}
      <DropDown ddlist={[]} control={show} setcontrol={setShow}>
        <MenuItem onClick={() => setImportShow(true)}>Import</MenuItem>
        <MenuItem
          onClick={async () => {
            // Flatten the array
            const flattenedArray = classificationsList.reduce((result, item) => {
              // Add speciality to the result array
              result.push([
                item.name,
                item.other_name,
                '', // Set to blank for all records
              ]);

              // Add sub_classification to the result array
              if (item.sub_classification && item.sub_classification.length > 0) {
                result.push(
                  ...item.sub_classification.map((sub) => [
                    sub.name,
                    sub.other_name,
                    item.name, // Set parentName
                  ])
                );
              }

              return result;
            }, []);

            // console.log(flattenedArray);
            await handleDownloadXLSX(
              [
                ['Classification Name', 'Classification Other Name', 'Parent Classification'],
                ...(flattenedArray || []),
              ],
              'ClassificationList'
            );
          }}
        >
          Export
        </MenuItem>
      </DropDown>
      {importShow && (
        <ImportFileModel
          downloadFileName={'classificationsList'}
          successData={successData}
          failedData={failedData}
          failedFileHeaderArr={['Classification Name', 'Classification Other Name', 'Message']}
          successFileHeaderArr={['Classification Name', 'Classification Other Name', 'Message']}
          fileHeaderArr={['Classification Name', 'Classification Other Name', 'Parent Classification']}
          open={importShow}
          close={() => {
            setSuccessData({ disabled: true, data: [] });
            setFailedData({ disabled: true, data: [] });
            setImportShow(false);
          }}
          name="classification"
          type="inventory_classification"
          onFileUpload={() => {
            setSuccessData({ disabled: true, data: [] });
            setFailedData({ disabled: true, data: [] });
          }}
          getRecords={(data, err) => {
            if (err) {
              return;
            }

            const [, ...bodyData] = data;
            const finalObj =
              bodyData &&
              bodyData.length > 0 &&
              bodyData.map(([name, other_name, parent_classification]) => {
                return {
                  name,
                  other_name,
                  parent_classification,
                };
              });

            dispatch(ImportClassification(finalObj)).then(({ payload: { data } }) => {
              if (data.success) {
                if (data?.success_data.length > 0) {
                  setSuccessData(() => {
                    return {
                      disabled: false,
                      data: data?.success_data?.map(({ name, other_name, message }) => [name, other_name, message]),
                    };
                  });
                  dispatch(GetClassifications());
                }
                if (data?.error_data.length > 0) {
                  setFailedData(() => {
                    return {
                      disabled: false,
                      data: data?.error_data?.map(({ name, other_name, message }) => [name, other_name, message]),
                    };
                  });
                }
              }
            });
          }}
        />
      )}
    </>
  );
};

export default OptionsDropdown;
