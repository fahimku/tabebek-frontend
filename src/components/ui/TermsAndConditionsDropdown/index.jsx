import { AccordionDetails, AccordionSummary } from '@mui/material';
import ReactQuill from 'react-quill';
import { AccordionStyle, HeadTitle, QuillStyledWrapper } from 'src/services/shared/sharedStyle';
import { quillModules } from 'src/utils/constant';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

const TermsAndConditionsDropdown = ({ ref, inputValue, handleChange, readOnly }) => {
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
              style={{ width: '100%' }}
              id={`terms_and_conditions`}
              value={inputValue}
              onChange={(val) => handleChange(val)}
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
