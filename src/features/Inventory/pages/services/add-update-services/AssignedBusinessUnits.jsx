import { Box, Grid, IconButton, MenuItem, Typography } from '@mui/material';
import React, { useCallback, useEffect, useState } from 'react';
import { StyledDataTable, TableInputWrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import DeleteIcon from '@mui/icons-material/Delete';
import { useDispatch } from 'react-redux';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiTextField from 'src/components/form/MuiTextField';
import { useSelector } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import AddIcon from '@mui/icons-material/Add';
import { t } from 'i18next';
import {
  AssignServicesToBranch,
  BusinessUnitTax,
  DeleteAssignServicesToBranch,
  GetAssignServicesToBranch,
  SubClassificationBranchWise,
  ViewSingleService,
  ViewSingleSharedService,
} from '../config/ServicesApi';
import { useParams } from 'react-router-dom';
import { getDiscountAmount, getDiscountPercent, getFixedAmount } from 'src/constants/helper';
import { toast } from 'react-toastify';
import MuiSelect from 'src/components/form/MuiSelect';
import MuiModal from 'src/components/ui/MuiModal';

const BranchSelect = ({ row, index, branchList, handleData, data }) => {
  const [search, setSearch] = useState('');
  const [newList, setNewList] = useState([]);

  const handleOpen = () => {
    var list = [];
    branchList?.map((item) => {
      const findone = data?.find((i) => i?.business_unit_information?.id === item?.id);
      if (findone?.business_unit_information?.id) {
        if (findone?.business_unit_information?.id !== row?.business_unit_information?.id) {
          list.push({
            ...item,
            status: true,
          });
        } else {
          list.push({
            ...item,
            status: false,
          });
        }
      } else {
        list.push({
          ...item,
          status: false,
        });
      }
    });
    setNewList(list);
  };

  return (
    <Box sx={inputStyle}>
      <MuiAutoComplete
        label=""
        disableClearable={true}
        list={newList || []}
        getOptionDisabled={(option) => option?.status || false}
        isOptionEqualToValue={(option, value) => option?.id === value?.id}
        getOptionLabel={(option) => option?.name || ''}
        inputValue={search}
        onInputChange={(newValue) => setSearch(newValue)}
        value={row?.business_unit_information}
        changehandler={(newValue) =>
          handleData({
            check: 'bu',
            newValue,
            index,
          })
        }
        onOpen={() => handleOpen()}
      />
    </Box>
  );
};

const TaxSelect = ({ row, index, handleData, taxList }) => {
  const [search, setSearch] = useState('');

  return (
    <Box sx={inputStyle}>
      <MuiAutoComplete
        label=""
        disableClearable={true}
        list={taxList || []}
        isOptionEqualToValue={(option, value) => option?.id === value?.id}
        getOptionLabel={(option) => option?.description || ''}
        inputValue={search}
        onInputChange={(newValue) => setSearch(newValue)}
        value={row?.tax_information}
        changehandler={(newValue) =>
          handleData({
            check: 'tax',
            newValue,
            index,
          })
        }
      />
    </Box>
  );
};

const AssignedBusinessUnits = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { singleService, isServiceClone } = useSelector((state) => state.ServiceSlice);

  const [data, setData] = useState([]);
  const [branchList, setbranchList] = useState([]);
  const [taxList, setTaxList] = useState([]);
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [selectedItem, setSelectedItem] = useState();
  // console.log(singleService);
  var findTax = null;

  useEffect(() => {
    // if (id || singleService?.id) {
    //   dispatch(ViewSingleService(id || isServiceClone)).then((data) => {});
    // }

    dispatch(SubClassificationBranchWise(singleService?.sub_classification_id))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          var newdata = data?.data;
          // var demoarr = [
          //   {
          //     id: 75,
          //     name: 'pakist jajni iosdf',
          //     currency_converter: 3,
          //   },
          //   {
          //     id: 76,
          //     name: '123 jajni iosdf',
          //     currency_converter: 3,
          //   },
          //   {
          //     id: 78,
          //     name: '345fgh iosdf',
          //     currency_converter: 3,
          //   },
          // ];
          // demoarr?.map((i) => {
          //   newdata.push(i);
          // });
          setbranchList(newdata);
        }
      });

    dispatch(BusinessUnitTax())
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setTaxList(data?.data);
          findTax = data?.data?.find((i) => i?.id === singleService?.tax_information?.id);
        }
      });
    if (id || singleService?.id) {
      dispatch(GetAssignServicesToBranch(id || singleService?.id))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            if (data?.data?.length > 0) {
              setData(data?.data);
            } else {
              setData([
                ...data?.data,
                {
                  business_unit_information: null,
                  price: singleService?.price,
                  discount: singleService?.discount,
                  discount_amount: singleService?.discount_amount,
                  net_amount: singleService?.net_amount,
                  tax_information: findTax,
                },
              ]);
            }
          }
        });
    }
  }, []);

  useEffect(() => {
    if (isConfirm) {
      dispatch(
        DeleteAssignServicesToBranch({
          business_unit_id: selectedItem?.business_unit_id,
          service_id: selectedItem?.service_id,
        })
      )
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setSelectedItem();
            setIsConfirm(false);
            setOpenDelete(false);
            dispatch(GetAssignServicesToBranch(id || singleService?.id))
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                if (data?.data?.length > 0) {
                  setData(data?.data);
                } else {
                  setData([
                    ...data?.data,
                    {
                      business_unit_information: null,
                      price: singleService?.price,
                      discount: singleService?.discount,
                      discount_amount: singleService?.discount_amount,
                      net_amount: singleService?.net_amount,
                      tax_information: findTax,
                    },
                  ]);
                }
              }
            });
          }
        });
    }
  }, [isConfirm]);

  const handledisc = (row, index, newValue) => {
    if (Number(newValue) <= singleService?.max_discount) {
      handleData({ check: 'discount', newValue, index });
    } else {
      handleData({ check: 'discount', newValue: singleService?.max_discount, index });
    }
  };
  const handlediscAmt = (row, index, newValue) => {
    if (Number(newValue) <= singleService?.max_discount_amount) {
      handleData({ check: 'disc_amt', newValue, index });
    } else {
      handleData({ check: 'disc_amt', newValue: singleService?.max_discount_amount, index });
    }
  };

  const handleDiscountWithType = (newValue, row, index) => {
    if (row?.discount_type === '%') {
      // console.log('%');
      handledisc(row, index, newValue);
    } else if (row?.discount_type === 'AMT') {
      // console.log('AMT');
      handlediscAmt(row, index, newValue);
    } else {
      console.log(t('something_went_wrong'));
    }
  };

  const handleDiscType = (row, newValue, index) => {
    handleData({ check: 'discType', newValue, index });
    if (newValue === '%') {
      handleData({ check: 'discount', newValue: row?.discount, index });
    } else {
      handleData({ check: 'disc_amt', newValue: row?.discount_amount, index });
    }
  };

  const handleData = useCallback(
    (payload) => {
      const arr = [...data];
      switch (payload?.check) {
        case 'bu':
          arr[payload?.index].business_unit_information = payload?.newValue;
          break;
        case 'price':
          arr[payload?.index].price = payload?.newValue;
          var newDiscountAmt = getDiscountAmount(arr[payload?.index].discount, 1, payload?.newValue);
          arr[payload?.index].discount_amount = newDiscountAmt;
          // qty 1 that's why directly
          var gAmt = Number(payload?.newValue) - newDiscountAmt;
          arr[payload?.index].net_amount = gAmt;
          break;
        case 'discount':
          arr[payload?.index].discount = payload?.newValue;
          var newDiscountAmt = getDiscountAmount(payload?.newValue, 1, arr[payload?.index].price);
          arr[payload?.index].discount_amount = newDiscountAmt;
          // qty 1 that's why directly
          var gAmt = arr[payload?.index].price - newDiscountAmt;
          arr[payload?.index].net_amount = gAmt;
          break;
        case 'disc_amt':
          arr[payload?.index].discount_amount = payload?.newValue;
          const newDiscount = getDiscountPercent(payload?.newValue, 1, arr[payload?.index].price);
          arr[payload?.index].discount = newDiscount;
          // qty 1 that's why directly
          var gAmt = arr[payload?.index].price - payload?.newValue;
          arr[payload?.index].net_amount = gAmt;
          break;
        case 'tax':
          arr[payload?.index].tax_information = payload?.newValue;
          break;
        case 'discType':
          arr[payload?.index].discount_type = payload?.newValue;
          break;
        default:
        // code block
      }
      setData(arr);
    },
    [data]
  );

  const handleDeleteRow = (row) => {
    // var newArr = data.filter((_, i) => i !== index);
    // setData(newArr);
    setSelectedItem(row)
    setOpenDelete(true);
  };

  const tableColums = [
    {
      name: 'Branch',
      sortable: false,
      minWidth: '200px',
      cell: (row, index) => (
        <BranchSelect row={row} index={index} branchList={branchList} handleData={handleData} data={data} />
      ),
      selector: (row) => row?.business_unit_information?.name || '-',
    },
    {
      name: 'Price',
      sortable: false,
      cell: (row, index) => (
        <MuiTextField
          label=""
          type="number"
          inputValue={row?.price}
          changehandler={(newValue) => {
            // if (Number(newValue) < singleService?.price) {
            handleData({ check: 'price', newValue, index });
            // } else {
            //   handleData({ check: 'price', newValue: singleService?.price, index });
            // }
          }}
        />
      ),
    },
    {
      name: t('discount'),
      sortable: false,
      omit: false,
      selector: (row) => (row?.discount_type === '%' ? row?.discount : row?.discount_amount || 0),
      cell: (row, index) => (
        <TableInputWrapper isStyle={false}>
          <MuiTextField
            inputValue={Number(
              getFixedAmount(row?.discount_type === '%' ? row?.discount : row?.discount_amount)
            ).toString()}
            type="number"
            disabled={false}
            changehandler={(newValue) => handleDiscountWithType(newValue, row, index)}
          />
          {row?.type !== 'Package' && (
            <Box className="discDropDown">
              <MuiSelect
                label=""
                name="discountType"
                value={row?.discount_type || '%'}
                changeHandler={(newValue) => handleDiscType(row, newValue, index)}
              >
                {['%', 'AMT'].map((option) => (
                  <MenuItem key={option} value={option}>
                    {option}
                  </MenuItem>
                ))}
              </MuiSelect>
            </Box>
          )}
        </TableInputWrapper>
      ),
      conditionalCellStyles: [
        {
          when: (row) => row?.discount >= 0 || !row?.discount,
          style: {
            padding: '0',
            minWidth: '12rem',
          },
        },
      ],
    },
    {
      name: 'Net Amt.',
      sortable: false,
      selector: (row) => row?.net_amount || '-',
    },
    {
      name: 'Tax',
      sortable: false,
      // minWidth: '20%',
      cell: (row, index) => <TaxSelect row={row} index={index} taxList={taxList} handleData={handleData} />,
    },
    {
      name: 'Action',
      cell: (row, index) => (
        <IconButton 
        disabled={row?.business_unit_id ? false : true}
        onClick={() => handleDeleteRow(row)}>
          <DeleteIcon />
        </IconButton>
      ),
      allowOverflow: true,
      button: true,
    },
  ];

  const handleAddMore = () => {
    var lastObj = data[data?.length - 1];
    // var findTax = taxList?.find((i) => i?.id === singleService?.tax_information?.id);
    // console.log(findTax);
    if (
      lastObj?.business_unit_information?.id &&
      // !lastObj?.price &&
      // !lastObj?.discount &&
      // !lastObj?.discount_amount &&
      // !lastObj?.net_amount &&
      lastObj?.tax_information?.id
    ) {
      setData([
        ...data,
        {
          business_unit_information: null,
          price: singleService?.price,
          discount: singleService?.discount,
          discount_amount: singleService?.discount_amount,
          net_amount: singleService?.net_amount,
          tax_information: findTax,
        },
      ]);
    } else {
      if (data?.length === 0) {
        setData([
          ...data,
          {
            business_unit_information: null,
            price: singleService?.price,
            discount: singleService?.discount,
            discount_amount: singleService?.discount_amount,
            net_amount: singleService?.net_amount,
            tax_information: findTax,
          },
        ]);
      } else {
        toast.warn('Please fill previous data first.');
      }
    }
  };

  const handleSave = () => {
    var lastObj = data[data?.length - 1];
    if (
      lastObj?.business_unit_information?.id &&
      // !lastObj?.price &&
      // !lastObj?.discount &&
      // !lastObj?.discount_amount &&
      // !lastObj?.net_amount &&
      lastObj?.tax_information?.id
    ) {
      var arr = [];
      data?.forEach((i) => {
        arr.push({
          business_unit_id: i?.business_unit_information?.id,
          price: i?.price,
          discount: i?.discount,
          discount_amount: i?.discount_amount,
          net_amount: i?.net_amount,
          tax_id: i?.tax_information?.id,
          discount_type: i?.discount_type || '%',
        });
      });
      const body = {
        service_id: id || singleService?.id,
        branch: arr,
      };
      dispatch(AssignServicesToBranch(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setSelectedItem();
            setIsConfirm(false);
            setOpenDelete(false);
            dispatch(GetAssignServicesToBranch(id || singleService?.id))
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                if (data?.data?.length > 0) {
                  setData(data?.data);
                } else {
                  setData([
                    ...data?.data,
                    {
                      business_unit_information: null,
                      price: singleService?.price,
                      discount: singleService?.discount,
                      discount_amount: singleService?.discount_amount,
                      net_amount: singleService?.net_amount,
                      tax_information: findTax,
                    },
                  ]);
                }
              }
            });
          }
        });
    } else {
      toast.warn('Please fill data first.');
    }
  };  

  return (
    <>
      <Box sx={boxWrapper}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <Box sx={inputStyle}>
              <StyledDataTable
                title=""
                columns={tableColums}
                data={data}
                direction="auto"
                responsive
                subHeaderAlign="right"
                subHeaderWrap
                fixedHeader
                highlightOnHover
                pointerOnHover
              />
            </Box>
          </Grid>
          <Grid item xs={12}>
            {data?.length < branchList?.length && (
              <MuiSubmitBtn
                variant="text"
                textSize="1rem"
                marginLeft="0px"
                width="8rem"
                type="button"
                startIcon={<AddIcon />}
                text={t('Add More')}
                onClick={() => handleAddMore()}
              />
            )}
          </Grid>
          <Grid item xs={12} textAlign="right">
            {/* <MuiSubmitBtn
              variant="contained"
              textSize="1rem"
              marginLeft="0px"
              width="8rem"
              type="button"
              startIcon={<AddIcon />}
              text={t('Refresh')}
              onClick={() => handleAddMore()}
            /> */}
            <MuiSubmitBtn
              variant="contained"
              textSize="1rem"
              marginLeft="0px"
              type="button"
              text={t('Save')}
              onClick={() => handleSave()}
            />
          </Grid>
        </Grid>
      </Box>
      {openDelete && (
        <MuiModal size="xs" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
          <Typography align="center">{t('delete_confirmation_msg')}</Typography>
        </MuiModal>
      )}
    </>
  );
};

export default AssignedBusinessUnits;

export const inputStyle = {
  width: '100%',
  '.MuiOutlinedInput-root': {
    paddingRight: '0px',
  },

  fieldset: {
    border: 'none',
  },
};

// {
//   name: 'Discount',
//   sortable: false,
//   cell: (row, index) => (
//     <MuiTextField
//       label=""
//       type="number"
//       inputValue={row?.discount}
//       changehandler={(newValue) => handledisc(row, index, newValue)}
//     />
//   ),
// },
// {
//   name: 'Disc. Amt.',
//   sortable: false,
//   cell: (row, index) => (
//     <MuiTextField
//       label=""
//       type="number"
//       inputValue={row?.discount_amount}
//       changehandler={(newValue) => handlediscAmt(row, index, newValue)}
//     />
//   ),
// },
