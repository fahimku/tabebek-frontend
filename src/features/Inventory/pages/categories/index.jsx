import { Grid, IconButton, MenuItem, TableCell, TableRow, Typography } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import MuiPagination from 'src/components/form/MuiPagination';
import MuiTable from 'src/components/ui/MuiTable';
import NoData from 'src/components/ui/NoData';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import { DeleteCategory, GetCategories, GetParientCategories } from './configs/ProductCategoryApi';
// import AddUpdateProductCategory from './components/AddUpdateProductCategory';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
// import DropDown from 'src/components/ui/DropDown';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
// import MuiModal from 'src/components/ui/MuiModal';
import { handleCategoryList } from './configs/ProductCategorySlice';
import GoBack from 'src/components/ui/GoBack';
import AddEditCategory from './AddEditCategory';

const ProductCategoryMain = () => {
  const dispatch = useDispatch();
  const { categoriesList } = useSelector((state) => state.ProductCategorySlice);
  //   console.log(categoriesList);

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [show, setShow] = useState(false);
  const [menu, setMenu] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);
  const [actionId, setActionId] = useState('');
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [mode, setMode] = useState('');

  const body = {
    start_point: page,
    limit: rowsPerPage,
  };

  useEffect(() => {
    dispatch(GetCategories(body));
  }, [page, rowsPerPage]);

  useEffect(() => {
    if (isConfirm) {
      dispatch(DeleteCategory(actionId)).then(() => {
        dispatch(
          handleCategoryList({
            id: actionId,
          })
        );
        setIsConfirm(false);
        setOpenDelete(false);
      });
    }
  }, [isConfirm]);

  return (
    <>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>
              <GoBack to="/products" />
              {t('product Categories')}
            </HeadTitle>
            <Wrapper>
              <MuiSubmitBtn text={t(`new category`)} width="7rem" height="2rem" onClick={() => setShow(true)} />
            </Wrapper>
          </TitleWrapper>
        </Grid>
        <Grid item xs={12}>
          {categoriesList?.length !== 0 ? (
            <>
              <MuiTable headlist={serviceTitles}>
                {categoriesList?.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>{item.category_name}</TableCell>
                    <TableCell>{item.category_discription}</TableCell>
                    <TableCell>{item.parent_category}</TableCell>
                    <TableCell align="center">
                      <IconButton
                        onClick={(event) => {
                          setActionId(item?.id);
                          setSelectedItem(item);
                          setMenu(event.currentTarget);
                        }}
                      >
                        <MoreHorizIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </MuiTable>
              <MuiPagination
                page={page}
                rowsPerPage={rowsPerPage}
                setPage={setPage}
                setRowsPerPage={setRowsPerPage}
                label={t('products per page')}
                count={categoriesList?.length}
              />
            </>
          ) : (
            <NoData value={t('categories')} />
          )}
        </Grid>
      </Grid>
      {/* {show && (
        <AddUpdateProductCategory
          show={show}
          close={() => setShow(false)}
          text={selectedItem ? 'update' : 'new'}
          selectedItem={selectedItem}
        />
      )}
      {menu && (
        <DropDown ddlist={[]} ddWidth="5rem" control={menu} setcontrol={setMenu}>
          <MenuItem
            onClick={() => {
              dispatch(GetParientCategories());
              setShow(true);
            }}
          >
            edit
          </MenuItem>
          <MenuItem
            onClick={() => {
              setActionId(selectedItem?.id);
              setOpenDelete(true);
              setMenu(null);
            }}
          >
            Delete
          </MenuItem>
        </DropDown>
      )}
      {openDelete && (
        <MuiModal size="xs" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
          <Typography align="center">{t('delete_confirmation_msg')}</Typography>
        </MuiModal>
      )} */}
      <AddEditCategory {...{ show, setShow, mode }} />
    </>
  );
};

export default ProductCategoryMain;

const serviceTitles = ['name', 'description', 'parient category', 'action'];
