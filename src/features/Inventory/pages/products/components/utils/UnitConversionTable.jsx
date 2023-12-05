import { Grid, IconButton, MenuItem, TableCell, TableRow } from '@mui/material';
import React, { useEffect, useState } from 'react';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import MuiSelect from 'src/components/form/MuiSelect';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiTable from 'src/components/ui/MuiTable';
import ClearIcon from '@mui/icons-material/Clear';
import { GetUnitTypesList } from '../../config/ProductsApi';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { useParams } from 'react-router-dom';
import { handleVariantTable } from '../../config/ProductsSlice';

const UnitConversionTable = ({ list, setList, tableSelectUnit, unitType, control, setValue }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { unitTypeList, singleProductObj } = useSelector((state) => state.ProductsSlice);
  // console.log(list);

  const [loading, setLoading] = useState(false);
  // const [list, setList] = useState([
  //   {
  //     unit_of_id: null,
  //     number: null,
  //     of_unit_id: tableSelectUnit[0]?.unit_type,
  //     unit_purchase_price: null,
  //     purchase_price_include_vat: false,
  //     unit_selling_price: null,
  //     selling_price_include_vat: false,
  //     barcode: '',
  //   },
  //   {
  //     unit_of_id: null,
  //     number: null,
  //     of_unit_id: tableSelectUnit[0]?.unit_type,
  //     unit_purchase_price: null,
  //     purchase_price_include_vat: false,
  //     unit_selling_price: null,
  //     selling_price_include_vat: false,
  //     barcode: '',
  //   },
  // ]);

  useEffect(() => {
    setValue('ofUnitId', tableSelectUnit[0]?.unit_type);
  }, [tableSelectUnit]);

  useEffect(() => {
    if (id) {
      let arr = [];
      arr.unshift(singleProductObj?.product_variation);
      setList(singleProductObj?.product_variation);
    }
  }, []);

  const handleOpenUnitType = () => {
    if (unitTypeList?.length === 0) {
      setLoading(true);
      dispatch(GetUnitTypesList())
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setLoading(false);
          }
        });
    }
  };
  // console.log(list);

  const handleAddMore = () => {
    setList([
      ...list,
      {
        unit_of_id: null,
        number: null,
        of_unit_id: tableSelectUnit[0]?.unit_type,
        unit_purchase_price: null,
        purchase_price_include_vat: false,
        unit_selling_price: null,
        selling_price_include_vat: false,
        barcode: '',
      },
    ]);
    // dispatch(
    //   handleVariantTable({
    //     check: '1',
    //     unitType: tableSelectUnit[0]?.unit_type,
    //   })
    // );
  };

  const handleRemove = (selectedIndex) => {
    let arr = list.filter((_, index) => index !== selectedIndex);
    setList(arr);
  };

  return (
    <>
      <Grid item xs={12}>
        <MuiTable headlist={tableHead} id="variant_table">
          {list?.map((item, index) => {
            // if (index + 1 !== list.length) {
            return (
              <TableRow key={item?.id}>
                <TableCell sx={cellWidth}>
                  <MuiSelect
                    name={`unitof_${index}`}
                    onOpen={() => handleOpenUnitType()}
                    control={control}
                    rules={{
                      required: true,
                    }}
                  >
                    {unitType?.map((item) => (
                      <MenuItem value={item?.id}>{item?.unit_type}</MenuItem>
                    ))}
                  </MuiSelect>
                </TableCell>
                <TableCell>=</TableCell>
                <TableCell>
                  <MuiTextField
                    name={`number${index}`}
                    label=""
                    control={control}
                    rules={{
                      required: true,
                    }}
                  />
                </TableCell>
                <TableCell sx={cellWidth}>
                  <MuiTextField
                    name={`ofUnitId`}
                    label=""
                    disabled={true}
                    // inputValue={tableSelectUnit[0]?.unit_type}
                    control={control}
                    rules={{
                      required: true,
                    }}
                  />
                </TableCell>
                <TableCell>
                  <MuiTextField
                    name={`unitPurchasePrice_${index}`}
                    label=""
                    type="number"
                    control={control}
                    rules={{
                      required: true,
                    }}
                  />
                </TableCell>
                <TableCell>
                  <MuiCheckBox
                    name={`purchasePriceIncludeVat_${index}`}
                    control={control}
                    rules={{
                      required: false,
                    }}
                  />
                </TableCell>
                <TableCell>
                  <MuiTextField
                    name={`unitSellingPrice_${index}`}
                    label=""
                    type="number"
                    control={control}
                    rules={{
                      required: true,
                    }}
                  />
                </TableCell>
                <TableCell>
                  <MuiCheckBox
                    name={`sellingPriceIncludeVat_${index}`}
                    control={control}
                    rules={{
                      required: false,
                    }}
                  />
                </TableCell>
                <TableCell>
                  <MuiTextField
                    name={`barcode_${index}`}
                    label=""
                    control={control}
                    rules={{
                      required: true,
                    }}
                  />
                </TableCell>
                <TableCell align="center">
                  <IconButton disabled={index === 0 ? true : false} onClick={() => handleRemove(index)}>
                    <ClearIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            );
            // }
          })}
        </MuiTable>
      </Grid>
      <Grid item xs={12}>
        <MuiSubmitBtn
          type="button"
          marginLeft="0"
          width="6rem"
          height="2rem"
          text="add more"
          onClick={() => handleAddMore()}
        />
      </Grid>
    </>
  );
};

