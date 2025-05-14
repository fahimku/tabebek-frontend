import { AccordionDetails, AccordionSummary } from '@mui/material';
import ReactQuill from 'react-quill';
import { AccordionStyle, HeadTitle, QuillStyledWrapper } from 'src/services/shared/sharedStyle';
import { quillModules } from 'src/utils/constant';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { useEffect, useRef } from 'react';

const TermsAndConditionsDropdown = ({ inputValue, handleChange, readOnly }) => {
  const ref = useRef(true);
  useEffect(() => {
    ref.current = false;
  }, []);

  return (
    <>
      <AccordionStyle>
        <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
          <HeadTitle>Terms & Conditions</HeadTitle>
        </AccordionSummary>
        <AccordionDetails>
          <QuillStyledWrapper>
            <ReactQuill
              name="terms_and_conditions"
              ref={ref}
              style={{ width: '100%', height: '250px' }}
              id={`terms_and_conditions`}
              value={inputValue}
              onChange={(val) => {
                console.log(ref.current && val);
                if (!ref.current && val !== '<p><br></p>') handleChange(val);
              }}
              readOnly={readOnly}
              modules={readOnly ? { toolbar: false } : quillModules}
              sx={{
                direction: 'ltr',
              }}
            />
          </QuillStyledWrapper>
        </AccordionDetails>
      </AccordionStyle>
    </>
  );
};

export default TermsAndConditionsDropdown;
