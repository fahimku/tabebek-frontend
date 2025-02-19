import { IconButton, MenuItem, Typography } from '@mui/material';
import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import DropDown from 'src/components/ui/DropDown';
import { ViewCompletedApr } from '../config/ApprovalApi';
import { useDispatch } from 'react-redux';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import PrintComponent from 'src/components/ui/PrintComponent';
import UCAFPDF from '../utils/UCAFPDF';
import CompletedAprUpdateModal from '../utils/completed-modal/CompletedAprUpdateModal';
import { InvoiceToolbar } from 'src/features/patients/utils/patient-treatmentnotes/treatmentnote-print';
import PerformaPrint from 'src/features/billing/blocks/invoicesPrintFormates/PerformaPrint';
import { GenerateInvoicePdf } from 'src/features/billing/config/BillingApi';
import { HtmlTooltip } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import ApprovalDeleteModal from '../utils/ApprovalDeleteModal';

const CompletedApprovalTableAction = ({ selectedItem, fetchList }) => {
  const dispatch = useDispatch();
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { userData } = useSelector((state) => state.AuthSlice);
  const { complete_approval } = roleHasPermissionList;

  const [show, setShow] = useState(false);
  const [show1, setShow1] = useState(false);
  const [showDropDown, setShowDropDown] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [printableObj, setPrintableObj] = useState(null);
  const [printAbleInvoice, setPrintAbleInvoice] = useState(null);

  const handleEdit = () => {
    dispatch(ViewCompletedApr(selectedItem?.id));
    setShow(true);
    setShowDropDown(null);
  };

  const handleClinical = () => {
    setShowDropDown(null);
    window.open(`/clinical/patient-view/${selectedItem?.appt_id}/${selectedItem?.patient_id}#vital-signs/`, '_blank');
  };

  const handleViewForm = () => {
    setShowDropDown(null);
    dispatch(ViewCompletedApr(selectedItem?.id))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setPrintableObj(data?.data);
          setShow1(true);
        }
      });
  };
  const handlePreAuth = () => {
    window.open(`${selectedItem?.preauth}`, '_blank');
    setShowDropDown(null);
  };

  const handleOpenPreview = (selectedId) => {
    const body = {
      invoiceid: selectedId,
      apiType: 'print-branch-invoice',
    };
    dispatch(GenerateInvoicePdf(body))
      .unwrap()
      .then(({ data: { data } }) => {
        setPrintAbleInvoice(data);
      });
  };

  const handleOpen = (event) => {
    setShowDropDown(event.currentTarget);
  };

  const close = () => {
    setShowModal(false);
  }

  const handleDelete = () => {
    setShowModal(true);
  }

  return (
    <>
      {show1 && (
        <PrintComponent
          text={''}
          onPrintOpen={() => {
            setShow1(false);
            setPrintableObj(null);
          }}
          child={<UCAFPDF printObj={printableObj} printedName={userData?.name} />}
        />
      )}

      {/* <InvoiceToolbar
          disabled={selectedItem?.invoice_inforamtion[0]?.id}
          handleOpen={() => handleOpenPreview(selectedItem?.invoice_inforamtion[0]?.id)}
        >
          <PerformaPrint invoice={printAbleInvoice} />
        </InvoiceToolbar> */}
      <IconButton onClick={(event) => handleOpen(event)}>
        <MoreVertIcon />
      </IconButton>

      <DropDown ddlist={[]} control={showDropDown} setcontrol={setShowDropDown}>
        {complete_approval?.edit && <MenuItem onClick={() => handleEdit()}>Edit</MenuItem>}
        {/* <MenuItem onClick={() => handleClinical()}>Clinical</MenuItem> */}
        <MenuItem onClick={() => handleViewForm()}>View Form</MenuItem>
        <MenuItem disabled={selectedItem?.preauth !== null ? false : true} onClick={() => handlePreAuth()}>
          PreAuth
        </MenuItem>
        <MenuItem onClick={() => handleDelete()}>
          Delete
        </MenuItem>
        {/* <MenuItem
        // disabled={selectedItem?.invoice_information?.id ? false : true}
        >
          <InvoiceToolbar handleOpen={() => handleOpenPreview(selectedItem?.invoice_information?.id)}>
            <PerformaPrint invoice={printAbleInvoice} />
          </InvoiceToolbar>
          Invoice
        </MenuItem> */}

      </DropDown>
      {showModal && <ApprovalDeleteModal row={selectedItem} show={showModal} close={close} fetchList={fetchList} />}

      {show && (
        <CompletedAprUpdateModal open={show} close={() => setShow(false)} singleCompletedId={selectedItem?.id} />
      )}
      {/* {show1 && <UcafModal open={show1} close={() => setShow1(false)} />} */}
    </>
  );
};

export default CompletedApprovalTableAction;
