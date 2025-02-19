import { useDispatch } from 'react-redux';
import AddUpdateMsegatGateway from './add-update/AddUpdateMsegatGateway';

const MsegatGatewayIntegerations = () => {
  const dispatch = useDispatch();
  return (
    <>
      <AddUpdateMsegatGateway />
    </>
  );
};

export default MsegatGatewayIntegerations;
