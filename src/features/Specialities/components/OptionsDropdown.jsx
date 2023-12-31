import { IconButton, MenuItem } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import React from 'react';
import DropDown from 'src/components/ui/DropDown';
import { useDispatch } from 'react-redux';
import { useState } from 'react';
import ImportFileModel from 'src/components/ui/ImportFileModel';
import { ImportSpecialities, GetSpecialities } from '../config/SpecialitiesApi';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';
import { useSelector } from 'react-redux';
const optionsDropdown = () => {
  const [show, setShow] = useState(null);
  const [importShow, setImportShow] = useState(false);
  const [successData, setSuccessData] = useState({ disabled: true, data: [] });
  const [failedData, setFailedData] = useState({ disabled: true, data: [] });

  const dispatch = useDispatch();
  const { specialitiesList } = useSelector((s) => s.SpecialitySlice);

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
            const flattenedArray =
              specialitiesList &&
              specialitiesList.length > 0 &&
              specialitiesList.reduce((result, item) => {
                // Add speciality to the result array
                result.push([
                  item.code,
                  item.name,
                  item.other_name,
                  '', // Set to blank for all records
                ]);

                // Add sub_speciality to the result array
                if (item.sub_speciality && item.sub_speciality.length > 0) {
                  result.push(
                    ...item.sub_speciality.map((sub) => [
                      item.code,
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
                ['Speciality Code', 'Speciality Name', 'Speciality Other Name', 'Parent Speciality'],
                ...(flattenedArray || []),
              ],
              'SpecialityList'
            );
          }}
        >
          Export
        </MenuItem>
        {/* <MenuItem onClick={() => dispatch(ExportSpecialities())}>Export</MenuItem> */}
      </DropDown>
      {importShow && (
        <ImportFileModel
          downloadFileName={'SpecialitiesList'}
          successData={successData}
          failedData={failedData}
          failedFileHeaderArr={['Speciality Name', 'Speciality Other Name', 'Message']}
          successFileHeaderArr={['Speciality Name', 'Speciality Other Name', 'Message']}
          fileHeaderArr={['Speciality Code', 'Speciality Name', 'Speciality Other Name', 'Parent Speciality']}
          open={importShow}
          close={() => {
            setSuccessData({ disabled: true, data: [] });
            setFailedData({ disabled: true, data: [] });
            setImportShow(false);
          }}
          name="specialities"
          type="inventory_speciality"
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
              bodyData.map(([code, name, other_name, sub_speciality]) => {
                return {
                  code,
                  name,
                  other_name,
                  sub_speciality,
                };
              });

            dispatch(ImportSpecialities(finalObj)).then(({ payload: { data } }) => {
              if (data.success) {
                if (data?.success_data.length > 0) {
                  setSuccessData(() => {
                    return {
                      disabled: false,
                      data: data?.success_data?.map(({ name, other_name, message }) => [
                        name,
                        other_name,
                        message,
                      ]),
                    };
                  });
                  dispatch(GetSpecialities());
                }
                if (data?.error_data.length > 0) {
                  setFailedData(() => {
                    return {
                      disabled: false,
                      data: data?.error_data?.map(({ name, other_name, message }) => [
                        name,
                        other_name,
                        message,
                      ]),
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

export default optionsDropdown;
