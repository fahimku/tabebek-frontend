import React, { useEffect, useRef } from 'react';
import { useDispatch } from 'react-redux';
import { useState } from 'react';
import { Box, Grid } from '@mui/material';
import { HeadTitle, TitleWrapper, Wrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { t } from 'i18next';
import GoBack from 'src/components/ui/GoBack';
import WarehouseTable from './components/WarehouseTable';
import AddIcon from '@mui/icons-material/Add';
import { warehouseTreeView } from './configs/InventoryWhereHouseApi';
import AddUpdateWarehouse from './components/AddUpdateWarehouse';

const WarehouseMain = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);

  const [show, setShow] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [mode, setMode] = useState("Add");

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    dispatch(warehouseTreeView());
  }, []);

  const handleReset = () => {
    setSelectedItem(false);
    setMode("Add");
    setSelectedItem(null)
    setShow(false);
  }

  return (
    <>
      <TitleWrapper>
        <GoBack to="/buying" />
        <HeadTitle>{t('Warehouse')}</HeadTitle>
        <Wrapper>
          <MuiSubmitBtn
            text="new"
            type="button"
            width="5rem"
            height="2rem"
            textSize="16px"
            startIcon={<AddIcon />}
            onClick={() => setShow(true)}
          />
        </Wrapper>
      </TitleWrapper>
      <Box sx={boxWrapper}>
        <Grid container spacing={2} marginTop>
          <WarehouseTable
            setShow={setShow}
            setSelectedItem={setSelectedItem}
            setMode={setMode}
          />
        </Grid>
      </Box>

      {show && <AddUpdateWarehouse setMode={setMode} setSelectedItem={setSelectedItem} open={show} close={handleReset} mode={mode} item={selectedItem} />}
    </>
  );
};

export default WarehouseMain;
