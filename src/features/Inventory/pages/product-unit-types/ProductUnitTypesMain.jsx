import { Grid, IconButton, MenuItem, TableCell, TableRow, Typography } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import MuiPagination from 'src/components/form/MuiPagination';
import MuiTable from 'src/components/ui/MuiTable';
import NoData from 'src/components/ui/NoData';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import DropDown from 'src/components/ui/DropDown';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiModal from 'src/components/ui/MuiModal';
import GoBack from 'src/components/ui/GoBack';
import { DeleteSingleUnitType, GetSingleUnitType, GetUnitTypes } from './config/ProductUnitTypeApi';
import AddUpdateProductunitType from './components/AddUpdateProductUnitType';
import { handleUnitTypeList } from './config/ProductUnitTypeSlice';

const ProductUnitTypesMain = () => {
  const dispatch = useDispatch();
  const cleanUp = useRef(true);
  const { unitTypeList } = useSelector((state) => state.ProductUnitTypeSlice);
//   console.log(unitTypeList);

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [show, setShow] = useState(false);
  const [menu, setMenu] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);
  const [actionId, setActionId] = useState('');
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);

  const body = {
    start_point: page,
    limit: rowsPerPage,
  };

  useEffect(() => {
    cleanUp.current = true;
    if (cleanUp?.current) {
      cleanUp.current = false;
      dispatch(GetUnitTypes(body));
    }
  }, [page, rowsPerPage]);

  useEffect(() => {
    if (isConfirm) {
      dispatch(DeleteSingleUnitType(actionId)).then(() => {
        dispatch(
          handleUnitTypeList({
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
              {t('product Unit Types')}
            </HeadTitle>
            <Wrapper>
              <MuiSubmitBtn text={t(`new unit type`)} width="8rem" height="2rem" onClick={() => setShow(true)} />
            </Wrapper>
          </TitleWrapper>
        </Grid>
        <Grid item xs={12}>
          {unitTypeList?.length !== 0 ? (
            <>
              <MuiTable headlist={serviceTitles}>
                {unitTypeList?.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>{item.unit_type}</TableCell>
                    <TableCell>{item.representation}</TableCell>
                    <TableCell>{item.unit_kind}</TableCell>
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
                label={t('unit types per page')}
                count={unitTypeList?.length}
              />
            </>
          ) : (
            <NoData value={t('unit types')} />
          )}
        </Grid>
      </Grid>
      {show && <AddUpdateProductunitType show={show} close={() => setShow(false)} />}
      {menu && (
        <DropDown ddlist={[]} ddWidth="5rem" control={menu} setcontrol={setMenu}>
          <MenuItem
            onClick={() => {
              dispatch(GetSingleUnitType(selectedItem?.id)).then(() => {
                setShow(true);
                setMenu(null);
              });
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
      )}
    </>
  );
};

export default ProductUnitTypesMain;

const serviceTitles = ['unit type', 'representation', 'unit kind', 'action'];
