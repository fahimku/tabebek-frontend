import React, { useCallback, useEffect, useState } from 'react';
import { Grid, MenuItem, Typography, Button, IconButton, Box } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiTextField from 'src/components/form/MuiTextField';
import { useForm } from 'react-hook-form';
import MuiModal from 'src/components/ui/MuiModal';
import { boxWrapper, HeadTitle, MoreIcon, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import { DeleteCustomer } from 'src/features/sales/pages/customers/config/CustomerApi';
import { ExportFile } from 'src/services/shared/SharedApi';
import DropDown from 'src/components/ui/DropDown';
import ImportModal from 'src/components/ui/ImportModal';
import AddIcon from '@mui/icons-material/Add';
import GoBack from 'src/components/ui/GoBack';
import { GetRequsetQuotation } from './config/RequestQuotationApi';
import FilterGroupIcons from 'src/components/ui/FilterGroupIcons';
import RequestQuotationTable from './components/RequestQuotationTable';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { clearRequestQuotationFilters, handleRequestQuotationFilters } from './config/RequestQuotationSlice';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import { getDateFormate } from 'src/constants/helper';
import RequestQuotationFilters from './components/RequestQuotationFilters';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';
// import QuickAddCustomerModel from './components/QuickAddCustomerModel';

const RequestQuotation = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { requestQuotationList, filtersRequestQuotation } = useSelector((state) => state.RequestQuotationSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { customers } = roleHasPermissionList;
  console.log(requestQuotationList);
  
  const { handleSubmit, control, reset, setValue, watch } = useForm({
          defaultValues: {
            business_unit_id: "",
            create_date: "",
            required_by: "",
            status: "",
            draft_number:""
          }
        });

 
  const [page1, setPage1] = useState(0);
  const [openDlg, setOpenDlg] = useState(false);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);
  const [show1, setShow1] = useState(false);
  const [menu1, setMenu1] = useState(null);
  const [actionId, setActionId] = useState('');
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [isShowFilter, setIsShowFilter] = useState(true);
  const [loading, setLoading] = useState(true);
  const [totalRows, setTotalRows] = useState(10);


  const body = {
    start_point: page1,
    limit: rowsPerPage1,
    create_date: getDateFormate(filtersRequestQuotation?.create_date) ||"",
    required_by: getDateFormate(filtersRequestQuotation?.required_by) || "",
    business_unit_id: filtersRequestQuotation?.business_unit_id || null,
    status: filtersRequestQuotation?.status,
    code: "",
    draft_number:filtersRequestQuotation?.draft_number
  };

  const fetchList = () => {
    dispatch(GetRequsetQuotation(body))
      .unwrap()
      .then(({ data }) => {
        if (data.success) {
          setLoading(false);
          setTotalRows(data?.total_rows)
        } 
      });
  };

  useEffect(() => {
    setLoading(true);
    fetchList();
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
    fetchList();
  }, []);

  const handlePerRowsChange = useCallback((newPerPage, page) => {
    page = 0;
    body.start_point = 0;
    body.limit = newPerPage;
    setRowsPerPage1(newPerPage);
    fetchList();
  }, []);


  const handleRefresh = () => {
    const body = {
      start_point: 0,
      limit: 10,
      create_date:  "",
      required_by: "",
      business_unit_id: "",
      status: "",
      code: "",
      draft_number: ""
    }
    dispatch(handleRequestQuotationFilters({ check:"REPLACE_OBJ", value:body}))
    dispatch(GetRequsetQuotation(body))
      .unwrap()
      .then(({ data }) => {
        if (data.succes) {
          setLoading(false);
          setTotalRows(data?.total_rows)
        }
      });
  }


  const downloadExcel = async () => {
    const body = {
      start_point: 0,
      limit: totalRows,
      create_date: "",
      required_by: "",
      business_unit_id: "",
      status: "",
      code: "",
      draft_number: ""
    }
    dispatch(GetRequsetQuotation(body))
        .unwrap()
        .then(({ data }) => {
          const flattenedArray =
            data?.data &&
            data?.data?.length > 0 &&
            data?.data?.reduce((result, row, index) => {
  
              const currentPage = 1;
              const rowNumber = (currentPage - 1) * rowsPerPage1 + index + 1;
              result.push([
                rowNumber,
                row?.create_date,
                row?.request_date,
                row?.required_by,
                row?.status,
                row?.draft_number,
              ])
              return result;
            }, [])
  
          handleDownloadXLSX(
            [
              [
                "Request Quotation No.",
                "Create Date",
                "Request Date",
                "Required By",
                "Status",
                "Draft Number",
              ],
              ...(flattenedArray || []),
            ],
            'Request Qoutation'
          );
        });
    };

  const handleFilters = () => {
    fetchList();
  };

  

  return (
    <>
      <TitleWrapper>
        <GoBack to={'/buying'}/>
         <HeadTitle>{t('Request For Quotation')}</HeadTitle>
        <Wrapper>
          <FilterGroupIcons isShow={isShowFilter} handleFilter={() => setIsShowFilter(!isShowFilter)} handleRefresh={handleRefresh} />
          {customers?.add && (
            <Button
              sx={{ textTransform: 'capitalize' }}
              variant="outlined"
              size="small"
              startIcon={<AddIcon />}
              onClick={() => navigate('add')}
            >
              {t('New')}
            </Button>
          )}
          <IconButton sx={{ ml: 0.5 }}>
            <MoreIcon onClick={(e) => setMenu1(e.currentTarget)} />
          </IconButton>
          {/* <MuiIcon color="primary" statusImage={} /> */}
          <DropDown ddlist={[]} control={menu1} setcontrol={setMenu1}>
            <MenuItem onClick={() => setShow1(true)}>Import</MenuItem>
            <MenuItem onClick={downloadExcel}>Export as excel</MenuItem>
            {/* <MenuItem onClick={() => dispatch(ExportFile('customer'))}>export</MenuItem> */}
          </DropDown>
        </Wrapper>
      </TitleWrapper>

      <Box sx={boxWrapper}>

        <Grid container marginTop component="form" spacing={2} novalidate onSubmit={handleSubmit(handleFilters)} >
          {isShowFilter && <RequestQuotationFilters control={control} />}

          <Grid item xs={12}>
            <RequestQuotationTable
              tableData={requestQuotationList?.data}
              fetchList={fetchList}
              totalRows={requestQuotationList?.total_rows}
              handlePageChange={handlePageChange}
              handlePerRowsChange={handlePerRowsChange}
              loading={loading}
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

export default RequestQuotation;
