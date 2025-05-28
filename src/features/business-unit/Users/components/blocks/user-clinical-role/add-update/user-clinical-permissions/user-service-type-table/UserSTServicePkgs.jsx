import React, { useCallback, useEffect, useState } from 'react';
import { Box, IconButton, MenuItem } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { StyledDataTable, tableInputStyle, TableInputWrapper } from 'src/services/shared/sharedStyle';
import DeleteIcon from '@mui/icons-material/Delete';
import MuiTextField from 'src/components/form/MuiTextField';
import SettingsIcon from '@mui/icons-material/Settings';
import { fNumber } from 'src/utils/formatNumber';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { getDiscountAmount, getFixedAmount } from 'src/constants/helper';
import { toast } from 'react-toastify';
import { handleSTServicesTable } from '../../../../../../config/UsersSlice';
import MuiSelect from 'src/components/form/MuiSelect';
import { getItemCode } from 'src/utils/formateStrings';
import DataTable from 'react-data-table-component';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';

const InnerPackageServices = ({ selectedItem, mainIndex }) => {
  const dispatch = useDispatch();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { serviceTypeServicesList } = useSelector((state) => state.UsersSlice);
  const { userData } = useSelector((state) => state.AuthSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const buObj = logedinBusinessunitList?.length > 0 ? logedinBusinessunitList[0] : null;
  const durationList = buObj?.duration_slot?.duration?.split(',').map(Number);
  const userMaxDisc = parseFloat(userData?.user_settings?.max_discount) || 0;

  const calcInnerFunc = () => {
    dispatch(
      handleSTServicesTable({
        check: 'USER_CASH_CALC',
        type: '',
      })
    );
  };

  const handleInnerDiscount = (newValue, row, index) => {
    if (newValue < 0) return;
    var itemMaxDisc = parseFloat(row?.max_discount) || 0;
    var totalDisc = userMaxDisc;
    var msgStr = `Maximum discount limit allowed to you is ${totalDisc}%.`;
    if (itemMaxDisc < userMaxDisc) {
      totalDisc = itemMaxDisc;
      msgStr = `Maximum discount limit on this Item is ${totalDisc}%.`;
    }

    if (newValue > totalDisc) toast.warn(msgStr);
    else {
      var fIndex = serviceTypeServicesList?.[mainIndex]?.srAndPkgList.findIndex((i) => i?.id === selectedItem?.id);

      dispatch(
        handleSTServicesTable({
          check: 'INNER_DISC',
          value: newValue,
          index: mainIndex,
          pkgIndex: fIndex,
          itemIndex: index,
        })
      );
      calcInnerFunc();
    }
  };

  const handleInnerDiscountAmt = (newValue, row, index) => {
    if (newValue < 0) return;
    var itemMaxDiscAmt = getDiscountAmount(row?.max_discount, row?.quantity, row?.price);
    var totalDiscAmt = getDiscountAmount(userMaxDisc, row?.quantity, row?.price);
    var msgStr = `Maximum discount Amount limit allowed to you is ${totalDiscAmt}%.`;

    if (itemMaxDiscAmt < totalDiscAmt) {
      totalDiscAmt = itemMaxDiscAmt;
      msgStr = `Maximum discount Amount limit on this Item is ${totalDiscAmt}.`;
    }

    if (parseFloat(newValue) > totalDiscAmt) toast.warn(msgStr);
    else {
      var fIndex = serviceTypeServicesList?.[mainIndex]?.srAndPkgList.findIndex((i) => i?.id === selectedItem?.id);

      dispatch(
        handleSTServicesTable({
          check: 'INNER_DISC_AMOUNT',
          value: parseFloat(newValue),
          index: mainIndex,
          pkgIndex: fIndex,
          itemIndex: index,
        })
      );
      calcInnerFunc();
    }
  };

  const handleDiscountWithType = (newValue, row, index) => {
    if (row?.discount_type === '%') {
      console.log('%');
      handleInnerDiscount(newValue, row, index);
    } else if (row?.discount_type === 'AMT') {
      console.log('AMT');
      handleInnerDiscountAmt(newValue, row, index);
    } else {
      console.log('Something went wrong.');
    }
  };

  const handleInnerDiscType = (newValue, index) => {
    var fIndex = serviceTypeServicesList?.[mainIndex]?.srAndPkgList.findIndex((i) => i?.id === selectedItem?.id);

    dispatch(
      handleSTServicesTable({
        check: 'INNER_DISC_TYPE',
        value: newValue,
        index: mainIndex,
        pkgIndex: fIndex,
        itemIndex: index,
      })
    );
    calcInnerFunc();
  };

  const handleInnerPrice = (newValue, index) => {
    var fIndex = serviceTypeServicesList?.[mainIndex]?.srAndPkgList.findIndex((i) => i?.id === selectedItem?.id);

    dispatch(
      handleSTServicesTable({
        check: 'INNER_PRICE',
        value: newValue,
        index: mainIndex,
        pkgIndex: fIndex,
        itemIndex: index,
      })
    );
    calcInnerFunc();
  };

  const UserInnerServiceDuration = ({ row, index }) => {
    const [search, setSearch] = useState(row?.duration || '');

    useEffect(() => {
      setSearch(row?.duration || '');
    }, [row?.duration]);

    const handleDuration = (newValue, index) => {
      var fIndex = serviceTypeServicesList?.[mainIndex]?.srAndPkgList.findIndex((i) => i?.id === selectedItem?.id);

      dispatch(
        handleSTServicesTable({
          check: 'INNER_DURATION',
          value: newValue,
          index: mainIndex,
          pkgIndex: fIndex,
          itemIndex: index,
        })
      );
    };

    return (
      <TableInputWrapper isStyle={false}>
        <MuiAutoComplete
          name="duration"
          label=""
          list={durationList || []}
          isOptionEqualToValue={(option, value) => option === value}
          getOptionLabel={(option) => option || ''}
          inputValue={search}
          onInputChange={(newValue) => setSearch(newValue)}
          value={row?.duration || null}
          changehandler={(newValue) => handleDuration(newValue, index)}
        />
      </TableInputWrapper>
    );
  };

  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      selector: (row) => `SER - ${row?.code}` || '',
    },
    {
      name: 'Desc.',
      sortable: false,
      cell: (row) => <CustomTableCell value={row?.english_description || ''} />,
      selector: (row) => row?.english_description || '',
    },
    {
      name: 'Price',
      sortable: false,
      omit: false,
      minWidth: '12rem',
      selector: (row) => row?.price,
      cell: (row, index) => {
        var IsDisableUT = viewOnly;
        return (
          <TableInputWrapper isStyle={IsDisableUT}>
            <MuiTextField
              inputValue={Number(getFixedAmount(row?.price)).toString()}
              type="number"
              disabled={IsDisableUT}
              changehandler={(newValue) => handleInnerPrice(newValue, index)}
            />
          </TableInputWrapper>
        );
      },
    },
    {
      name: 'Qty',
      sortable: false,
      selector: (row) => row?.quantity || 0,
    },
    {
      name: 'Gross',
      sortable: false,
      selector: (row) => fNumber(row?.gross_amount) || 0,
    },
    {
      name: 'Discount',
      sortable: false,
      omit: false,
      minWidth: '12rem',
      selector: (row) => (row?.discount_type === '%' ? row?.discount : row?.discount_amount || 0),
      cell: (row, index) => {
        var IsDisableDisc = viewOnly;
        return (
          <TableInputWrapper isStyle={IsDisableDisc}>
            <MuiTextField
              inputValue={Number(
                getFixedAmount(row?.discount_type === '%' ? row?.discount : row?.discount_amount)
              ).toString()}
              type="number"
              disabled={IsDisableDisc}
              changehandler={(newValue) => handleDiscountWithType(newValue, row, index)}
            />
            <Box className="discDropDown">
              <MuiSelect
                label=""
                name="discountType"
                disabled={IsDisableDisc}
                value={row?.discount_type || '%'}
                changeHandler={(newValue) => handleInnerDiscType(newValue, index)}
              >
                {['%', 'AMT'].map((option) => (
                  <MenuItem key={option} value={option}>
                    {option}
                  </MenuItem>
                ))}
              </MuiSelect>
            </Box>
          </TableInputWrapper>
        );
      },
    },
    {
      name: 'Duration',
      sortable: false,
      omit: false,
      minWidth: '200px',
      cell: (row, index) => <UserInnerServiceDuration row={row} index={index} />,
    },
    {
      name: 'VAT(%)',
      sortable: false,
      selector: (row) => fNumber(row?.tax) || 0,
    },
    {
      name: 'VAT Amt.',
      sortable: false,
      selector: (row) => fNumber(row?.vat) || 0,
    },
    {
      name: 'Net Amt.',
      sortable: false,
      selector: (row) => fNumber(row?.net_amount) || 0,
    },
  ];
  return (
    <>
      <Box
        sx={{
          margin: '1rem',
          border: (t) => `1px solid ${t.palette.grey[300]}`,
          borderRadius: '10px',
        }}
      >
        <DataTable
          title=""
          columns={tableColums}
          data={selectedItem?.services || []}
          direction="auto"
          responsive
          subHeaderAlign="right"
          fixedHeader
          highlightOnHover
          pointerOnHover
          dense
        />
      </Box>
    </>
  );
};

