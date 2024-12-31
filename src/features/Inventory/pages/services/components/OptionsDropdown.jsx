import { useState } from 'react';
import { IconButton, MenuItem } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { useSelector, useDispatch } from 'react-redux';
import { GetServices, ImportInventoryServices } from '../config/ServicesApi';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';
import DropDown from 'src/components/ui/DropDown';
import ImportFileModel from 'src/components/ui/ImportFileModel';
import { t } from 'i18next';

const OptionsDropdown = ({value}) => {
  const [show, setShow] = useState(null);
  const [importShow, setImportShow] = useState(false);
  const [successData, setSuccessData] = useState({ disabled: true, data: [] });
  const [failedData, setFailedData] = useState({ disabled: true, data: [] });

  const dispatch = useDispatch();
  const { activeSFilters, archivedFilters, expiredFilters } = useSelector((state) => state.ServiceSlice);

  let filters;
  if (value === 1) {
    filters = archivedFilters;
  } else if (value === 2) {
    filters = expiredFilters;
  } else {
    filters = activeSFilters; 
  }

  const handleDownload = async () => {
    // const body = {
    //   ...activeSFilters,
    //   start_point: 0,
    //   limit: 10000000,
    // };
    dispatch(GetServices(filters))
      .unwrap()
      .then(async ({ data }) => {
        // Flatten the array
        const flattenedArray =
          data?.data &&
          data?.data?.length > 0 &&
          data?.data?.reduce((result, item) => {
            // Add speciality to the result array
            result.push([ 
              `SER ${item?.code}`,
              item.english_description,
              item.arabic_description,
              item.service_type,
              item.classification_information?.name,
              item.sub_classification_information?.name,
              item?.survice_duration, 
              item.price,
              item.max_discount,
              item.max_discount_amount,
              item.minmum_price,
              item.discount,
              item.discount_amount,
              item.net_amount,
              item.tax_information?.description,
              'Number Of Session',
              item.special_url,
            ]);

            return result;
          }, []);

        await handleDownloadXLSX(
          [
            [
              'Service Code',
              'English Description',
              'Arabic Description',
              'Service Type',
              'Classification',
              'Sub Classification',
              'Service Duration',
              'Price',
              'Max Discount',
              'Max Discount Amount',
              'Minimum Price',
              'Discount',
              'Discount Amount',
              'Net Amount',
              'Tax',
              'Number Of Session',
              'Nphies Url',
            ],
            ...(flattenedArray || []),
          ],
          'ServiceList'
        );
      });
  };

  return (
    <>
      <IconButton sx={{ ml: 0.5 }} onClick={(e) => setShow(e.currentTarget)}>
        <MoreVertIcon />
      </IconButton>

      {/* three dot dropdown */}
      <DropDown ddlist={[]} control={show} setcontrol={setShow}>
        <MenuItem onClick={() => setImportShow(true)}>{t('import')}</MenuItem>
        <MenuItem onClick={() => handleDownload()}>{t('export')}</MenuItem>
      </DropDown>
      {importShow && (
        <ImportFileModel
          downloadFileName={'servicesList'}
          successData={successData}
          failedFileHeaderArr={['Nphies Code', 'English Description', 'Arabic Description', 'Message']}
          successFileHeaderArr={['Nphies Code', 'English Description', 'Arabic Description', 'Message']}
          failedData={failedData}
          fileHeaderArr={[
            'Nphies Code',
            'English Description',
            'Arabic Description',
            'Service Type',
            'Classification',
            'Sub Classification',
            'Service Duration',
            'Price',
            'Max Discount',
            'Max Discount Amount',
            'Minimum Price',
            'Discount',
            'Discount Amount',
            'Net Amount',
            'Tax',
            'Number Of Session',
            'Nphies Url',
          ]}
          open={importShow}
          close={() => {
            setSuccessData({ disabled: true, data: [] });
            setFailedData({ disabled: true, data: [] });
            setImportShow(false);
          }}
          name="services"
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
              bodyData?.length > 0 &&
              bodyData.map(
                ([
                  nphies_code,
                  english_description,
                  arabic_description,
                  service_type,
                  classification,
                  sub_classification,
                  service_duration,
                  price,
                  max_discount,
                  max_discount_amount,
                  minmum_price,
                  discoun,
                  discount_amount,
                  net_amount,
                  tax,
                  no_of_session,
                  commission,
                  special_url,
                ]) => {
                  return {
                    nphies_code,
                    english_description,
                    arabic_description,
                    service_type,
                    classification,
                    sub_classification,
                    service_duration,
                    price,
                    max_discount,
                    max_discount_amount,
                    minmum_price,
                    discoun,
                    discount_amount,
                    net_amount,
                    tax,
                    no_of_session,
                    commission,
                    special_url,
                  };
                }
              );

            dispatch(ImportInventoryServices(finalObj)).then(({ payload: { data } }) => {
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
