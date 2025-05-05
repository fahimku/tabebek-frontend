import { useState } from 'react';
import { IconButton, MenuItem } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { useDispatch } from 'react-redux';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';
import DropDown from 'src/components/ui/DropDown';
import ImportFileModel from 'src/components/ui/ImportFileModel';
import { exportProduct, importProduct } from '../configs/ProductCategoryApi';
import i18n from 'src/i18n/i18n';
import { t } from 'i18next';
import { randomFixedInteger } from 'src/constants/helper';

const importProductHeader = [
  'Product Type',
  'Product SKU',
  'Product Name',
  'Product Other Name',
  'Generic Name',
  'SFDA Code',
  'Product Category',
  'Unit Type',
  'Valuation Method',
  'Taxes',
  'Minimum Item Level',
  'Minimum Order Level',
  'Barcode',
  'Inventory Item',
  'Selling Product',
  'Selling Price',
  'Selling Price Include Vat',
  'Buying Product',
  'Buying Price',
  'Buying Price Include Vat',
  'POS Product',
  'Description',
  'Status',
];

const OptionsDropdown = ({ args }) => {
  const dispatch = useDispatch();

  const [show, setShow] = useState(null);
  const [importShow, setImportShow] = useState(false);
  const [successData, setSuccessData] = useState({ disabled: true, data: [] });
  const [failedData, setFailedData] = useState({ disabled: true, data: [] });

  const handleClose = () => {
    setSuccessData({ disabled: true, data: [] });
    setFailedData({ disabled: true, data: [] });
    setImportShow(false);
  };

  const handleOnUploadFile = async () => {
    setSuccessData({ disabled: true, data: [] });
    setFailedData({ disabled: true, data: [] });
  };

  const handleRecordsData = async (data, err) => {
    if (err) {
      return;
    }

    const [, ...bodyData] = data;
    const finalObj =
      bodyData &&
      bodyData?.length > 0 &&
      bodyData.map(
        ([
          product_type,
          product_sku,
          product_name,
          other_name,
          generic_name,
          sfda_code,
          category,
          unit_type,
          valuation_method,
          tax_id,
          mininum_order_level,
          mininum_item_level,
          barcode,
          inventory_item,
          selling_product,
          selling_price,
          selling_include_vat,
          buying_product,
          buying_price,
          buying_include_vat,
          pos_product,
          description,
          status,
        ]) => {
          const p_sku = randomFixedInteger(12);
          const p_barcode = randomFixedInteger(16);
          return {
            product_type: product_type || '',
            product_sku: product_sku ? product_sku : p_sku || '',
            product_name: product_name || '',
            other_name: other_name || '',
            generic_name: generic_name || '',
            sfda_code: sfda_code || '',
            category: category || '',
            unit_type: unit_type || '',
            valuation_method: valuation_method || '',
            tax_id: tax_id || '',
            mininum_order_level: mininum_order_level || 0,
            mininum_item_level: mininum_item_level || 0,
            barcode: barcode ? barcode : p_barcode || '',
            inventory_item: inventory_item === 'Yes' ? true : false,
            selling_product: selling_product === 'Yes' ? true : false,
            selling_price: selling_price || 0,
            selling_include_vat: selling_include_vat === 'Yes' ? true : false,
            buying_product: buying_product === 'Yes' ? true : false,
            buying_price: buying_price || '',
            buying_include_vat: buying_include_vat === 'Yes' ? true : false,
            pos_product: pos_product === 'Yes' ? true : false,
            description: description || '',
            status: status || '',
          };
        }
      );
    // console.log({ finalObj });
    // return;

    dispatch(importProduct(finalObj)).then(({ payload: { data } }) => {
      if (data.success) {
        if (data?.success_data.length > 0) {
          setSuccessData(() => {
            return {
              disabled: false,
              data: data?.success_data?.map(
                ({ product_type, product_sku, product_name, product_other_name, message }) => [
                  product_type,
                  product_sku,
                  product_name,
                  product_other_name,
                  message,
                ]
              ),
            };
          });
        }
        if (data?.error_data.length > 0) {
          setFailedData(() => {
            return {
              disabled: false,
              data: data?.error_data?.map(
                ({ product_type, product_sku, product_name, product_other_name, message }) => [
                  product_type,
                  product_sku,
                  product_name,
                  product_other_name,
                  message,
                ]
              ),
            };
          });
        }
      }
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
        <MenuItem
          onClick={async () => {
            dispatch(exportProduct(args))
              .unwrap()
              .then(async ({ data }) => {
                if (data.success) {
                  const flattenedArray =
                    data?.data &&
                    data?.data.length > 0 &&
                    data?.data.reduce((result, row) => {
                      // Add speciality to the result array
                      result.push([
                        row['product_code'],
                        row[i18n.dir() === 'ltr' ? 'product_name' : 'other_name'],
                        row['generic_name'],
                        row['product_sku'],
                        row?.category_information
                          ? row?.category_information?.code +
                            ' - ' +
                            row?.category_information[i18n.dir() === 'ltr' ? 'name' : 'other_name']
                          : '',
                        row?.unit_type_information[i18n.dir() === 'ltr' ? 'unit_type' : 'unit_type_arabic'],
                        row['buying_price']?.toString().replace(/(?<=\d)(?=(\d{3})+(\.\d+)?$)/g, ','),
                        row['selling_price']?.toString().replace(/(?<=\d)(?=(\d{3})+(\.\d+)?$)/g, ','),
                        row['qty'],
                        row['mininum_item_level'],
                        row['mininum_order_level'],
                        row['valuation_method'],
                        row['product_type'],
                      ]);

                      return result;
                    }, []);

                  await handleDownloadXLSX(
                    [
                      [
                        'Code',
                        'Product Name',
                        'Generic Name',
                        'SKU',
                        'Category Name',
                        'Unit Type',
                        'Buying Price',
                        'Selling Price',
                        'Qty',
                        'Minium Item Level',
                        'Minium Order Level',
                        'Valuation Method',
                        'Product Type',
                      ],
                      ...(flattenedArray || []),
                    ],
                    'ProductList'
                  );
                }
              });
            // Flatten the array
          }}
        >
          {t('export')}
        </MenuItem>
      </DropDown>
      {importShow && (
        <ImportFileModel
          downloadFileName={'ProductList'}
          successData={successData}
          failedFileHeaderArr={importProductHeader}
          successFileHeaderArr={importProductHeader}
          failedData={failedData}
          fileHeaderArr={importProductHeader}
          open={importShow}
          close={() => handleClose()}
          name="products"
          type="inventory_product"
          onFileUpload={() => handleOnUploadFile()}
          getRecords={(data, err) => handleRecordsData(data, err)}
        />
      )}
    </>
  );
};

export default OptionsDropdown;