export default UnitConversionTable;

const tableHead = [
  '1 unit of',
  '=',
  'Number',
  'of unit',
  'unit purchase price',
  'purchase price includes vat',
  'unit selling price',
  'selling price includes vat',
  'barcode',
  'action',
];

const cellWidth = {
  width: '8rem',
};

// import { Grid, IconButton, MenuItem, TableCell, TableRow } from '@mui/material';
// import React, { useEffect, useState } from 'react';
// import MuiCheckBox from 'src/components/form/MuiCheckBox';
// import MuiSelect from 'src/components/form/MuiSelect';
// import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
// import MuiTextField from 'src/components/form/MuiTextField';
// import MuiTable from 'src/components/ui/MuiTable';
// import ClearIcon from '@mui/icons-material/Clear';
// import { GetUnitTypesList } from '../../config/ProductsApi';
// import { useDispatch, useSelector } from 'react-redux';
// import { useForm } from 'react-hook-form';
// import { useParams } from 'react-router-dom';

// const UnitConversionTable = ({ unitType }) => {
//   const dispatch = useDispatch();
//   const { id } = useParams();
//   const { control, setValue, watch } = useForm();
//   const { unitTypeList, singleProductObj } = useSelector((state) => state.ProductsSlice);

//   const [loading, setLoading] = useState(false);
//   const [list, setList] = useState([
//     {
//       unit_of_id: null,
//       number: null,
//       of_unit_id: unitType[0]?.unit_type,
//       unit_purchase_price: null,
//       purchase_price_include_vat: false,
//       unit_selling_price: null,
//       selling_price_include_vat: false,
//       barcode: '',
//     },
//     {
//       unit_of_id: null,
//       number: null,
//       of_unit_id: unitType[0]?.unit_type,
//       unit_purchase_price: null,
//       purchase_price_include_vat: false,
//       unit_selling_price: null,
//       selling_price_include_vat: false,
//       barcode: '',
//     },
//   ]);

//   useEffect(() => {
//     setValue('ofUnitId', unitType[0]?.unit_type);
//   }, [unitType]);

//   useEffect(() => {
//     if (id) {
//       let arr = [];
//       arr.unshift(singleProductObj?.product_variation);
//       setList(singleProductObj?.product_variation);
//     }
//   }, []);

//   const handleOpenUnitType = () => {
//     if (unitTypeList?.length === 0) {
//       setLoading(true);
//       dispatch(GetUnitTypesList())
//         .unwrap()
//         .then(({ data }) => {
//           if (data?.success) {
//             setLoading(false);
//           }
//         });
//     }
//   };

