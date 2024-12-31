import { useState } from 'react';
import { IconButton, MenuItem } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { useDispatch } from 'react-redux';
// import { ImportInventoryServices } from '../config/ServicesApi';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';
import DropDown from 'src/components/ui/DropDown';
import ImportFileModel from 'src/components/ui/ImportFileModel';
import { ImportInventoryPackages } from '../config/PackagesApi';
import { t } from 'i18next';

const OptionsDropdown = ({ setFlag, flag }) => {
  const [show, setShow] = useState(null);
  const [importShow, setImportShow] = useState(false);
  const [successData, setSuccessData] = useState({ disabled: true, data: [] });
  const [failedData, setFailedData] = useState({ disabled: true, data: [] });

  const dispatch = useDispatch();

  const downloadPackages = () => {
    setFlag(true);
  };

  return (
    <>
      <IconButton sx={{ ml: 0.5 }} onClick={(e) => setShow(e.currentTarget)}>
        <MoreVertIcon />
      </IconButton>

      {/* three dot dropdown */}
      <DropDown ddlist={[]} control={show} setcontrol={setShow}>
        <MenuItem onClick={() => setImportShow(true)}>{t('import')}</MenuItem>
        <MenuItem onClick={downloadPackages}>{t('export')}</MenuItem>
      </DropDown>
      {importShow && (
        <ImportFileModel
          downloadFileName={'packagesList'}
          successData={successData}
          failedFileHeaderArr={['Nphies Code', 'English Description', 'Arabic Description', 'Message']}
          successFileHeaderArr={['Nphies Code', 'English Description', 'Arabic Description', 'Message']}
          failedData={failedData}
          fileHeaderArr={[
            'Nphies Code',
            'English Description',
            'Arabic Description',
            'Classification',
            'Sub Classification',
            'Status',
            'Gender',
            'Start Date',
            'End Date',
            'Note', 
          ]}
          open={importShow}
          close={() => {
            setSuccessData({ disabled: true, data: [] });
            setFailedData({ disabled: true, data: [] });
            setImportShow(false);
          }}
          name="packages"
          type="inventory_packages"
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
              bodyData?.length > 0 &&
              bodyData.map(
                ([
                  nphies_code,
                  english_description,
                  arabic_description,
                  classification,
                  sub_classification,
                  status,
                  gender,
                  start_date,
                  end_date,
                  note,
                ]) => {
                  return {
                    nphies_code: nphies_code || '',
                    english_description: english_description || '',
                    arabic_description: arabic_description || '',
                    classification: classification || '',
                    sub_classification: sub_classification || '',
                    status: status || '',
                    gender: gender || '',
                    start_date: start_date || '',
                    end_date: end_date || '',
                    note: note || '',
                  };
                }
              );

              console.log('finalObj -->',finalObj)
            dispatch(ImportInventoryPackages(finalObj)).then(({ payload: { data } }) => {
              if (data.success) {
                if (data?.success_data.length > 0) {
                  setSuccessData(() => {
                    return {
                      disabled: false,
                      data: data?.success_data?.map(
                        ({ nphies_code, english_description, arabic_description, message }) => [
                          nphies_code,
                          english_description,
                          arabic_description,
                          message,
                        ]
                      ),
                    };
                  });
                  dispatch(GetClassifications());
                }
                if (data?.error_data.length > 0) {
                  setFailedData(() => {
                    return {
                      disabled: false,
                      data: data?.error_data?.map(
                        ({ nphies_code, english_description, arabic_description, message }) => [
                          nphies_code,
                          english_description,
                          arabic_description,
                          message,
                        ]
                      ),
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
