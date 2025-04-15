import { AddBox } from '@mui/icons-material';
import { IconButton } from '@mui/material';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import MuiSideModal from 'src/components/ui/MuiSideModal';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import { GetSingleProduct, SearchProduct } from '../config/MaterialRequestApi';
import { t } from 'i18next';
import { handleMtReqActivityLogs, handleQtyItem } from '../config/MaterialRequestSlice';
import { useParams } from 'react-router-dom';
import DataTable from 'react-data-table-component';
import { toast } from 'react-toastify';

const AddNewMaterialRequestAction = ({ row, setIsDraft, setOpenModal }) => {
  const { userData } = useSelector((state) => state.AuthSlice);
  const { id } = useParams();

  const dispatch = useDispatch();

  return (
    <IconButton
      onClick={() =>
        dispatch(GetSingleProduct(row?.id))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              if (id) {
                dispatch(
                  handleMtReqActivityLogs({
                    check: 'addUpdate',
                    id: `Add New Row - ` + data.data.product_name + data.data.product_sku,
                    newLog: '',
                    updatedBy: userData?.name,
                    prevValue: '',
                  })
                );
              }
              toast.success("Item added successfully")
              setIsDraft(true);
            }
          })
      }
    >
      <AddBox />
    </IconButton>
  );
};

const AddNewRowMaterialRequest = ({ openModal, setOpenModal, setIsDraft }) => {
  const dispatch = useDispatch();
  const { productList } = useSelector((state) => state.MaterialRequestSlice);

  const body = {
    search: '',
    start_point: 0,
    limit: 1000,
  };
  useEffect(() => {
    dispatch(SearchProduct(body));
  }, []);

  const tableColumns = [
    {
      name: t('code'),
      sortable: false,
      omit: false,
      selector: (row) => `PRDT - ${row?.product_code}` || "-",
    },
    {
      name: t('product_name'),
      sortable: false,
      omit: false,
      selector: (row) => `${row?.product_name || '-'}`,
    },
    {
      name: t('product_sku'),
      sortable: false,
      omit: false,
      selector: (row) => `${row?.product_sku || '-'}`,
    },
    {
      name: t('unit_type'),
      sortable: false,
      omit: false,
      selector: (row) => `${row?.unit_type_information?.representation || "-"}`,
    },
    {
      name: 'Action',
      cell: (row) => <AddNewMaterialRequestAction setOpenModal={setOpenModal} setIsDraft={setIsDraft} row={row} />,
      allowOverflow: true,
      button: true,
    },
  ];

  return (
    <MuiSideModal open={openModal} close={() => setOpenModal(false)} title="Products">
      <DataTable data={productList || []} columns={tableColumns} customStyles={customStyles} />
    </MuiSideModal>
  );
};

export default AddNewRowMaterialRequest;
