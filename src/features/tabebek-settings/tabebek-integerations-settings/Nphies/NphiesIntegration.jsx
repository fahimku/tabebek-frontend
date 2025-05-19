import { useDispatch } from 'react-redux';
import AddUpdateNphies from './add-update/AddUpdateNphies';

const NphiesIntegration = () => {
  const dispatch = useDispatch();
  return (
    <>
      <AddUpdateNphies />
    </>
  );
};

export default NphiesIntegration;
