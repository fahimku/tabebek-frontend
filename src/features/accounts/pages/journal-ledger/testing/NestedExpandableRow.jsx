// components/NestedExpandableRow.js
import { useEffect, useRef, useCallback, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { appendNestedData } from '../config/JournalLedgeSlice';
import { ViewJLDetail } from '../config/JournalLedgerApi';

const NestedExpandableRow = ({ data }) => {
  const dispatch = useDispatch();
  const nestedData = useSelector((state) => state.JournalLedgerSlice.data[data?.account_id] || []);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const scrollRef = useRef();
  const pData = data;

  const fetchNestedData = useCallback(async () => {
    const body = {
      id: data?.account_id,
      obj: {
        start_date: '',
        end_date: '',
        patient_id: '',
        account_id: '',
        transaction_number: '',
        party_type: '',
        party_id: '',
        business_unit_id: '',
        status: '',
        start_point: page,
        limit: 30,
      },
    };
    dispatch(ViewJLDetail(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          if (data?.data.length > 0) {
            dispatch(appendNestedData({ parentId: pData?.account_id, rows: data?.data }));
            setPage((prev) => prev + 1);
          } else {
            setHasMore(false);
          }
        }
       });
  }, [data?.account_id, page, dispatch]);

  useEffect(() => {
    fetchNestedData();
  }, []);

  const onScroll = () => {
    const container = scrollRef.current;
    if (container.scrollTop + container.clientHeight >= container.scrollHeight - 20 && hasMore) {
      fetchNestedData();
    }
  };

  return (
    <div ref={scrollRef} style={{ maxHeight: 300, overflowY: 'auto', border: '1px solid #ddd' }} onScroll={onScroll}>
      <table className="nested-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Debit</th>
            <th>Credit</th>
            <th>Balance</th>
          </tr>
        </thead>
        <tbody>
          {nestedData.map((item, idx) => (
            <tr key={idx}>
              <td>{item.date}</td>
              <td>{item.debit}</td>
              <td>{item.credit}</td>
              <td>{item.balance}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
export default NestedExpandableRow;
