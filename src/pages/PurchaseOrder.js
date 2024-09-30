import React from 'react';
import PurchaseOrdersMain from '../features/purchases/pages/purchase-orders/PurchaseOrdersMain';
import Page from 'src/components/Page';

const PurchaseOrder = () => {
  return (
    <>
      <Page title="Tabebek | Purchase Orders">
        <PurchaseOrdersMain />
      </Page>
    </>
  );
};

export default PurchaseOrder;
