import { t } from 'i18next';
import GoBack from 'src/components/ui/GoBack';
import { boxWrapper, HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import { useNavigate } from 'react-router-dom';
import FilterGroupIcons from 'src/components/ui/FilterGroupIcons';
import { useCallback, useEffect, useState } from 'react';
import { Box, Grid, IconButton, MenuItem, Button } from '@mui/material';
import { useDispatch } from 'react-redux';
import { useForm } from 'react-hook-form';
import { useSelector } from 'react-redux';
import moment from 'moment';
import { GetAllPurchaseReceipt } from './config/PurchaseReceiptApi';
import { handlePurchaseReceiptFilters } from './config/PurchaseReceiptSlice';
import PurchaseReceiptDataTable from './components/PurchaseReceiptDataTable';
import { MoreVert } from '@mui/icons-material';
import DropDown from 'src/components/ui/DropDown';
import ImportModal from 'src/components/ui/ImportModal';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';
import AddIcon from '@mui/icons-material/Add';
import PurchaseReceiptFilters from './components/PurchaseReceiptFilters';

const PurchaseReceipt = () => {
    const dispatch = useDispatch();
    const { filtersPurchaseReceipt, allPurchaseReceipt } = useSelector((state) => state.PurchaseReceiptSlice);
      const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
    
  const navigate = useNavigate();

    const { setValue, control, handleSubmit, watch, reset } = useForm({
        defaultValues: {
            business_unit_id: "",
            vendor_id: "",
            start_date: "",
            end_date: "",
            paid_status: "",
            draft_number: "",
            status: ""
        }
    })

    const [isShowFilter, setIsShowFilter] = useState(true);
    const [page1, setPage1] = useState(0);
    const [rowsPerPage1, setRowsPerPage1] = useState(10);
    const [totalRows, setTotalRows] = useState(0);
    const [loading, setLoading] = useState(false);
    const [menu1, setMenu1] = useState(null);
    const [show1, setShow1] = useState(false);

    const body = {
        paid_status: "",
        start_date: filtersPurchaseReceipt?.start_date ? moment(filtersPurchaseReceipt?.start_date).format("DD-MM-YYYY") : "",
        end_date: filtersPurchaseReceipt?.end_date ? moment(filtersPurchaseReceipt?.end_date).format("DD-MM-YYYY") : "",
        vendor_id: filtersPurchaseReceipt?.vendor_id?.id || "",
        business_unit_id: filtersPurchaseReceipt?.business_unit_id?.id || "",
        start_point: page1,
        limit: rowsPerPage1,
        status: filtersPurchaseReceipt?.status || "",
        code: "",
        draft_number: filtersPurchaseReceipt?.draft_number || ""
    };

    const fetchList = (body) => {
        setLoading(true);
        dispatch(GetAllPurchaseReceipt(body)).unwrap().then(({ data }) => {
            if (data?.success) {
                setLoading(false);
                setTotalRows(data?.total_rows)
            }
        })
    }

    useEffect(() => {
        setValue("vendor_id", filtersPurchaseReceipt?.vendor_id);
        setLoading(true);
        body.start_point = page1;
        body.limit = rowsPerPage1;
        body.start_date = filtersPurchaseReceipt?.start_date ? moment(filtersPurchaseReceipt?.start_date).format("DD-MM-YYYY") : "",
            body.end_date = filtersPurchaseReceipt?.end_date ? moment(filtersPurchaseReceipt?.end_date).format("DD-MM-YYYY") : "",
            body.business_unit_id = filtersPurchaseReceipt?.business_unit_id?.id || "",
            body.status = filtersPurchaseReceipt?.status || "",
            body.draft_number = filtersPurchaseReceipt?.draft_number || "",
            body.vendor_id = filtersPurchaseReceipt?.vendor_id?.id || ""
        body.paid_status = filtersPurchaseReceipt?.paid_status || ""
        fetchList(body);
    }, [page1, rowsPerPage1]);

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

  const handleRefresh = () => {
        setLoading(true);
        const body = {
          start_point: 0,
          limit: 10,
          start_date: "",
          end_date: "",
          business_unit_id: logedinBusinessunitList[0]?.id,
          status: '',
          draft_number: "",
          code: "",
          vendor_id: "",
          paid_status:""
        };
       dispatch(handlePurchaseReceiptFilters({
          check: "REPLACE_OBJ",
          value: body
        }));
        reset(); 
        dispatch(GetAllPurchaseReceipt(body))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              setLoading(false);
              setTotalRows(data?.total_rows)
            }
          })
    }

    const handleFilters = () => {
        fetchList(body);
  }
  
  const handleExportExcel = async () => {
    const body = {
      start_point: 0,
      limit: totalRows,
      start_date: "",
      end_date: "",
      business_unit_id: logedinBusinessunitList[0]?.id,
      status: "",
      draft_number: "",
      code: "",
      vendor_id: "",
      paid_status: ""
    };

    dispatch(GetAllPurchaseReceipt(body))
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
                moment(row?.create_date).format("DD-MM_YYYY") || "",
                row?.draft_number || "",
                row?.status,
                row?.paid_status,
              ]);
              return result;
            }, []);

          handleDownloadXLSX(
            [
              [
                "CODE",
                "CREATE DATE",
                "DRAFT NUMBER",
                "STATUS",
                "PAID_STATUS"
              ],
              ...(flattenedArray || []),
            ],
            'Purchase Bill'
          );
        }
    })
  }

  return (
    <>
      <TitleWrapper>
        <GoBack to="/buying" />
        <HeadTitle>{t('Purchase Receipt')}</HeadTitle>
        <Wrapper>
          <FilterGroupIcons
            isShow={isShowFilter}
            handleFilter={() => setIsShowFilter(!isShowFilter)}
            handleRefresh={handleRefresh}
          /> 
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
            <MoreVert onClick={(e) => setMenu1(e.currentTarget)} />
          </IconButton>
          {/* <MuiIcon color="primary" statusImage={} /> */}
          <DropDown ddlist={[]} control={menu1} setcontrol={setMenu1}>
            <MenuItem onClick={() => setShow1(true)}>{t('import')}</MenuItem>
            <MenuItem onClick={handleExportExcel}>{t('Export as excel')}</MenuItem>
          </DropDown>
        </Wrapper>
      </TitleWrapper>
      <Box sx={boxWrapper}>
        <Grid container marginTop spacing={2}>
          <PurchaseReceiptFilters
            isShowFilters={isShowFilter}
            watch={watch}
            control={control}
            handleSubmit={handleSubmit}
            handleFilters={handleFilters}
          />
          <Grid item xs={12}>
            <PurchaseReceiptDataTable 
                tableData={allPurchaseReceipt?.data}
                body={body}
                fetchList={fetchList}
                handlePageChange={handlePageChange}
                handlePerRowsChange={handlePerRowsChange}
                loading={loading} 
                totalRows={totalRows}
            />  
          </Grid>        
        </Grid>
      </Box>
      <ImportModal open={show1} close={() => setShow1(false)} name="customers" type="customer" />

    </>
  );
};

export default PurchaseReceipt;
