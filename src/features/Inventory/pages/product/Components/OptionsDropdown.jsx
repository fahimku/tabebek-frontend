import { useEffect, useState } from 'react';
import { IconButton, MenuItem } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { useSelector, useDispatch } from 'react-redux';
import { ImportInventoryServices } from '../../services/config/ServicesApi';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';
import DropDown from 'src/components/ui/DropDown';
import ImportFileModel from 'src/components/ui/ImportFileModel';
import { downloadDemo, exportProduct, importProduct } from '../configs/ProductCategoryApi';
import i18n from 'src/i18n/i18n';
import { t } from 'i18next';
const OptionsDropdown = ({ args }) => {
  const [show, setShow] = useState(null);
  const [importShow, setImportShow] = useState(false);
  const [successData, setSuccessData] = useState({ disabled: true, data: [] });
  const [failedData, setFailedData] = useState({ disabled: true, data: [] });

  const dispatch = useDispatch();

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
                        row['product_sku'],
                        row[i18n.dir() === 'ltr' ? 'product_name' : 'other_name'],
                        row['generic_name'],
                        row['product_code'],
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
                        'SKU',
                        'Product Name',
                        'Generic Name',
                        'Product Code',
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
          failedFileHeaderArr={['Nphies Code', 'English Description', 'Arabic Description', 'Message']}
          successFileHeaderArr={['Nphies Code', 'English Description', 'Arabic Description', 'Message']}
          failedData={failedData}
          fileHeaderArr={[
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
            'Quantity',
            'Barcode',
            'Inventory Item',
            'Selling Price',
            'Sales Account',
            'Selling Price Include Vat',
            'Buying Price',
            'Puchase Account',
            'Buying Price Include Vat',
            'POS Product',
            'Description',
            'Status',
          ]}
          open={importShow}
          close={() => {
            setSuccessData({ disabled: true, data: [] });
            setFailedData({ disabled: true, data: [] });
            setImportShow(false);
          }}
          name="products"
          type="inventory_product"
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
                  selling_price,
                  seles_account,
                  selling_include_vat,
                  buying_price,
                  purchase_account,
                  buying_include_vat,
                  pos_product,
                  description,
                  status,

                  selling_product,
                  cogs_account,
                  buying_product,
                  barcode_image,
                ]) => {
                  return {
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
                    selling_price,
                    seles_account,
                    selling_include_vat,
                    buying_price,
                    purchase_account,
                    buying_include_vat,
                    pos_product,
                    description,
                    status,

                    selling_product,
                    cogs_account,
                    buying_product,
                    barcode_image,
                  };
                }
              );

            dispatch(importProduct(finalObj)).then(({ payload: { data } }) => {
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
