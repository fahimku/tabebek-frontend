import { useDispatch } from 'react-redux';
import AddUpdateRespondAI from './add-update/AddUpdateRespondAI';

const RespondAIIntegerations = () => {
  const dispatch = useDispatch();
  return (
    <>
      <AddUpdateRespondAI />
    </>
  );
};

export default RespondAIIntegerations;
