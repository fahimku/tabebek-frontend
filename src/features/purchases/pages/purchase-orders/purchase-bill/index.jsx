import { t } from 'i18next';
import GoBack from 'src/components/ui/GoBack';
import { boxWrapper, HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import { useNavigate } from 'react-router-dom';
import FilterGroupIcons from 'src/components/ui/FilterGroupIcons';
import { useCallback, useEffect, useState } from 'react';
import { Box, Grid, IconButton, MenuItem, Button } from '@mui/material';
import PurchaseBillFilters from './components/PurchaseBillFilters';
import { useDispatch } from 'react-redux';
import { useForm } from 'react-hook-form';
import { useSelector } from 'react-redux';
import moment from 'moment';
import { GetAllPurchaseBill } from './config/PurchaseBillApi';
import { handlePurchaseBillFilters } from './config/PurchaseBillSlice';
import PurchaseBillDataTable from './components/PurchaseBillDataTable';
import { MoreVert } from '@mui/icons-material';
import DropDown from 'src/components/ui/DropDown';
import ImportModal from 'src/components/ui/ImportModal';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';
import AddIcon from '@mui/icons-material/Add';

const PurchaseBill = () => {
    const dispatch = useDispatch();
    const { filtersPurchaseBill, allPurchaseBill } = useSelector((state) => state.PurchaseBillSlice);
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
        start_date: filtersPurchaseBill?.start_date ? moment(filtersPurchaseBill?.start_date).format("DD-MM-YYYY") : "",
        end_date: filtersPurchaseBill?.end_date ? moment(filtersPurchaseBill?.end_date).format("DD-MM-YYYY") : "",
        vendor_id: filtersPurchaseBill?.vendor_id?.id || "",
        business_unit_id: filtersPurchaseBill?.business_unit_id?.id || "",
        start_point: page1,
        limit: rowsPerPage1,
        status: filtersPurchaseBill?.status || "",
        code: "",
        draft_number: filtersPurchaseBill?.draft_number || ""
    };

    const fetchList = (body) => {
        setLoading(true);
        dispatch(GetAllPurchaseBill(body)).unwrap().then(({ data }) => {
            if (data?.success) {
                setLoading(false);
                setTotalRows(data?.total_rows)
            }
        })
    }

    useEffect(() => {
        setValue("vendor_id", filtersPurchaseBill?.vendor_id);
        setLoading(true);
        body.start_point = page1;
        body.limit = rowsPerPage1;
        body.start_date = filtersPurchaseBill?.start_date ? moment(filtersPurchaseBill?.start_date).format("DD-MM-YYYY") : "",
            body.end_date = filtersPurchaseBill?.end_date ? moment(filtersPurchaseBill?.end_date).format("DD-MM-YYYY") : "",
            body.business_unit_id = filtersPurchaseBill?.business_unit_id?.id || "",
            body.status = filtersPurchaseBill?.status || "",
            body.draft_number = filtersPurchaseBill?.draft_number || "",
            body.vendor_id = filtersPurchaseBill?.vendor_id?.id || ""
        body.paid_status = filtersPurchaseBill?.paid_status || ""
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
       dispatch(handlePurchaseBillFilters({
          check: "REPLACE_OBJ",
          value: body
        }));
        reset(); 
        dispatch(GetAllPurchaseBill(body))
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

    dispatch(GetAllPurchaseBill(body))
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
        <HeadTitle>{t('Purchase bill')}</HeadTitle>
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
          <PurchaseBillFilters
            isShowFilters={isShowFilter}
            watch={watch}
            control={control}
            handleSubmit={handleSubmit}
            handleFilters={handleFilters}
          />
          <Grid item xs={12}>
            <PurchaseBillDataTable 
                tableData={allPurchaseBill?.data}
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

export default PurchaseBill;
