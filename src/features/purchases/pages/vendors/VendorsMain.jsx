import React, { useEffect, useRef, useState } from 'react';
import { Grid, IconButton, MenuItem, TableCell, TableRow } from '@mui/material';
import MuiSubmitBtn from '../../../../components/form/MuiSubmitBtn';
import DropDown from '../../../../components/ui/DropDown';
import { HeadTitle, MoreIcon, TitleWrapper, Wrapper } from '../../../../services/shared/sharedStyle';
import { t } from 'i18next';
import MuiTextField from '../../../../components/form/MuiTextField';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import NoData from '../../../../components/ui/NoData';
import MuiTable from '../../../../components/ui/MuiTable';
import { DeleteSingleVendor, GetVendors } from './config/VendorApi';
import MuiPagination from 'src/components/form/MuiPagination';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import { handleVendorList } from './config/VendorSlice';

const Menu1 = () => {
  const [menu1, setMenu1] = useState(null);
  return (
    <>
      <IconButton onClick={(e) => setMenu1(e.currentTarget)}>
        <MoreIcon />
      </IconButton>
      {menu1 && (
        <DropDown ddlist={[]} control={menu1} setcontrol={setMenu1}>
          <MenuItem
          // onClick={() => setShow1(true)}
          >
            import
          </MenuItem>
          <MenuItem
          // onClick={() => dispatch(ExportFile("customer"))}
          >
            export
          </MenuItem>
        </DropDown>
      )}
    </>
  );
};

const Menu2 = ({ navigate, id }) => {
  const dispatch = useDispatch();
  const [menu, setMenu] = useState(null);

  const handleDelete = () => {
    dispatch(DeleteSingleVendor(id))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          dispatch(handleVendorList({ id }));
        }
      });
  };
  
  return (
    <>
      <IconButton onClick={(event) => setMenu(event.currentTarget)}>
        <MoreHorizIcon />
      </IconButton>
      {menu && (
        <DropDown ddlist={[]} ddWidth="5rem" control={menu} setcontrol={setMenu}>
          <MenuItem onClick={() => navigate(`update-vendor/${id}`)}>Edit</MenuItem>
          <MenuItem onClick={() => handleDelete()}>Delete</MenuItem>
        </DropDown>
      )}
    </>
  );
};

const VendorsMain = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cleanUp = useRef(true);
  const { vendorsList } = useSelector((state) => state.VendorSlice);

  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const body = {
    start_point: page,
    limit: rowsPerPage,
    search: search,
  };

  useEffect(() => {
    if (cleanUp.current) {
      cleanUp.current = false;
      dispatch(GetVendors(body));
    }
  }, []);

  const handleNewVendor = () => {
    navigate('/vendors/add-vendor');
  };

  const handleSearch = (newValue) => {
    setSearch(newValue);
    body.search = newValue;
    if (newValue?.length > 2) {
      dispatch(GetVendors(body));
    }
  };
  return (
    <>
      <Grid container spacing={2} marginBottom>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('vendors')}</HeadTitle>
            <Wrapper>
              <MuiSubmitBtn text={t('new vendor')} onClick={() => handleNewVendor()} />
              <Menu1 />
            </Wrapper>
          </TitleWrapper>
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField
            name="search"
            label={t('search')}
            placeholder="search here"
            inputValue={search}
            changehandler={(newValue) => handleSearch(newValue)}
          />
        </Grid>
      </Grid>
      {vendorsList?.length !== 0 ? (
        <>
          <MuiTable headlist={serviceTitles}>
            {vendorsList?.map((item) => (
              <TableRow key={item?.id}>
                <TableCell>{item?.vendor_name}</TableCell>
                <TableCell>{item?.organization_name}</TableCell>
                <TableCell>{item?.vendor_code}</TableCell>
                <TableCell>{item?.primary_email_id}</TableCell>
                <TableCell>{item?.balance}</TableCell>
                <TableCell>{item?.status}</TableCell>
                <TableCell>{item?.overdue}</TableCell>
                <TableCell align="center">
                  <Menu2 navigate={navigate} id={item?.id} />
                </TableCell>
              </TableRow>
            ))}
          </MuiTable>
          <MuiPagination
            page={page}
            rowsPerPage={rowsPerPage}
            setPage={setPage}
            setRowsPerPage={setRowsPerPage}
            label={t('vendors per page')}
            count={vendorsList?.length}
          />
        </>
      ) : (
        <NoData value={t('vendors')} />
      )}
    </>
  );
};

export default VendorsMain;
const serviceTitles = ['name', 'organization_name', 'vendor code', 'email', 'balance', 'overdue', 'status', 'action'];