//   const handleAddMore = () => {
//     list?.forEach((_, index) => {
//       list[index].unit_of_id = watch(`unitof_${index}`);
//       list[index].of_unit_id = watch('ofUnitId');
//       list[index].number = watch(`number${index}`);
//       list[index].unit_purchase_price = watch(`unitPurchasePrice_${index}`);
//       list[index].unit_selling_price = watch(`unitSellingPrice_${index}`);
//       list[index].purchase_price_include_vat = watch(`purchasePriceIncludeVat_${index}`);
//       list[index].selling_price_include_vat = watch(`sellingPriceIncludeVat_${index}`);
//       list[index].barcode = watch(`barcode_${index}`);
//     });
//     let arr = [...list];
//     arr.unshift({
//       unit_of_id: null,
//       number: null,
//       of_unit_id: unitType[0]?.unit_type,
//       unit_purchase_price: null,
//       purchase_price_include_vat: false,
//       unit_selling_price: null,
//       selling_price_include_vat: false,
//       barcode: '',
//     });
//     setList(arr);
//   };

//   const handleRemove = (selectedIndex) => {
//     let arr = list.filter((_, index) => index !== selectedIndex);
//     setList(arr);
//   };

//   return (
//     <>
//       <Grid item xs={12}>
//         <MuiTable headlist={tableHead} id="variant_table">
//           {list?.map((item, index) => {
//             if (index + 1 !== list.length) {
//               return (
//                 <TableRow key={item?.id}>
//                   <TableCell sx={cellWidth}>
//                     <MuiSelect
//                       name={`unitof_${index}`}
//                       onOpen={() => handleOpenUnitType()}
//                       control={control}
//                       rules={{
//                         required: false,
//                       }}
//                     >
//                       {loading ? (
//                         <MenuItem value="">loading...</MenuItem>
//                       ) : (
//                         unitTypeList?.map((item) => <MenuItem value={item?.id}>{item?.unit_type}</MenuItem>)
//                       )}
//                     </MuiSelect>
//                   </TableCell>
//                   <TableCell>=</TableCell>
//                   <TableCell>
//                     <MuiTextField
//                       name={`number${index}`}
//                       label=""
//                       control={control}
//                       rules={{
//                         required: false,
//                       }}
//                     />
//                   </TableCell>
//                   <TableCell sx={cellWidth}>
//                     <MuiTextField
//                       name={`ofUnitId`}
//                       label=""
//                       disabled={true}
//                       control={control}
//                       rules={{
//                         required: false,
//                       }}
//                     />
//                   </TableCell>
//                   <TableCell>
//                     <MuiTextField
//                       name={`unitPurchasePrice_${index}`}
//                       label=""
//                       control={control}
//                       rules={{
//                         required: false,
//                       }}
//                     />
//                   </TableCell>
//                   <TableCell>
//                     <MuiCheckBox
//                       name={`purchasePriceIncludeVat_${index}`}
//                       control={control}
//                       rules={{
//                         required: false,
//                       }}
//                     />
//                   </TableCell>
//                   <TableCell>
//                     <MuiTextField
//                       name={`unitSellingPrice_${index}`}
//                       label=""
//                       control={control}
//                       rules={{
//                         required: true,
//                       }}
//                     />
//                   </TableCell>
//                   <TableCell>
//                     <MuiCheckBox
//                       name={`sellingPriceIncludeVat_${index}`}
//                       control={control}
//                       rules={{
//                         required: false,
//                       }}
//                     />
//                   </TableCell>
//                   <TableCell>
//                     <MuiTextField
//                       name={`barcode_${index}`}
//                       label=""
//                       control={control}
//                       rules={{
//                         required: false,
//                       }}
//                     />
//                   </TableCell>
//                   <TableCell align="center">
//                     <IconButton disabled={index === 0 ? true : false} onClick={() => handleRemove(index)}>
//                       <ClearIcon />
//                     </IconButton>
//                   </TableCell>
//                 </TableRow>
//               );
//             }
//           })}
//         </MuiTable>
//       </Grid>
//       <Grid item xs={12}>
//         <MuiSubmitBtn
//           type="button"
//           marginLeft="0"
//           width="6rem"
//           height="2rem"
//           text="add more"
//           onClick={() => handleAddMore()}
//         />
//       </Grid>
//     </>
//   );
// };

// export default UnitConversionTable;

// const tableHead = [
//   '1 unit of',
//   '=',
//   'Number',
//   'of unit',
//   'unit purchase price',
//   'purchase price includes vat',
//   'unit selling price',
//   'selling price includes vat',
//   'barcode',
//   'action',
// ];

// const cellWidth = {
//   width: '8rem',
// };