const UserSTServicePkgs = ({ tableData, mainIndex }) => {
  const dispatch = useDispatch();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { userData } = useSelector((state) => state.AuthSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const buObj = logedinBusinessunitList?.length > 0 ? logedinBusinessunitList[0] : null;
  const durationList = buObj?.duration_slot?.duration?.split(',').map(Number);
  const userMaxDisc = parseFloat(userData?.user_settings?.max_discount) || 0;

  const [open, setOpen] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([]);

  const calcFunc = () => {
    dispatch(
      handleSTServicesTable({
        check: 'USER_CASH_CALC',
        type: '',
      })
    );
  };

  const handlePrice = (newValue, index) => {
    if (newValue < 1) return;

    dispatch(
      handleSTServicesTable({
        check: 'MAIN_PRICE',
        value: newValue,
        index: mainIndex,
        itemIndex: index,
      })
    );
    calcFunc();
  };

  const handleQty = (newValue, index) => {
    dispatch(
      handleSTServicesTable({
        check: 'MAIN_QTY',
        value: newValue,
        index: mainIndex,

        itemIndex: index,
      })
    );
    calcFunc();
  };

  const handleDiscount = (newValue, row, index) => {
    if (newValue < 0) return;
    var itemMaxDisc = parseFloat(row?.max_discount) || 0;
    var totalDisc = userMaxDisc;
    var msgStr = `Maximum discount limit allowed to you is ${totalDisc}%.`;
    if (itemMaxDisc < userMaxDisc) {
      totalDisc = itemMaxDisc;
      msgStr = `Maximum discount limit on this Item is ${totalDisc}%.`;
    }

    if (newValue > totalDisc) toast.warn(msgStr);
    else {
      dispatch(
        handleSTServicesTable({
          check: 'MAIN_DISC',
          value: newValue,
          index: mainIndex,
          itemIndex: index,
        })
      );
      calcFunc();
    }
  };

  const handleDiscAmount = (newValue, row, index) => {
    if (newValue < 0) return;
    var itemMaxDisc = parseFloat(row?.max_discount) || 0;
    var itemMaxDiscAmt = getDiscountAmount(itemMaxDisc, row?.quantity, row?.price);
    // parseFloat(row?.max_discount_amount) || 0;
    var totalDiscAmt = getDiscountAmount(userMaxDisc, row?.quantity, row?.price);
    var msgStr = `Maximum discount Amount limit allowed to you is ${totalDiscAmt}%.`;
    if (itemMaxDiscAmt < totalDiscAmt) {
      totalDiscAmt = itemMaxDiscAmt;
      msgStr = `Maximum discount Amount limit on this Item is ${totalDiscAmt}.`;
    }

    if (newValue > totalDiscAmt) toast.warn(msgStr);
    else {
      dispatch(
        handleSTServicesTable({
          check: 'MAIN_DISC_AMOUNT',
          value: newValue,
          index: mainIndex,

          itemIndex: index,
        })
      );
      calcFunc();
    }
  };

  const handleDiscountWithType = (newValue, row, index) => {
    if (row?.discount_type === '%') {
      console.log('%');
      handleDiscount(newValue, row, index);
    } else if (row?.discount_type === 'AMT') {
      console.log('AMT');
      handleDiscAmount(newValue, row, index);
    } else {
      console.log('Something went wrong.');
    }
  };

  const handleDiscType = (newValue, index) => {
    dispatch(
      handleSTServicesTable({
        check: 'MAIN_DISC_TYPE',
        value: newValue,
        index: mainIndex,
        itemIndex: index,
      })
    );
    calcFunc();
  };

  const handleDeleteRow = (row, index) => {
    dispatch(
      handleSTServicesTable({
        check: 'DELETE',
        index: mainIndex,
        itemIndex: index,
      })
    );
    calcFunc();
  };

  const UserServiceDuration = ({ row, index }) => {
    var IsDisableDuration = viewOnly || row?.type === 'Package';
    const [search, setSearch] = useState(row?.duration || '');

    useEffect(() => {
      setSearch(row?.duration || '');
    }, [row?.duration]);

    const handleDuration = (newValue, index) => {
      dispatch(
        handleSTServicesTable({
          check: 'MAIN_DURATION',
          value: newValue,
          index: mainIndex,
          itemIndex: index,
        })
      );
    };

    return (
      <TableInputWrapper isStyle={false}>
        <MuiAutoComplete
          name="duration"
          label=""
          disabled={IsDisableDuration}
          disableClearable={true}
          list={durationList || []}
          isOptionEqualToValue={(option, value) => option === value}
          getOptionLabel={(option) => option || ''}
          inputValue={search}
          onInputChange={(newValue) => setSearch(newValue)}
          value={row?.duration || null}
          changehandler={(newValue) => handleDuration(newValue, index)}
        />
      </TableInputWrapper>
    );
  };

  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      omit: false,
      cell: (row) => {
        return <CustomTableCell value={getItemCode(row?.type || '', row?.code)} />;
      },
      selector: (row) => getItemCode(row?.type || '', row?.code),
    },
    {
      name: 'Desc.',
      sortable: false,
      omit: false,
      wrap: true,
      selector: (row) => row?.english_description || '',
    },
    {
      name: 'Price',
      sortable: false,
      omit: false,
      minWidth: '12rem',
      selector: (row) => (row?.type === 'Package' ? fNumber(row?.gross_amount) : fNumber(row?.price) || 0),
      cell: (row, index) => {
        var IsDisableUT = viewOnly;
        return (
          <TableInputWrapper isStyle={IsDisableUT}>
            <MuiTextField
              inputValue={Number(getFixedAmount(row?.price)).toString()}
              type="number"
              disabled={row?.type === 'Package'}
              changehandler={(newValue) => handlePrice(newValue, index)}
            />
          </TableInputWrapper>
        );
      },
    },
    {
      name: 'Qty',
      sortable: false,
      omit: false,
      minWidth: '12rem',
      selector: (row) => row?.quantity || 0,
      cell: (row, index) => {
        return viewOnly ? (
          row?.quantity
        ) : (
          <TableInputWrapper isStyle={false}>
            <MuiTextField
              inputValue={parseInt(Math.floor(row?.quantity))}
              type="number"
              disabled={true}
              changehandler={(newValue) => handleQty(parseInt(Math.floor(newValue)), index)}
            />
          </TableInputWrapper>
        );
      },
    },
    {
      name: 'Gross',
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.gross_amount) || 0,
    },
    {
      name: 'Discount',
      sortable: false,
      omit: false,
      minWidth: '12rem',
      selector: (row) => (row?.discount_type === '%' ? row?.discount : row?.discount_amount || 0),
      cell: (row, index) => {
        var IsDisableDisc = viewOnly || row?.type === 'Package';
        return (
          <TableInputWrapper isStyle={IsDisableDisc}>
            <MuiTextField
              inputValue={Number(
                getFixedAmount(row?.discount_type === '%' ? row?.discount : row?.discount_amount)
              ).toString()}
              type="number"
              disabled={IsDisableDisc}
              changehandler={(newValue) => handleDiscountWithType(newValue, row, index)}
            />
            {row?.type !== 'Package' && (
              <Box className="discDropDown">
                <MuiSelect
                  label=""
                  name="discountType"
                  disabled={IsDisableDisc}
                  value={row?.discount_type || '%'}
                  changeHandler={(newValue) => handleDiscType(newValue, index)}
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
        );
      },
    },
    {
      name: 'Duration',
      sortable: false,
      omit: false,
      minWidth: '200px',
      cell: (row, index) => <UserServiceDuration row={row} index={index} />,
    },
    {
      name: 'VAT(%)',
      sortable: false,
      omit: false,
      selector: (row) => {
        var tax = row?.tax ? row?.tax : row?.tax_information?.precentage || 0;
        return row?.type !== 'Package' ? tax : 0;
      },
    },
    {
      name: 'VAT Amt.',
      sortable: false,
      omit: false,
      selector: (row) => {
        return fNumber(row?.vat) || 0;
      },
    },
    {
      name: 'Net Amt.',
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.net_amount) || 0,
    },
    {
      name: (
        <>
          <IconButton
            onClick={() => {
              setOpen(!open);
            }}
          >
            <SettingsIcon />
          </IconButton>
        </>
      ),
      omit: viewOnly,
      cell: (row, index) => (
        <IconButton disabled={viewOnly} onClick={() => handleDeleteRow(row, index)}>
          <DeleteIcon />
        </IconButton>
      ),
      allowOverflow: true,
      button: true,
    },
  ];

  const handleCheckboxChange = (columnName) => {
    // Toggle the visibility of the column
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };
  const ExpandedComponent = useCallback(
    ({ data }) => <InnerPackageServices selectedItem={data} mainIndex={mainIndex} />,
    [mainIndex]
  );

  const visibleColumns = tableColums.filter((column) => !omittedColumns?.includes(column?.name));

  return (
    <>
      <Box sx={tableInputStyle}>
        <StyledDataTable
          title=" "
          columns={visibleColumns}
          data={tableData || []}
          direction="auto"
          responsive
          subHeaderAlign="right"
          fixedHeader
          expandableRows
          expandableRowDisabled={(row) => (row?.services?.length > 0 ? false : true)}
          expandableRowsComponent={ExpandedComponent}
        />
      </Box>
      <DataTableSettingModal
        open={open}
        close={() => setOpen(false)}
        tableColums={tableColums}
        omittedColumns={omittedColumns}
        preDisabled={['Code', 'Desc.', 'Qty', 'Price', 'Disc.(%)']}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default UserSTServicePkgs;
