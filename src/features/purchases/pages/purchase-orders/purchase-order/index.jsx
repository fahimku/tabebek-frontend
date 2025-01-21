import React, { useCallback, useEffect, useState } from 'react';
import { Grid, MenuItem, Typography, Button, IconButton } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import MuiModal from 'src/components/ui/MuiModal';
import { HeadTitle, MoreIcon, TitleWrapper, Wrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import { DeleteCustomer } from 'src/features/sales/pages/customers/config/CustomerApi';
import DropDown from 'src/components/ui/DropDown';
import ImportModal from 'src/components/ui/ImportModal';
import AddIcon from '@mui/icons-material/Add';
import { Box } from '@mui/system';

import GoBack from 'src/components/ui/GoBack';
import MuiChip from 'src/components/form/MuiChip';
import FilterGroupIcons from 'src/components/ui/FilterGroupIcons';
import PurchaseOrderFilters from './components/PurchaseOrderFilters';
import { GetAllPurchaseOrder } from './config/PurchaseOrderApi';
import moment from 'moment';
import { clearItemsPurchaseOrder, handlePurchaseOrderFilters } from './config/PurchaseOrderSlice';
import PurchaseOrderListTable from './components/PurchaseOrderListTable';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';


export const handlePurchaseOrderStatus = (status) => {
  var color = '';
  var bgColor = '';
  if (status === 'Approved') {
    color = 'rgb(17, 141, 87)';
    bgColor = 'rgba(34, 197, 94, 0.16)';
  } else {
    color = 'rgb(99, 115, 129)';
    bgColor = 'rgba(145, 158, 171, 0.16)';
  }
  return (
      <>
        {status ? (
          <MuiChip color={color} bgColor={bgColor} label={status === 'Approved' ? t('Approved') : t(status)} />
        ) : (
          ''
        )}
      </>
    );
}


const PricingOrder = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { handleSubmit, control, reset, setValue, watch } = useForm({
    defaultValues: {
      business_unit_id: "",
      vendor_id: "",
      start_date: "",
      end_date: "",
      required_by: "",
      draft_number: "",
      status: ""
    }
  });
  const { filtersPurchaseOrder, getAllPurchaseOrderData } = useSelector((state) => state.PurchaseOrderSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  

  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);
  const [totalRows, setTotalRows] = useState(0)
  const [show1, setShow1] = useState(false);
  const [menu1, setMenu1] = useState(null);
  const [actionId, setActionId] = useState('');
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [isShowFilter, setIsShowFilter] = useState(true);
  const [loading, setLoading] = useState(true);

  const body = {
    start_point: page1,
    limit: rowsPerPage1,
    required_by: filtersPurchaseOrder?.required_by ? moment(filtersPurchaseOrder?.required_by).format("DD-MM-YYYY") : "",
    start_date: filtersPurchaseOrder?.start_date ? moment(filtersPurchaseOrder?.start_date).format("DD-MM-YYYY") : "",
    end_date: filtersPurchaseOrder?.end_date ? moment(filtersPurchaseOrder?.end_date).format("DD-MM-YYYY") : "",
    vendor_id: filtersPurchaseOrder?.vendor_id?.id || "",
    business_unit_id: filtersPurchaseOrder?.business_unit_id?.id || "",
    status: filtersPurchaseOrder?.status || "",
    code: "",
    draft_number: filtersPurchaseOrder?.draft_number || "",
    paid_status: filtersPurchaseOrder?.paid_status || ""
  };

  const fetchList = (body) => {
    dispatch(GetAllPurchaseOrder(body))
      .unwrap()
      .then(({ data }) => {
        if (data.success) {
          setLoading(false);
          setTotalRows(data?.total_rows);
        }
      });
  };

  useEffect(() => {
    dispatch(clearItemsPurchaseOrder())
    setValue("vendor_id",filtersPurchaseOrder?.vendor_id)
    setLoading(true);
    body.start_point = page1;
    body.limit = rowsPerPage1;
    body.start_date = filtersPurchaseOrder?.start_date ? moment(filtersPurchaseOrder?.start_date).format("DD-MM-YYYY") : "",
      body.end_date = filtersPurchaseOrder?.end_date ? moment(filtersPurchaseOrder?.end_date).format("DD-MM-YYYY") : "",
      body.business_unit_id = filtersPurchaseOrder?.business_unit_id?.id || "",
      body.status = filtersPurchaseOrder?.status || "",
      body.draft_number = filtersPurchaseOrder?.draft_number || "",
      body.required_by = filtersPurchaseOrder?.required_by ? moment(filtersPurchaseOrder?.required_by).format("DD-MM-YYYY") : "",
      body.vendor_id = filtersPurchaseOrder?.vendor_id?.id || ""
    body.paid_status = filtersPurchaseOrder?.paid_status || ""
    fetchList(body);
  }, [page1, rowsPerPage1]);

  useEffect(() => {
    if (isConfirm) {
      dispatch(DeleteCustomer(actionId)).then(() => {
        fetchList();
        setIsConfirm(false);
        setOpenDelete(false);
      });
    }
  }, [isConfirm]);

 

  
  const handlePageChange = useCallback((page) => {
    body.start_point = page - 1;
    fetchList(body);
  }, []);

  const handlePerRowsChange = useCallback((newPerPage, page) => {
    page = 0;
    body.start_point = 0;
    body.limit = newPerPage;
    setRowsPerPage1(newPerPage);
    fetchList(body);
  }, []);

  


  const handleFilters = () => {
    fetchList(body);
  }

   const handleRefresh = () => {
      setLoading(true);
      const body = {
        start_point: 0,
        limit: 10,
        start_date: "",
        end_date: "",
        required_by: "",
        business_unit_id: logedinBusinessunitList[0]?.id,
        status: '',
        draft_number: "",
        code: "",
        vendor_id: "",
        paid_status:""
      };
     dispatch(handlePurchaseOrderFilters({
        check: "REPLACE_OBJ",
        value: body
      }));
      reset(); 
      dispatch(GetAllPurchaseOrder(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setLoading(false);
            setTotalRows(data?.total_rows)
          }
        })
  }
  
  const handleExportExcel =  async () => {
          const body = {
            start_point: 0,
            limit: 10,
            start_date: "",
            end_date: "",
            required_by: "",
            business_unit_id: "",
            status: '',
            draft_number: "",
            code: "",
            vendor_id: "",
            paid_status:""
          };
          dispatch(GetAllPurchaseOrder(body))
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                const flattenedArray =
                  data?.data &&
                  data?.data?.length > 0 &&
                  data?.data?.reduce((result, row, index) => {
                    const currentPage = 1;
                    const rowNumber = (currentPage - 1) * rowsPerPage1 + index + 1;
                    result.push([
                      rowNumber,
                      row?.create_date || "",
                      row?.required_by || "",
                      row?.draft_number || "",
                      row?.status,
                    ]);
                    return result;
                  }, []);
      
                handleDownloadXLSX(
                  [
                    [
                      "CODE",
                      "CREATE DATE",
                      "REQUIRED BY",
                      "DRAFT NUMBER",
                      "STATUS"
                    ],
                    ...(flattenedArray || []),
                  ],
                  'Purchase Order'
                );
              }
            });
        };

  return (
    <>
      <TitleWrapper>
        <GoBack to={'/buying'} />
        <HeadTitle>{t('purchase_orders')}</HeadTitle>
        <Wrapper>

          <FilterGroupIcons isShow={isShowFilter} handleFilter={() => setIsShowFilter(!isShowFilter)} handleRefresh={handleRefresh} />
            <Button
              sx={{ textTransform: 'capitalize' }}
              variant="outlined"
              size="small"
              startIcon={<AddIcon />}
              onClick={() => navigate('add')}
            >
              {t('new')}
            </Button>
          
          <IconButton sx={{ ml: 0.5 }}>
            <MoreIcon onClick={(e) => setMenu1(e.currentTarget)} />
          </IconButton>
          {/* <MuiIcon color="primary" statusImage={} /> */}
          <DropDown ddlist={[]} control={menu1} setcontrol={setMenu1}>
            <MenuItem onClick={() => setShow1(true)}>{t('import')}</MenuItem>
            <MenuItem onClick={handleExportExcel}>{t('Export as excel')}</MenuItem>
          </DropDown>
        </Wrapper>
      </TitleWrapper>
      <Box sx={boxWrapper} >
        <Grid container component="form" marginTop noValidate spacing={2} onSubmit={handleSubmit(handleFilters)} >
          <PurchaseOrderFilters isShowFilters={isShowFilter} control={control} watch={watch} />
          <Grid item xs={12}>
            <PurchaseOrderListTable
              tableData={getAllPurchaseOrderData}
              totalRows={totalRows}
              loading={loading}
              handlePageChange={handlePageChange}
              handlePerRowsChange={handlePerRowsChange}
              fetchList={fetchList}
              body={body}
            />
          </Grid>
        </Grid>
      </Box>

      <MuiModal size="xs" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
        <Typography align="center">{t('delete_confirmation_msg')}</Typography>
      </MuiModal>
      <ImportModal open={show1} close={() => setShow1(false)} name="customers" type="customer" />

     
    </>
  );
};

export default PricingOrder;
