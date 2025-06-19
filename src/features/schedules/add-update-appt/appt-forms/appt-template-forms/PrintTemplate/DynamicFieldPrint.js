import React, { useState } from 'react';
import {
  Box,
  Typography,
  Checkbox,
  Radio,
  FormControl,
  FormControlLabel,
  RadioGroup,
  FormGroup,
  Paper,
  Grid,
  TextField,
  Select,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
} from '@mui/material';
import { Rating } from 'react-simple-star-rating';
import styled from '@emotion/styled';
import DatePicker from 'react-datepicker';
import { TitleWrapper } from 'src/services/shared/sharedStyle';

function DynamicFieldPrint({ templateData, content, isShowNotes }) {
  const [sectionContent, setSectionContent] = useState(content?.sections ? content?.sections : content || []);
  const language = templateData?.template_information?.language;
  const bgColour = templateData?.template_information?.bg_colour;
  const boxBorderColor = templateData?.template_information?.box_border_color;
  const userSignaturePrint = templateData?.template_information?.user_signature_print;

  const tableStyles = {
    borderCollapse: 'collapse',
    width: '100%',
    border: '1px solid #ddd',
    marginBottom: '0.5rem',
  };

  const cellStyles = {
    border: '1px solid #ddd',
    padding: '8px',
    boxShadow: 'none',
    borderRadius: 0,
  };

  const renderSections = (sectionContent, language) => {
    const sections = sectionContent?.sections || sectionContent;
    return sections?.map((section, sectionIndex) => (
      <React.Fragment key={section.id}>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            padding: '2px 5px',
            fontSize: '12px',
            minHeight: '32px',
            background: 'linear-gradient(90deg, rgba(79,182,187,1) 0%, rgba(0,224,255,1) 100%)',
            marginTop: '5px',
            direction: language === 'arabic' ? 'rtl' : language === 'english' ? 'ltr' : 'ltr', // Default to LTR for both
          }}
        >
          {language === 'arabic' && (
            <Typography
              variant="p"
              sx={{
                fontSize: '12px',
                fontWeight: '500',
                textAlign: 'right',
              }}
            >
              {section?.sectionTitleArabic}
              {section?.isShowSectionDesc && section?.sectionDescriptionArabic && (
                <Typography
                  variant="body1"
                  fontStyle="italic"
                  mb={1}
                  sx={{
                    textAlign: 'right',
                    fontSize: '10px',
                  }}
                >
                  {section?.sectionDescriptionArabic}
                </Typography>
              )}
            </Typography>
          )}

          {language === 'english' && (
            <Typography
              variant="p"
              sx={{
                fontSize: '12px',
                fontWeight: '500',
                textAlign: 'left',
              }}
            >
              {section?.sectionTitle}
              {section?.isShowSectionDesc && section?.sectionDescription && (
                <Typography
                  variant="body1"
                  fontStyle="italic"
                  mb={1}
                  sx={{
                    textAlign: 'left',
                    fontSize: '10px',
                  }}
                >
                  {section?.sectionDescription}
                </Typography>
              )}
            </Typography>
          )}

          {language === 'both' && (
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                width: '100%',
              }}
            >
              <Typography
                variant="p"
                sx={{
                  fontSize: '12px',
                  fontWeight: '500',
                  textAlign: 'left',
                  flex: 1,
                  marginLeft: '10px',
                }}
              >
                {section?.sectionTitle}
                {section?.isShowSectionDesc && section?.sectionDescription && (
                  <Typography
                    variant="body1"
                    fontStyle="italic"
                    mb={1}
                    sx={{
                      textAlign: 'left',
                      fontSize: '10px',
                    }}
                  >
                    {section?.sectionDescription}
                  </Typography>
                )}
              </Typography>

              <Typography
                variant="p"
                sx={{
                  fontSize: '12px',
                  fontWeight: '500',
                  textAlign: 'right',
                  flex: 1,
                  marginRight: '10px',
                }}
              >
                {section?.sectionTitleArabic}
                {section?.isShowSectionDesc && section?.sectionDescriptionArabic && (
                  <Typography
                    variant="body1"
                    fontStyle="italic"
                    mb={1}
                    sx={{
                      textAlign: 'right',
                      fontSize: '10px',
                    }}
                  >
                    {section?.sectionDescriptionArabic}
                  </Typography>
                )}
              </Typography>
            </Box>
          )}
        </Box>

        {section?.questionsContent?.map((subSection, subSectionIndex) =>
          renderQuestions(subSection, sectionIndex, null, subSectionIndex, language)
        )}
      </React.Fragment>
    ));
  };

  const renderQuestions = (question, sectionIndex, subSectionIndex, questionIndex, language) => {
    const alignment = question?.alignmentRdoOrChbx;
    const columns = question?.alignmentRdoOrChbxClmns || 1;
    const range = Array.from(
      { length: question?.scaleRating?.max - question?.scaleRating?.min + 1 },
      (_, i) => question?.scaleRating?.min + i
    );

    const isAnswerEmpty = language === 'english' ? !question.questionAns : !question.questionAnsArabic;

    const isLongTextEmpty =
      language === 'english'
        ? !question.longText || question.longText === '<p><br></p>'
        : !question.longTextArabic ||
          question.longTextArabic === '<p class="ql-align-right"><br></p>' ||
          question.longTextArabic === '<p><br></p>';

    // if (isShowNotes && (isAnswerEmpty && (!question.longText || question.longText === "<p><br></p>"))) {
    if (isShowNotes && isAnswerEmpty && isLongTextEmpty) {
      return null; // Don't render the question if `isShowNotes` is true and `questionAns` is empty
    }

    return (
      <React.Fragment key={question.id}>
        {question.type === 'section' ? (
          <>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                padding: '2px 5px',
                fontSize: '12px',
                minHeight: '32px',
                background: 'linear-gradient(90deg, rgba(128,128,128,1) 0%, rgba(192,192,192,1) 100%)',
                marginTop: '5px',
                direction: language === 'arabic' ? 'rtl' : language === 'english' ? 'ltr' : 'ltr', // Default to LTR for both
              }}
            >
              {language === 'arabic' && (
                <Typography
                  variant="p"
                  sx={{
                    fontSize: '12px',
                    fontWeight: '500',
                    textAlign: 'right',
                  }}
                >
                  {question?.sectionTitleArabic}
                  {question?.isShowSectionDesc && question?.sectionDescriptionArabic && (
                    <Typography
                      variant="body1"
                      fontStyle="italic"
                      mb={1}
                      sx={{
                        textAlign: 'right',
                        fontSize: '10px',
                      }}
                    >
                      {question?.sectionDescriptionArabic}
                    </Typography>
                  )}
                </Typography>
              )}

              {language === 'english' && (
                <Typography
                  variant="p"
                  sx={{
                    fontSize: '12px',
                    fontWeight: '500',
                    textAlign: 'left',
                  }}
                >
                  {question?.sectionTitle}
                  {question?.isShowSectionDesc && question?.sectionDescription && (
                    <Typography
                      variant="body1"
                      fontStyle="italic"
                      mb={1}
                      sx={{
                        textAlign: 'left',
                        fontSize: '10px',
                      }}
                    >
                      {question?.sectionDescription}
                    </Typography>
                  )}
                </Typography>
              )}

              {language === 'both' && (
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    width: '100%',
                  }}
                >
                  <Typography
                    variant="p"
                    sx={{
                      fontSize: '12px',
                      fontWeight: '500',
                      textAlign: 'left',
                      flex: 1,
                      marginLeft: '10px',
                    }}
                  >
                    {question?.sectionTitle}
                    {question?.isShowSectionDesc && question?.sectionDescription && (
                      <Typography
                        variant="body1"
                        fontStyle="italic"
                        mb={1}
                        sx={{
                          textAlign: 'left',
                          fontSize: '10px',
                        }}
                      >
                        {question?.sectionDescription}
                      </Typography>
                    )}
                  </Typography>

                  <Typography
                    variant="p"
                    sx={{
                      fontSize: '12px',
                      fontWeight: '500',
                      textAlign: 'right',
                      flex: 1,
                      marginRight: '10px',
                    }}
                  >
                    {question?.sectionTitleArabic}
                    {question?.isShowSectionDesc && question?.sectionDescriptionArabic && (
                      <Typography
                        variant="body1"
                        fontStyle="italic"
                        mb={1}
                        sx={{
                          textAlign: 'right',
                          fontSize: '10px',
                        }}
                      >
                        {question?.sectionDescriptionArabic}
                      </Typography>
                    )}
                  </Typography>
                </Box>
              )}
            </Box>

            {question.questionsContent &&
              question.questionsContent?.map((subQuestion, subQuestionIndex) =>
                renderQuestions(subQuestion, sectionIndex, questionIndex, subQuestionIndex, language)
              )}
          </>
        ) : (
          <>
            {question.qType === 'Short Text' && (
              <Grid container marginTop marginBottom spacing={1}>
                <Grid item xs={12}>
                  <Box
                    sx={{
                      mb: 1,
                      display: 'flex',
                      justifyContent: 'space-between', // English left, Arabic right
                      alignItems: 'center',
                    }}
                  >
                    {(language === 'english' || language === 'both') && (
                      <Grid item xs={language === 'both' ? 6 : 12} sx={{ marginRight: '10px' }}>
                        {/* Question Titles */}
                        <>
                          {/* English Title */}
                          <Typography
                            variant="p"
                            sx={{
                              fontWeight: '500',
                              fontSize: '12px',
                              textAlign: 'left',
                              direction: 'ltr',
                            }}
                          >
                            {question?.questionTitle}
                            {question?.isRequired && (
                              <Typography component="span" color={question?.questionAns ? 'primary' : 'error'}>
                                *
                              </Typography>
                            )}
                            {question?.isShowQuestionDesc && question?.questionDescription && (
                              <Typography
                                variant="body1"
                                fontStyle="italic"
                                mb={1}
                                sx={{
                                  textAlign: 'left',
                                  fontSize: '10px',
                                }}
                              >
                                {question?.questionDescription}
                              </Typography>
                            )}
                          </Typography>
                          {/* Inputs for English and Arabic */}
                          {/* <TextField
                            // label={question?.questionTitle}
                            error={question?.isRequired && !Boolean(question?.questionAns)}
                            value={question?.questionAns || ''}
                            size="small"
                            // onChange={(e) => {
                            //     handleAnswer(e.target.value, sectionIndex, subSectionIndex, questionIndex, "english");
                            // }}
                            InputProps={{
                              readOnly: true,
                            }}
                            fullWidth
                            sx={{
                              direction: 'ltr', // English is left-aligned
                            }}
                          /> */}
                          <Box
                            sx={{
                              flex: language === 'both' ? 1 : 1, // Equal width for both boxes
                              // background: bgColour ? question?.questionAns && '#f9f9f9' : "#ffffff",
                              border: '1px solid #ddd',
                              borderRadius: '4px',
                              padding: '8px',
                              height: 'auto', // Height adjusts to content
                              minHeight: '100%', // Ensure it stretches to match the taller box
                            }}
                          >
                            <Box
                              dangerouslySetInnerHTML={{
                                __html: !question?.questionAns
                                  ? '&nbsp;'
                                  : question?.questionAns
                                      ?.replace(/\n\n\n\n/g, '<br><br><br><br>')
                                      ?.replace(/\n\n\n/g, '<br><br><br>')
                                      ?.replace(/\n\n/g, '<br><br>') // Convert double newlines to paragraphs
                                      ?.replace(/\n/g, '<br>') // Convert single newlines to line breaks
                                      ?.replace(/- /g, '• '), // Convert hyphen bullets to proper bullet points
                              }}
                              sx={{
                                direction: 'ltr',
                                overflow: 'auto',
                              }}
                            />
                          </Box>
                        </>
                      </Grid>
                    )}
                    {(language === 'arabic' || language === 'both') && (
                      <Grid
                        item
                        xs={language === 'both' ? 6 : 12}
                        sx={{
                          textAlign: 'right',
                          direction: 'rtl',
                        }}
                      >
                        <>
                          {/* Arabic Title */}
                          <Typography
                            variant="p"
                            sx={{
                              fontWeight: '500',
                              fontSize: '12px',
                              textAlign: 'right',
                              direction: 'rtl',
                            }}
                          >
                            {question?.questionTitleArabic || <span>&nbsp;</span>}
                            {question?.isRequired && (
                              <Typography component="span" color={question?.questionAnsArabic ? 'primary' : 'error'}>
                                *
                              </Typography>
                            )}
                            {question?.isShowQuestionDesc && question?.questionDescriptionArabic && (
                              <Typography
                                variant="body1"
                                fontStyle="italic"
                                mb={1}
                                sx={{
                                  textAlign: 'right',
                                  fontSize: '10px',
                                }}
                              >
                                {question?.questionDescriptionArabic}
                              </Typography>
                            )}
                          </Typography>

                          <TextField
                            // label={question?.questionTitleArabic}
                            error={question?.isRequired && !Boolean(question?.questionAnsArabic)}
                            value={question?.questionAnsArabic || ''}
                            size="small"
                            // onChange={(e) => {
                            //     handleAnswer(e.target.value, sectionIndex, subSectionIndex, questionIndex, "arabic");
                            // }}
                            InputProps={{
                              readOnly: true,
                            }}
                            fullWidth
                            sx={{
                              direction: 'rtl', // Arabic is right-aligned
                            }}
                          />
                        </>
                      </Grid>
                    )}
                  </Box>
                </Grid>
              </Grid>
            )}
            {question.qType === 'Long Text' && (
              <Grid container marginTop marginBottom spacing={1}>
                <Grid item xs={12}>
                  {/* Question Titles (Outside the Box) */}
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between', // English left, Arabic right
                      alignItems: 'flex-start', // Align titles to the top
                      gap: '10px', // Add gap between titles
                      mb: 1, // Margin below titles
                    }}
                  >
                    {(language === 'english' || language === 'both') && (
                      <Box sx={{ flex: language === 'both' ? 1 : 1 }}>
                        {/* English Title */}
                        <Typography
                          variant="p"
                          sx={{
                            fontWeight: '500',
                            fontSize: '12px',
                            textAlign: 'left',
                            direction: 'ltr',
                          }}
                        >
                          {question?.questionTitle}
                          {question?.isRequired && (
                            <Typography
                              component="span"
                              color={question?.longText && question?.longText !== '<p><br></p>' ? 'primary' : 'error'}
                            >
                              *
                            </Typography>
                          )}
                          {question?.isShowQuestionDesc && question?.questionDescription && (
                            <Typography
                              variant="body1"
                              fontStyle="italic"
                              mb={1}
                              sx={{
                                textAlign: 'left',
                                fontSize: '10px',
                              }}
                            >
                              {question?.questionDescription}
                            </Typography>
                          )}
                        </Typography>
                      </Box>
                    )}

                    {(language === 'arabic' || language === 'both') && (
                      <Box
                        sx={{
                          flex: language === 'both' ? 1 : 1,
                          textAlign: 'right',
                          direction: 'rtl',
                        }}
                      >
                        {/* Arabic Title */}
                        <Typography
                          variant="p"
                          sx={{
                            fontWeight: '500',
                            fontSize: '12px',
                            textAlign: 'right',
                            direction: 'rtl',
                          }}
                        >
                          {question?.questionTitleArabic || <span>&nbsp;</span>}
                          {question?.isRequired && (
                            <Typography
                              component="span"
                              color={
                                question?.longTextArabic && question?.longTextArabic !== '<p><br></p>'
                                  ? 'primary'
                                  : 'error'
                              }
                            >
                              *
                            </Typography>
                          )}
                          {question?.isShowQuestionDesc && question?.questionDescriptionArabic && (
                            <Typography
                              variant="body1"
                              fontStyle="italic"
                              mb={1}
                              sx={{
                                textAlign: 'right',
                                fontSize: '10px',
                              }}
                            >
                              {question?.questionDescriptionArabic}
                            </Typography>
                          )}
                        </Typography>
                      </Box>
                    )}
                  </Box>

                  {/* Boxes for Long Text (Same Height) */}
                  <style>
                    {`
                      .longtext-box ol, .longtext-box ul {
                        padding-left: 20px; /* Ensures bullets/numbers are inside */
                        margin: 0; /* Remove default margins */
                      }

                      .longtext-box li {
                        word-wrap: break-word; /* Prevents text overflow */
                      }
                    `}
                  </style>
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'stretch', // Ensure both boxes stretch to the same height
                      gap: '10px', // Add gap between the boxes
                    }}
                  >
                    {(language === 'english' || language === 'both') && (
                      <Box
                        sx={{
                          flex: language === 'both' ? 1 : 1, // Equal width for both boxes
                          background: bgColour ? '#f9f9f9' : '#ffffff',
                          border: '1px solid #ddd',
                          borderRadius: '4px',
                          padding: '8px',
                          height: 'auto', // Height adjusts to content
                          minHeight: '100%', // Ensure it stretches to match the taller box
                          overflow: 'hidden', // Ensures content does not overflow
                          wordWrap: 'break-word', // Prevents text from breaking layout
                          whiteSpace: 'normal', // Ensures text wraps correctly
                        }}
                      >
                        {/* Input for English */}
                        {question.longText ? (
                          <Box
                            className="longtext-box"
                            dangerouslySetInnerHTML={{
                              __html: (question.longText || question?.questionAns || '-') // Ensure it's a string
                                .replace(/\n\n\n\n/g, '<br><br><br><br>')
                                .replace(/\n\n\n/g, '<br><br><br>')
                                .replace(/\n\n/g, '<br><br>') // Convert double newlines to paragraphs
                                .replace(/\n/g, '<br>') // Convert single newlines to line breaks
                                .replace(/- /g, '• '), // Convert hyphen bullets to proper bullet points
                            }}
                          />
                        ) : (
                          <Box
                            className="longtext-box"
                            dangerouslySetInnerHTML={{
                              __html: (question?.questionAns || '-') // Ensure it's a string
                                ?.replace(/\n\n\n\n/g, '<br><br><br><br>')
                                ?.replace(/\n\n\n/g, '<br><br><br>')
                                ?.replace(/\n\n/g, '<br><br>') // Convert double newlines to paragraphs
                                ?.replace(/\n/g, '<br>') // Convert single newlines to line breaks
                                ?.replace(/- /g, '• '), // Convert hyphen bullets to proper bullet points
                            }}
                            sx={{
                              direction: 'ltr',
                              overflow: 'auto',
                            }}
                          />
                        )}
                      </Box>
                    )}

                    {(language === 'arabic' || language === 'both') && (
                      <Box
                        sx={{
                          flex: language === 'both' ? 1 : 1, // Equal width for both boxes
                          background: bgColour ? '#f9f9f9' : '#ffffff',
                          border: '1px solid #ddd',
                          borderRadius: '4px',
                          padding: '8px',
                          height: 'auto', // Height adjusts to content
                          minHeight: '100%', // Ensure it stretches to match the taller box
                        }}
                      >
                        {/* Input for Arabic */}
                        <Box
                          className="longtext-box"
                          dangerouslySetInnerHTML={{ __html: question.longTextArabic || '' }}
                          sx={{
                            direction: 'rtl',
                            textAlign: 'right',
                            overflow: 'auto',
                          }}
                        />
                      </Box>
                    )}
                  </Box>
                </Grid>
              </Grid>
            )}
            {question.qType === 'Date' && (
              <Grid container marginTop marginBottom spacing={1}>
                <Grid item xs={12}>
                  <Box
                    sx={{
                      mb: 1,
                      display: 'flex',
                      justifyContent: 'space-between', // English left, Arabic right
                      alignItems: 'center',
                    }}
                  >
                    {(language === 'english' || language === 'both') && (
                      <Grid item xs={language === 'both' ? 6 : 12} sx={{ marginRight: '10px' }}>
                        {/* Question Titles */}
                        <>
                          {/* English Title */}
                          <Typography
                            variant="p"
                            sx={{
                              fontWeight: '500',
                              fontSize: '12px',
                              textAlign: 'left',
                              direction: 'ltr',
                            }}
                          >
                            {question?.questionTitle}
                            {question?.isRequired && (
                              <Typography component="span" color={question?.questionAns ? 'primary' : 'error'}>
                                *
                              </Typography>
                            )}
                            {question?.isShowQuestionDesc && question?.questionDescription && (
                              <Typography
                                variant="body1"
                                fontStyle="italic"
                                mb={1}
                                sx={{
                                  textAlign: 'left',
                                  fontSize: '10px',
                                }}
                              >
                                {question?.questionDescription}
                              </Typography>
                            )}
                          </Typography>
                          {/* Inputs for English and Arabic */}
                          <CustomDPWrapper color={'#FF4842'}>
                            <DatePicker
                              selected={question?.questionAns || null}
                              disabled
                              id
                              showIcon={false}
                              className={'custom-date-picker'}
                              dateFormat="dd/MM/yyyy"
                              placeholderText="DD/MM/YYYY"
                              peekNextMonth
                              showMonthDropdown
                              showYearDropdown
                              dropdownMode="select"
                              todayButton="Today"
                              isClearable={false}
                            />
                          </CustomDPWrapper>
                        </>
                      </Grid>
                    )}
                    {(language === 'arabic' || language === 'both') && (
                      <Grid
                        item
                        xs={language === 'both' ? 6 : 12}
                        sx={{
                          textAlign: 'right',
                          direction: 'rtl',
                        }}
                      >
                        <>
                          {/* Arabic Title */}
                          <Typography
                            variant="p"
                            sx={{
                              fontWeight: '500',
                              fontSize: '12px',
                              textAlign: 'right',
                              direction: 'rtl',
                            }}
                          >
                            {question?.questionTitleArabic || <span>&nbsp;</span>}
                            {question?.isRequired && (
                              <Typography component="span" color={question?.questionAnsArabic ? 'primary' : 'error'}>
                                *
                              </Typography>
                            )}
                            {question?.isShowQuestionDesc && question?.questionDescriptionArabic && (
                              <Typography
                                variant="body1"
                                fontStyle="italic"
                                mb={1}
                                sx={{
                                  textAlign: 'right',
                                  fontSize: '10px',
                                }}
                              >
                                {question?.questionDescriptionArabic}
                              </Typography>
                            )}
                          </Typography>

                          <CustomDPWrapper color={'#FF4842'}>
                            <DatePicker
                              selected={question?.questionAnsArabic || ''}
                              disabled
                              id
                              showIcon={false}
                              className={'custom-date-picker'}
                              dateFormat="dd/MM/yyyy"
                              placeholderText="DD/MM/YYYY"
                              peekNextMonth
                              showMonthDropdown
                              showYearDropdown
                              dropdownMode="select"
                              todayButton="Today"
                              isClearable={false}
                            />
                          </CustomDPWrapper>
                        </>
                      </Grid>
                    )}
                  </Box>
                </Grid>
              </Grid>
            )}
            {question.qType === 'Yes/No' && (
              <Grid container marginTop marginBottom spacing={1}>
                <Grid item xs={12}>
                  <Box
                    sx={{
                      mb: 1,
                      display: 'flex',
                      justifyContent: 'space-between', // English left, Arabic right
                      alignItems: 'center',
                    }}
                  >
                    {(language === 'english' || language === 'both') && (
                      <Grid item xs={language === 'both' ? 6 : 12} sx={{ marginRight: '10px' }}>
                        <>
                          {/* English Title */}
                          <Typography
                            variant="p"
                            sx={{
                              fontWeight: '500',
                              fontSize: '12px',
                              textAlign: 'left',
                              direction: 'ltr',
                            }}
                          >
                            {question?.questionTitle}
                            {question?.isRequired && (
                              <Typography component="span" color={question?.questionAns ? 'primary' : 'error'}>
                                *
                              </Typography>
                            )}
                            {question?.isShowQuestionDesc && question?.questionDescription && (
                              <Typography
                                variant="body1"
                                fontStyle="italic"
                                mb={1}
                                sx={{
                                  textAlign: 'left',
                                  fontSize: '10px',
                                }}
                              >
                                {question?.questionDescription}
                              </Typography>
                            )}
                          </Typography>

                          <Box
                            display="flex"
                            width="100%"
                            border="1px solid #ccc"
                            borderRadius="4px"
                            overflow="hidden"
                            sx={{
                              backgroundColor: '#fff',
                            }}
                          >
                            {/* Yes Button */}
                            <Box
                              flex={1}
                              display="flex"
                              alignItems="center"
                              justifyContent="flex-start"
                              sx={{
                                backgroundColor: question.questionAns === 'yes' ? '#f0f2f5' : 'white',
                                color: question.questionAns === 'yes' ? '#1976d2' : 'inherit',
                                borderRight: '1px solid #ccc',
                                padding: '7px',
                                cursor: 'pointer',
                              }}
                            >
                              <Radio
                                checked={question.questionAns === 'yes'}
                                value="yes"
                                color="primary"
                                size="small"
                                sx={{ pointerEvents: 'none', padding: 0, marginRight: '5px' }}
                              />
                              <Typography>Yes</Typography>
                            </Box>

                            {/* No Button */}
                            <Box
                              flex={1}
                              display="flex"
                              alignItems="center"
                              justifyContent="flex-start"
                              sx={{
                                backgroundColor: question.questionAns === 'no' ? '#f0f2f5' : 'white',
                                color: question.questionAns === 'no' ? '#1976d2' : 'inherit',
                                padding: '7px',
                                cursor: 'pointer',
                              }}
                            >
                              <Radio
                                checked={question.questionAns === 'no'}
                                value="no"
                                color="primary"
                                size="small"
                                sx={{ pointerEvents: 'none', padding: 0, marginRight: '5px' }}
                              />
                              <Typography>No</Typography>
                            </Box>
                          </Box>
                        </>
                      </Grid>
                    )}
                    {(language === 'arabic' || language === 'both') && (
                      <Grid
                        item
                        xs={language === 'both' ? 6 : 12}
                        sx={{
                          textAlign: 'right',
                          direction: 'rtl',
                        }}
                      >
                        <>
                          {/* Arabic Title */}
                          <Typography
                            variant="p"
                            sx={{
                              fontWeight: '500',
                              fontSize: '12px',
                              textAlign: 'right',
                              direction: 'rtl',
                            }}
                          >
                            {question?.questionTitleArabic || <span>&nbsp;</span>}
                            {question?.isRequired && (
                              <Typography component="span" color={question?.questionAnsArabic ? 'primary' : 'error'}>
                                *
                              </Typography>
                            )}
                            {question?.isShowQuestionDesc && question?.questionDescriptionArabic && (
                              <Typography
                                variant="body1"
                                fontStyle="italic"
                                mb={1}
                                sx={{
                                  textAlign: 'right',
                                  fontSize: '10px',
                                }}
                              >
                                {question?.questionDescriptionArabic}
                              </Typography>
                            )}
                          </Typography>

                          <Box
                            display="flex"
                            width="100%"
                            border="1px solid #ccc"
                            borderRadius="4px"
                            overflow="hidden"
                            sx={{
                              backgroundColor: '#fff',
                            }}
                          >
                            {/* Yes Button */}
                            <Box
                              flex={1}
                              display="flex"
                              alignItems="center"
                              justifyContent="flex-start"
                              sx={{
                                backgroundColor: question.questionAnsArabic === 'نعم' ? '#f0f2f5' : 'white',
                                color: question.questionAnsArabic === 'نعم' ? '#1976d2' : 'inherit',
                                borderLeft: '1px solid #ccc',
                                padding: '7px',
                                cursor: 'pointer',
                              }}
                            >
                              <Radio
                                checked={question.questionAnsArabic === 'نعم'}
                                value={'نعم'}
                                color="primary"
                                size="small"
                                sx={{ pointerEvents: 'none', padding: 0, marginRight: '5px' }}
                              />
                              <Typography>{'نعم'}</Typography>
                            </Box>

                            {/* No Button */}
                            <Box
                              flex={1}
                              display="flex"
                              alignItems="center"
                              justifyContent="flex-start"
                              sx={{
                                backgroundColor: question.questionAnsArabic === 'لا' ? '#f0f2f5' : 'white',
                                color: question.questionAnsArabic === 'لا' ? '#1976d2' : 'inherit',
                                padding: '7px',
                                cursor: 'pointer',
                              }}
                            >
                              <Radio
                                checked={question.questionAnsArabic === 'لا'}
                                value="لا"
                                color="primary"
                                size="small"
                                sx={{ pointerEvents: 'none', padding: 0, marginRight: '5px' }}
                              />
                              <Typography>{'لا'}</Typography>
                            </Box>
                          </Box>
                        </>
                      </Grid>
                    )}
                  </Box>
                </Grid>
              </Grid>
            )}
            {question.qType === 'Drop Down' && (
              <Grid container marginTop marginBottom spacing={1}>
                <Grid item xs={12}>
                  <Box
                    sx={{
                      mb: 1,
                      display: 'flex',
                      justifyContent: 'space-between', // English left, Arabic right
                      alignItems: 'center',
                    }}
                  >
                    {(language === 'english' || language === 'both') && (
                      <Grid item xs={language === 'both' ? 6 : 12} sx={{ marginRight: '10px' }}>
                        <>
                          {/* English Title */}
                          <Typography
                            variant="p"
                            sx={{
                              fontWeight: '500',
                              fontSize: '12px',
                              textAlign: 'left',
                              direction: 'ltr',
                            }}
                          >
                            {question?.questionTitle}
                            {question?.isRequired && (
                              <Typography component="span" color={question?.questionAns ? 'primary' : 'error'}>
                                *
                              </Typography>
                            )}
                            {question?.isShowQuestionDesc && question?.questionDescription && (
                              <Typography
                                variant="body1"
                                fontStyle="italic"
                                mb={1}
                                sx={{
                                  textAlign: 'left',
                                  fontSize: '10px',
                                }}
                              >
                                {question?.questionDescription}
                              </Typography>
                            )}
                          </Typography>
                          {/* Inputs for English and Arabic */}
                          <Select
                            size="small"
                            id={question.id}
                            displayEmpty
                            fullWidth
                            value={question?.questionAns || ''}
                            readOnly
                            // onChange={(e) => {
                            //   const newValue = e.target.value === question.questionAns ? '' : e.target.value;
                            //   handleDropDownChange(newValue, sectionIndex, subSectionIndex, questionIndex, "english");
                            // }}
                          >
                            {/* Placeholder */}
                            <MenuItem value="" disabled>
                              Choose
                            </MenuItem>
                            {question?.dropDownContent?.map(
                              (dropDown, dropDownIndex) => (
                                // dropDown?.isAdd && (
                                <MenuItem key={dropDown.id} value={dropDown.value}>
                                  {dropDown.value}
                                </MenuItem>
                              )
                              // )
                            )}
                          </Select>
                          {question?.subQuestionAns && (
                            <Box mt={1}>
                              <Select
                                size="small"
                                fullWidth
                                displayEmpty
                                value={question?.subQuestionAns || ''}
                                // onChange={(e) => {
                                //   // Update sub value
                                //   const newSubValue = e.target.value;
                                //   handleSubDropDownChange(newSubValue, sectionIndex, subSectionIndex, questionIndex);
                                // }}
                              >
                                <MenuItem value="" disabled>
                                  Choose sub-option
                                </MenuItem>
                                <MenuItem key={question.id} value={question?.subQuestionAns}>
                                  {question?.subQuestionAns}
                                </MenuItem>
                              </Select>
                            </Box>
                          )}
                        </>
                      </Grid>
                    )}
                    {(language === 'arabic' || language === 'both') && (
                      <Grid
                        item
                        xs={language === 'both' ? 6 : 12}
                        sx={{
                          textAlign: 'right',
                          direction: 'rtl',
                        }}
                      >
                        <>
                          {/* Arabic Title */}
                          <Typography
                            variant="p"
                            sx={{
                              fontWeight: '500',
                              fontSize: '12px',
                              textAlign: 'right',
                              direction: 'rtl',
                            }}
                          >
                            {question?.questionTitleArabic || <span>&nbsp;</span>}
                            {question?.isRequired && (
                              <Typography component="span" color={question?.questionAnsArabic ? 'primary' : 'error'}>
                                *
                              </Typography>
                            )}
                            {question?.isShowQuestionDesc && question?.questionDescriptionArabic && (
                              <Typography
                                variant="body1"
                                fontStyle="italic"
                                mb={1}
                                sx={{
                                  textAlign: 'right',
                                  fontSize: '10px',
                                }}
                              >
                                {question?.questionDescriptionArabic}
                              </Typography>
                            )}
                          </Typography>
                          <Select
                            size="small"
                            id={question.id}
                            displayEmpty // Ensures the placeholder is visible when no value is selected
                            fullWidth
                            value={question?.questionAnsArabic || ''} // Ensure an empty string is set when no value is selected
                            // onChange={(e) => {
                            //     const newValue = e.target.value === question.questionAnsArabic ? '' : e.target.value;
                            //     handleDropDownChange(newValue, sectionIndex, subSectionIndex, questionIndex, "arabic");
                            // }}
                            readOnly
                            sx={{
                              direction: 'rtl', // Ensures options are displayed in RTL
                              textAlign: 'right', // Aligns placeholder and selected value to the right
                            }}
                          >
                            {/* Placeholder */}
                            <MenuItem value="" disabled>
                              اختر
                            </MenuItem>

                            {/* Dropdown Options */}
                            {question?.dropDownContent?.map((dropDown, dropDownIndex) => (
                              <MenuItem
                                key={dropDown.id}
                                value={dropDown.valueArabic}
                                sx={{
                                  direction: 'rtl',
                                  textAlign: 'right',
                                }}
                              >
                                {dropDown.valueArabic}
                              </MenuItem>
                            ))}
                          </Select>
                          {question?.subQuestionAnsArabic && (
                            <Box mt={1}>
                              <Select
                                size="small"
                                fullWidth
                                displayEmpty
                                value={question?.subQuestionAnsArabic || ''}
                                // onChange={(e) => {
                                //   // Update sub value
                                //   const newSubValue = e.target.value;
                                //   handleSubDropDownChange(newSubValue, sectionIndex, subSectionIndex, questionIndex);
                                // }}
                              >
                                <MenuItem value="" disabled>
                                  Choose sub-option
                                </MenuItem>
                                <MenuItem key={question.id} value={question?.subQuestionAnsArabic}>
                                  {question?.subQuestionAnsArabic}
                                </MenuItem>
                              </Select>
                            </Box>
                          )}
                        </>
                      </Grid>
                    )}
                  </Box>
                </Grid>
                {question?.isShowDetail && (
                  <>
                    <Grid item xs={12}>
                      <Box mt="1rem">
                        <TextField
                          value={question?.details || '-'}
                          size="small"
                          label={'Details'}
                          InputProps={{
                            readOnly: true,
                          }}
                          multiline
                          rows={2}
                          fullWidth
                          sx={{
                            direction: 'ltr',
                          }}
                        />
                      </Box>
                    </Grid>
                  </>
                )}
                {question?.isAttachBodyChart && question?.bodyCharts?.length > 0 && (
                  <>
                    <Grid item xs={12}>
                      <TitleWrapper>
                        <Typography>{'Body charts'}</Typography>
                      </TitleWrapper>
                      <Box sx={selectedChartImgsStyle}>
                        {question?.bodyCharts?.map((item, index) => (
                          <Box position="relative">
                            <img src={item} className="sImg" style={{ height: 150, width: 200 }} alt="chart" />
                          </Box>
                        ))}
                      </Box>
                    </Grid>
                  </>
                )}
              </Grid>
            )}
            {question.qType === 'Radio Button' && (
              <Grid container marginTop marginBottom spacing={1}>
                <Grid item xs={12}>
                  <Box
                    sx={{
                      mb: 1,
                      display: 'flex',
                      justifyContent: 'space-between', // English left, Arabic right
                      alignItems: 'center',
                    }}
                  >
                    {(language === 'english' || language === 'both') && (
                      <Grid item xs={language === 'both' ? 6 : 12} sx={{ marginRight: '10px' }}>
                        <>
                          {/* English Title */}
                          <Typography
                            variant="p"
                            sx={{
                              fontWeight: '500',
                              fontSize: '12px',
                              textAlign: 'left',
                              direction: 'ltr',
                            }}
                          >
                            {question?.questionTitle}
                            {question?.isRequired && (
                              <Typography component="span" color={question?.questionAns ? 'primary' : 'error'}>
                                *
                              </Typography>
                            )}
                            {question?.isShowQuestionDesc && question?.questionDescription && (
                              <Typography
                                variant="body1"
                                fontStyle="italic"
                                mb={1}
                                sx={{
                                  textAlign: 'left',
                                  fontSize: '10px',
                                }}
                              >
                                {question?.questionDescription}
                              </Typography>
                            )}
                          </Typography>
                          {/* Inputs for English and Arabic */}
                          <Box display="flex" width="100%">
                            <FormControl
                              component="fieldset"
                              required={question?.isRequired}
                              sx={{ textAlign: 'left' }}
                            >
                              <RadioGroup
                              // row={question?.alignmentRdoOrChbx === 'horizontal'}
                              >
                                <Grid container spacing={1}>
                                  {question?.radioBtnContent?.map(
                                    (radio, radioIndex) =>
                                      radio?.isAdd && (
                                        <Grid
                                          item
                                          xs={
                                            alignment === 'columns'
                                              ? 12 / columns // Multi-column layout
                                              : alignment === 'vertical'
                                                ? 12 // Full width for vertical
                                                : 'auto' // Inline for horizontal
                                          }
                                          key={radioIndex}
                                        >
                                          <FormControlLabel
                                            key={radio.id}
                                            control={
                                              <Radio
                                                sx={{ pointerEvents: 'none', paddingTop: '2px', alignItems: 'start' }}
                                                inputProps={{
                                                  readOnly: true,
                                                }}
                                                value={radio.value}
                                                checked={question.questionAns === radio.value}
                                              />
                                            }
                                            label={radio?.value}
                                            sx={{ textAlign: 'left', alignItems: 'start' }}
                                          />
                                        </Grid>
                                      )
                                  )}
                                </Grid>
                              </RadioGroup>
                            </FormControl>
                          </Box>
                        </>
                      </Grid>
                    )}
                    {(language === 'arabic' || language === 'both') && (
                      <Grid
                        item
                        xs={language === 'both' ? 6 : 12}
                        sx={{
                          textAlign: 'right',
                          direction: 'rtl',
                        }}
                      >
                        <>
                          {/* Arabic Title */}
                          <Typography
                            variant="p"
                            sx={{
                              fontWeight: '500',
                              fontSize: '12px',
                              textAlign: 'right',
                              direction: 'rtl',
                            }}
                          >
                            {question?.questionTitleArabic || <span>&nbsp;</span>}
                            {question?.isRequired && (
                              <Typography component="span" color={question?.questionAnsArabic ? 'primary' : 'error'}>
                                *
                              </Typography>
                            )}
                            {question?.isShowQuestionDesc && question?.questionDescriptionArabic && (
                              <Typography
                                variant="body1"
                                fontStyle="italic"
                                mb={1}
                                sx={{
                                  textAlign: 'right',
                                  fontSize: '10px',
                                }}
                              >
                                {question?.questionDescriptionArabic}
                              </Typography>
                            )}
                          </Typography>
                          <Box display="flex" width="100%">
                            <FormControl
                              component="fieldset"
                              required={question?.isRequired}
                              sx={{ textAlign: 'left' }}
                            >
                              <RadioGroup
                              // row={question?.alignmentRdoOrChbx === 'horizontal'}
                              >
                                <Grid
                                  container
                                  spacing={1}
                                  sx={{
                                    textAlign: 'right',
                                    direction: 'rtl',
                                  }}
                                >
                                  {question?.radioBtnContent?.map(
                                    (radio, radioIndex) =>
                                      radio.valueArabic &&
                                      radio?.isAdd && (
                                        <Grid
                                          item
                                          xs={
                                            alignment === 'columns'
                                              ? 12 / columns // Multi-column layout
                                              : alignment === 'vertical'
                                                ? 12 // Full width for vertical
                                                : 'auto' // Inline for horizontal
                                          }
                                          key={radioIndex}
                                        >
                                          <FormControlLabel
                                            key={radio.id_ + 'arabic'}
                                            control={
                                              <Radio
                                                sx={{ paddingTop: '2px', alignItems: 'start', pointerEvents: 'none' }}
                                                value={radio.valueArabic}
                                                checked={question.questionAnsArabic === radio.valueArabic}
                                                inputProps={{
                                                  readOnly: true,
                                                }}
                                              />
                                            }
                                            label={radio?.valueArabic}
                                            sx={{
                                              textAlign: 'right',
                                              direction: 'rtl',
                                              marginRight: '-11px',
                                              marginLeft: '16px',
                                              alignItems: 'start',
                                            }}
                                          />
                                        </Grid>
                                      )
                                  )}
                                </Grid>
                              </RadioGroup>
                            </FormControl>
                          </Box>
                        </>
                      </Grid>
                    )}
                  </Box>
                </Grid>
                {question?.isShowDetail && (
                  <>
                    <Grid item xs={12}>
                      <Box mt="1rem">
                        <TextField
                          value={question?.details || ' '}
                          size="small"
                          label={'Details'}
                          InputProps={{
                            readOnly: true,
                          }}
                          multiline
                          rows={2}
                          fullWidth
                          sx={{
                            direction: 'ltr',
                          }}
                        />
                      </Box>
                    </Grid>
                  </>
                )}
                {question?.isAttachBodyChart && question?.bodyCharts?.length > 0 && (
                  <>
                    <Grid item xs={12}>
                      <TitleWrapper>
                        <Typography>{'Body charts'}</Typography>
                      </TitleWrapper>
                      <Box sx={selectedChartImgsStyle}>
                        {question?.bodyCharts?.map((item, index) => (
                          <Box position="relative">
                            <img src={item} className="sImg" style={{ height: 150, width: 200 }} alt="chart" />
                          </Box>
                        ))}
                      </Box>
                    </Grid>
                  </>
                )}
              </Grid>
            )}
            {question.qType === 'Checkboxes' && (
              <Grid container marginTop marginBottom spacing={1}>
                <Grid item xs={12}>
                  <Box
                    sx={{
                      mb: 1,
                      display: 'flex',
                      justifyContent: 'space-between', // English left, Arabic right
                      alignItems: 'center',
                    }}
                  >
                    {(language === 'english' || language === 'both') && (
                      <Grid item xs={language === 'both' ? 6 : 12} sx={{ marginRight: '10px' }}>
                        <>
                          {/* English Title */}
                          <Typography
                            variant="p"
                            sx={{
                              fontWeight: '500',
                              fontSize: '12px',
                              textAlign: 'left',
                              direction: 'ltr',
                            }}
                          >
                            {question?.questionTitle}
                            {question?.isRequired && (
                              <Typography component="span" color={question?.questionAns ? 'primary' : 'error'}>
                                *
                              </Typography>
                            )}
                            {question?.isShowQuestionDesc && question?.questionDescription && (
                              <Typography
                                variant="body1"
                                fontStyle="italic"
                                mb={1}
                                sx={{
                                  textAlign: 'left',
                                  fontSize: '10px',
                                }}
                              >
                                {question?.questionDescription}
                              </Typography>
                            )}
                          </Typography>
                          {/* Inputs for English and Arabic */}
                          <Box display="flex" width="100%">
                            <FormControl
                              component="fieldset"
                              required={question?.isRequired}
                              sx={{ textAlign: 'left' }}
                            >
                              <FormGroup
                                // row={question?.alignmentRdoOrChbx === 'horizontal'}
                                sx={{ textAlign: 'left' }}
                              >
                                <Grid container spacing={1}>
                                  {question?.checkBoxContent?.map(
                                    (checkbox, checkboxIndex) =>
                                      checkbox?.value &&
                                      checkbox?.isAdd && (
                                        <Grid
                                          item
                                          xs={
                                            alignment === 'columns'
                                              ? 12 / columns // Multi-column layout
                                              : alignment === 'vertical'
                                                ? 12 // Full width for vertical
                                                : 'auto' // Inline for horizontal
                                          }
                                          key={checkboxIndex}
                                        >
                                          <FormControlLabel
                                            key={`${sectionIndex}-${subSectionIndex}-${questionIndex}-${checkboxIndex}`}
                                            control={
                                              <Checkbox
                                                sx={{ paddingTop: '2px', alignItems: 'start', pointerEvents: 'none' }}
                                                checked={checkbox?.valueAns || false} // Ensure unique binding
                                                inputProps={{
                                                  readOnly: true,
                                                }}
                                              />
                                            }
                                            label={checkbox?.value}
                                            sx={{ textAlign: 'left', alignItems: 'start' }}
                                          />
                                        </Grid>
                                      )
                                  )}
                                </Grid>
                              </FormGroup>
                            </FormControl>
                          </Box>
                        </>
                      </Grid>
                    )}
                    {(language === 'arabic' || language === 'both') && (
                      <Grid
                        item
                        xs={language === 'both' ? 6 : 12}
                        sx={{
                          textAlign: 'right',
                          direction: 'rtl',
                        }}
                      >
                        <>
                          {/* Arabic Title */}
                          <Typography
                            variant="p"
                            sx={{
                              fontWeight: '500',
                              fontSize: '12px',
                              textAlign: 'right',
                              direction: 'rtl',
                            }}
                          >
                            {question?.questionTitleArabic}
                            {question?.isRequired && (
                              <Typography component="span" color={question?.questionAns ? 'primary' : 'error'}>
                                *
                              </Typography>
                            )}
                            {question?.isShowQuestionDesc && question?.questionDescriptionArabic && (
                              <Typography
                                variant="body1"
                                fontStyle="italic"
                                mb={1}
                                sx={{
                                  textAlign: 'right',
                                  fontSize: '10px',
                                }}
                              >
                                {question?.questionDescriptionArabic}
                              </Typography>
                            )}
                          </Typography>
                          <Box display="flex" width="100%">
                            <FormControl
                              component="fieldset"
                              required={question?.isRequired}
                              sx={{ textAlign: 'left' }}
                            >
                              <FormGroup
                                // row={question?.alignmentRdoOrChbx === 'horizontal'}
                                sx={{ textAlign: 'left' }}
                              >
                                <Grid
                                  container
                                  spacing={1}
                                  sx={{
                                    textAlign: 'right',
                                    direction: 'rtl',
                                  }}
                                >
                                  {question?.checkBoxContent?.map(
                                    (checkbox, checkboxIndex) =>
                                      checkbox?.valueArabic &&
                                      checkbox?.isAdd && (
                                        <Grid
                                          item
                                          xs={
                                            alignment === 'columns'
                                              ? 12 / columns // Multi-column layout
                                              : alignment === 'vertical'
                                                ? 12 // Full width for vertical
                                                : 'auto' // Inline for horizontal
                                          }
                                          key={checkboxIndex}
                                        >
                                          <FormControlLabel
                                            key={`${sectionIndex}-${subSectionIndex}-${questionIndex}-${checkboxIndex}-arabic`}
                                            control={
                                              <Checkbox
                                                sx={{ paddingTop: '2px', alignItems: 'start', pointerEvents: 'none' }}
                                                checked={checkbox?.valueAnsArabic || false} // Ensure unique binding
                                                inputProps={{
                                                  readOnly: true,
                                                }}
                                              />
                                            }
                                            label={checkbox?.valueArabic}
                                            sx={{
                                              alignItems: 'start',
                                              extAlign: 'right',
                                              direction: 'rtl',
                                              marginRight: '-11px',
                                              marginLeft: '16px',
                                            }}
                                          />
                                        </Grid>
                                      )
                                  )}
                                </Grid>
                              </FormGroup>
                            </FormControl>
                          </Box>
                        </>
                      </Grid>
                    )}
                  </Box>
                </Grid>

                {question?.isShowDetail && (
                  <>
                    <Grid item xs={12}>
                      <Box mt="1rem">
                        <TextField
                          value={question?.details || ' '}
                          size="small"
                          label={'Details'}
                          InputProps={{
                            readOnly: true,
                          }}
                          multiline
                          rows={2}
                          fullWidth
                          sx={{
                            direction: 'ltr',
                          }}
                        />
                      </Box>
                    </Grid>
                  </>
                )}
                {question?.isAttachBodyChart && question?.bodyCharts?.length > 0 && (
                  <>
                    <Grid item xs={12}>
                      <TitleWrapper>
                        <Typography>{'Body charts'}</Typography>
                      </TitleWrapper>
                      <Box sx={selectedChartImgsStyle}>
                        {question?.bodyCharts?.map((item, index) => (
                          <Box position="relative">
                            <img src={item} className="sImg" style={{ height: 150, width: 200 }} alt="chart" />
                          </Box>
                        ))}
                      </Box>
                    </Grid>
                  </>
                )}
              </Grid>
            )}
            {question.qType === 'Star Rating' && (
              <Grid container marginTop marginBottom spacing={1}>
                <Grid item xs={12}>
                  <Box
                    sx={{
                      mb: 1,
                      display: 'flex',
                      justifyContent: 'space-between', // English left, Arabic right
                      alignItems: 'center',
                    }}
                  >
                    {(language === 'english' || language === 'both') && (
                      <Grid item xs={language === 'both' ? 6 : 12} sx={{ marginRight: '10px' }}>
                        {/* Question Titles */}
                        <>
                          {/* English Title */}
                          <Typography
                            variant="p"
                            sx={{
                              fontWeight: '500',
                              fontSize: '12px',
                              textAlign: 'left',
                              direction: 'ltr',
                            }}
                          >
                            {question?.questionTitle}
                            {question?.isRequired && (
                              <Typography component="span" color={question?.questionAns ? 'primary' : 'error'}>
                                *
                              </Typography>
                            )}
                            {question?.isShowQuestionDesc && question?.questionDescription && (
                              <Typography
                                variant="body1"
                                fontStyle="italic"
                                mb={1}
                                sx={{
                                  textAlign: 'left',
                                  fontSize: '10px',
                                }}
                              >
                                {question?.questionDescription}
                              </Typography>
                            )}
                          </Typography>
                          {/* Inputs for English and Arabic */}
                          {/* <Box>
                            <StyledRating
                              value={question?.questionAns || 0}
                              initialValue={question?.questionAns || 0}
                              readonly
                              // onClick={(newValue) => {
                              //   handleStarRatingChange(newValue, sectionIndex, subSectionIndex, questionIndex, question, "english");
                              // }}
                              name="customized-color"
                            />
                          </Box> */}
                          <StarRatingPrint value={question?.questionAns || 0} />
                        </>
                      </Grid>
                    )}
                    {(language === 'arabic' || language === 'both') && (
                      <Grid
                        item
                        xs={language === 'both' ? 6 : 12}
                        sx={{
                          textAlign: 'right',
                          direction: 'rtl',
                        }}
                      >
                        <>
                          {/* Arabic Title */}
                          <Typography
                            variant="p"
                            sx={{
                              fontWeight: '500',
                              fontSize: '12px',
                              textAlign: 'right',
                              direction: 'rtl',
                            }}
                          >
                            {question?.questionTitleArabic || <span>&nbsp;</span>}
                            {question?.isRequired && (
                              <Typography component="span" color={question?.questionAnsArabic ? 'primary' : 'error'}>
                                *
                              </Typography>
                            )}
                            {question?.isShowQuestionDesc && question?.questionDescriptionArabic && (
                              <Typography
                                variant="body1"
                                fontStyle="italic"
                                mb={1}
                                sx={{
                                  textAlign: 'right',
                                  fontSize: '10px',
                                }}
                              >
                                {question?.questionDescriptionArabic}
                              </Typography>
                            )}
                          </Typography>

                          {/* <Box>
                            <StyledRating
                              value={question?.questionAnsArabic || 0}
                              initialValue={question?.questionAnsArabic || 0}
                              readonly
                              // onClick={(newValue) => {
                              //   handleStarRatingChange(newValue, sectionIndex, subSectionIndex, questionIndex, question, "arabic");
                              // }}
                              name="customized-color"
                            />
                          </Box> */}
                          <StarRatingPrint value={question?.questionAnsArabic || 0} />
                        </>
                      </Grid>
                    )}
                  </Box>
                </Grid>
              </Grid>
            )}
            {/* && userSignaturePrint */}
            {question.qType === 'Signature' && (
              <Grid container marginTop marginBottom spacing={1}>
                <Grid item xs={12}>
                  <Box
                    sx={{
                      mb: 1,
                      display: 'flex',
                      justifyContent: 'space-between', // English left, Arabic right
                      alignItems: 'center',
                    }}
                  >
                    {(language === 'english' || language === 'both') && (
                      <Grid item xs={language === 'both' ? 6 : 12} sx={{ marginRight: '10px' }}>
                        {/* Question Titles */}
                        <>
                          {/* English Title */}
                          <Typography
                            variant="p"
                            sx={{
                              fontWeight: '500',
                              fontSize: '12px',
                              textAlign: 'left',
                              direction: 'ltr',
                            }}
                          >
                            {question?.questionTitle}
                            {question?.isRequired && (
                              <Typography component="span" color={question?.questionAns ? 'primary' : 'error'}>
                                *
                              </Typography>
                            )}
                            {/* {question.signatureType === 'Draw' && (
                                          <IconButton onClick={() => clearSignature(sectionIndex, subSectionIndex, questionIndex,"english")}>
                                            <RefreshIcon />
                                          </IconButton>
                                        )} */}
                            {question?.isShowQuestionDesc && question?.questionDescription && (
                              <Typography
                                variant="body1"
                                fontStyle="italic"
                                mb={1}
                                sx={{
                                  textAlign: 'left',
                                  fontSize: '10px',
                                }}
                              >
                                {question?.questionDescription}
                              </Typography>
                            )}
                          </Typography>
                        </>
                      </Grid>
                    )}
                    {(language === 'arabic' || language === 'both') && (
                      <Grid
                        item
                        xs={language === 'both' ? 6 : 12}
                        sx={{
                          textAlign: 'right',
                          direction: 'rtl',
                        }}
                      >
                        <>
                          {/* Arabic Title */}
                          <Typography
                            variant="p"
                            sx={{
                              fontWeight: '500',
                              fontSize: '12px',
                              textAlign: 'right',
                              direction: 'rtl',
                            }}
                          >
                            {question?.questionTitleArabic}
                            {question?.isRequired && (
                              <Typography component="span" color={question?.questionAns ? 'primary' : 'error'}>
                                *
                              </Typography>
                            )}
                            {question?.isShowQuestionDesc && question?.questionDescriptionArabic && (
                              <Typography
                                variant="body1"
                                fontStyle="italic"
                                mb={1}
                                sx={{
                                  textAlign: 'right',
                                  fontSize: '10px',
                                }}
                              >
                                {question?.questionDescriptionArabic}
                              </Typography>
                            )}
                          </Typography>
                          {/* {question.signatureType === 'Draw' && (
                                      <IconButton onClick={() => clearSignature(sectionIndex, subSectionIndex, questionIndex,"english")}>
                                        <RefreshIcon />
                                      </IconButton>
                                    )} */}
                        </>
                      </Grid>
                    )}
                  </Box>
                </Grid>
                <Grid item xs={12} display="flex" justifyContent="center">
                  {question.signatureType === 'Type' ? (
                    <TextField
                      name=""
                      label=""
                      error={question?.isRequired && Boolean(question?.questionAns)}
                      value={question?.questionAns || ''}
                      size="small"
                      fullWidth
                      // onChange={(e) => {
                      //   handleAnswer(e.target.value, index);
                      // }}
                      // onChange={(e) => {
                      //   handleAnswer(e.target.value, sectionIndex, subSectionIndex, questionIndex,"english");
                      // }}
                    />
                  ) : (
                    question?.questionAns && (
                      <div
                        style={{
                          borderRadius: '5px',
                          border: '1px solid #4fb6bb',
                        }}
                      >
                        <img src={question?.questionAns} alt="Signature" width="250" height="200" />
                      </div>
                    )
                  )}
                </Grid>
              </Grid>
            )}
            {question.qType === 'Terms and Conditions' && (
              <Grid container marginTop marginBottom spacing={1}>
                <Grid item xs={12}>
                  <Box
                    sx={{
                      mb: 1,
                      display: 'flex',
                      justifyContent: 'space-between', // English left, Arabic right
                      alignItems: 'stretch', // Stretch both columns to the same height
                    }}
                  >
                    {/* English Section */}
                    {(language === 'english' || language === 'both') && (
                      <Grid
                        item
                        xs={language === 'both' ? 6 : 12}
                        sx={{
                          marginRight: '10px',
                          display: 'flex',
                          flexDirection: 'column',
                        }}
                      >
                        {/* Question Titles */}
                        {/* <Typography
                          variant="p"
                          sx={{
                            fontWeight: '500',
                            fontSize: '12px',
                            textAlign: 'left',
                            direction: 'ltr',
                          }}
                        >
                          {question?.questionTitle}
                          {question?.isRequired && (
                            <Typography component="span" color={question?.questionAns ? 'primary' : 'error'}>
                              *
                            </Typography>
                          )}
                          {question?.isShowQuestionDesc && question?.questionDescriptionArabic && (
                            <Typography
                              variant="body1"
                              fontStyle="italic"
                              mb={1}
                              sx={{
                                textAlign: 'left',
                                fontSize: '10px',
                              }}
                            >
                              {question?.questionDescriptionArabic}
                            </Typography>
                          )}
                        </Typography> */}

                        <FormControlLabel
                          control={
                            <Checkbox
                              checked={question?.questionAns || false}
                              sx={{
                                pointerEvents: 'none',
                              }}
                              inputProps={{
                                readOnly: true,
                              }}
                              size="small"
                            />
                          }
                          label={
                            <Typography variant="p" mt={1} fontSize={16} fontWeight="500" color="primary">
                              {question?.questionTitle}
                              {question?.isRequired && (
                                <Typography component={'span'} color={question?.questionAns ? 'primary' : 'error'}>
                                  *
                                </Typography>
                              )}
                              {question.isShowQuestionDesc && (
                                <Typography
                                  variant="body1"
                                  fontStyle={'italic'}
                                  mb={1}
                                  sx={{ textAlign: 'left', fontSize: '10px' }}
                                >
                                  {question?.questionDescription}
                                </Typography>
                              )}
                            </Typography>
                          }
                        />

                        {/* Terms and Conditions */}
                        {question.termsAndConditions && (
                          <Box
                            sx={{
                              flex: 1, // Ensures the height stretches with the sibling column
                              padding: '8px',
                              border: '1px solid #ddd',
                              borderRadius: '4px',
                              marginTop: '8px',
                              background: bgColour ? '#f9f9f9' : '#ffffff',
                              overflow: 'auto', // Scroll if content overflows
                            }}
                          >
                            <Typography
                              variant="body2"
                              dangerouslySetInnerHTML={{
                                __html: question?.termsAndConditions,
                              }}
                            />
                          </Box>
                        )}
                      </Grid>
                    )}

                    {/* Arabic Section */}
                    {(language === 'arabic' || language === 'both') && (
                      <Grid
                        item
                        xs={language === 'both' ? 6 : 12}
                        sx={{
                          textAlign: 'right',
                          direction: 'rtl',
                          display: 'flex',
                          flexDirection: 'column',
                        }}
                      >
                        {/* Question Titles */}
                        {/* <Typography
                          variant="p"
                          sx={{
                            fontWeight: '500',
                            fontSize: '12px',
                            textAlign: 'right',
                            direction: 'rtl',
                          }}
                        >
                          {question?.questionTitleArabic || ''}
                          {question?.isRequired && (
                            <Typography component="span" color={question?.questionAnsArabic ? 'primary' : 'error'}>
                              *
                            </Typography>
                          )}
                          {question?.isShowQuestionDesc && question?.questionDescriptionArabic && (
                            <Typography
                              variant="body1"
                              fontStyle="italic"
                              mb={1}
                              sx={{
                                textAlign: 'right',
                                fontSize: '10px',
                              }}
                            >
                              {question?.questionDescriptionArabic}
                            </Typography>
                          )}
                        </Typography> */}

                        <FormControlLabel
                          control={
                            <Checkbox
                              checked={question?.questionAnsArabic || false}
                              size="small"
                              sx={{
                                pointerEvents: 'none',
                              }}
                              inputProps={{
                                readOnly: true,
                              }}
                            />
                          }
                          label={
                            <Typography variant="p" fontSize={16} fontWeight="500" color="primary">
                              {question?.questionTitleArabic}
                              {question?.isRequired && (
                                <Typography
                                  component={'span'}
                                  color={question?.questionAnsArabic ? 'primary' : 'error'}
                                >
                                  *
                                </Typography>
                              )}
                              {question.isShowQuestionDesc && (
                                <Typography
                                  variant="body1"
                                  fontStyle={'italic'}
                                  mb={1}
                                  sx={{ textAlign: 'left', fontSize: '10px' }}
                                >
                                  {question?.questionDescriptionArabic}
                                </Typography>
                              )}
                            </Typography>
                          }
                          sx={{ textAlign: 'right', direction: 'rtl', marginRight: '-11px', marginLeft: '16px' }}
                        />

                        {/* Terms and Conditions Arabic */}
                        {question.termsAndConditionsArabic && (
                          <Box
                            sx={{
                              flex: 1, // Ensures the height stretches with the sibling column
                              padding: '8px',
                              border: '1px solid #ddd',
                              borderRadius: '4px',
                              marginTop: '8px',
                              background: bgColour ? '#f9f9f9' : '#ffffff',
                              overflow: 'auto', // Scroll if content overflows
                            }}
                          >
                            <Typography
                              variant="body2"
                              dangerouslySetInnerHTML={{
                                __html: question?.termsAndConditionsArabic,
                              }}
                              sx={{
                                textAlign: 'right',
                                direction: 'rtl',
                              }}
                            />
                          </Box>
                        )}
                      </Grid>
                    )}
                  </Box>
                </Grid>
              </Grid>
            )}
            {question.qType === 'Select Matrix' && (
              <Grid container marginTop marginBottom spacing={1}>
                <Grid item xs={12}>
                  <Box
                    sx={{
                      mb: 1,
                      display: 'flex',
                      justifyContent: 'space-between', // English left, Arabic right
                      alignItems: 'center',
                    }}
                  >
                    {(language === 'english' || language === 'both') && (
                      <Grid item xs={language === 'both' ? 6 : 12} sx={{ marginRight: '10px' }}>
                        {/* Question Titles */}
                        {language !== 'arabic' && (
                          <>
                            {/* English Title */}
                            <Typography
                              variant="p"
                              sx={{
                                fontWeight: '500',
                                fontSize: '12px',
                                textAlign: 'left',
                                direction: 'ltr',
                              }}
                            >
                              {question?.questionTitle}
                              {question?.isRequired && (
                                <Typography component="span" color={question?.questionAns ? 'primary' : 'error'}>
                                  *
                                </Typography>
                              )}
                              {question?.isShowQuestionDesc && question?.questionDescription && (
                                <Typography
                                  variant="body1"
                                  fontStyle="italic"
                                  mb={1}
                                  sx={{
                                    textAlign: 'left',
                                    fontSize: '10px',
                                  }}
                                >
                                  {question?.questionDescription}
                                </Typography>
                              )}
                            </Typography>
                          </>
                        )}
                      </Grid>
                    )}
                    {(language === 'arabic' || language === 'both') && (
                      <Grid
                        item
                        xs={language === 'both' ? 6 : 12}
                        sx={{
                          textAlign: 'right',
                          direction: 'rtl',
                        }}
                      >
                        {language !== 'english' && (
                          <>
                            {/* Arabic Title */}
                            <Typography
                              variant="p"
                              sx={{
                                fontWeight: '500',
                                fontSize: '12px',
                                textAlign: 'right',
                                direction: 'rtl',
                              }}
                            >
                              {question?.questionTitleArabic || <span>&nbsp;</span>}
                              {question?.isRequired && (
                                <Typography component="span" color={question?.questionAns ? 'primary' : 'error'}>
                                  *
                                </Typography>
                              )}
                              {question?.isShowQuestionDesc && question?.questionDescriptionArabic && (
                                <Typography
                                  variant="body1"
                                  fontStyle="italic"
                                  mb={1}
                                  sx={{
                                    textAlign: 'right',
                                    fontSize: '10px',
                                  }}
                                >
                                  {question?.questionDescriptionArabic}
                                </Typography>
                              )}
                            </Typography>
                          </>
                        )}
                      </Grid>
                    )}
                  </Box>
                </Grid>
                <Grid item xs={12} display="flex" justifyContent="center">
                  <Box display="flex" width="100%">
                    <TableContainer component={Paper}>
                      <Table style={tableStyles}>
                        <TableHead>
                          <TableRow>
                            <TableCell style={cellStyles}>
                              {question.matrixType === 'text' ? (
                                <Typography
                                  component="p"
                                  sx={{
                                    whiteSpace: 'pre-wrap',
                                    wordBreak: 'break-word',
                                    textAlign: 'left',
                                    padding: '4px',
                                  }}
                                >
                                  {question?.matrixFirstRowName || ''}
                                </Typography>
                              ) : (
                                ''
                              )}
                            </TableCell>
                            {question?.matrixColumnsArr &&
                              question?.matrixColumnsArr.map((col, colIndex) => (
                                <TableCell key={colIndex} style={cellStyles} sx={{ textAlign: 'center' }}>
                                  <Typography
                                    component="p"
                                    sx={{
                                      whiteSpace: 'pre-wrap',
                                      wordBreak: 'break-word',
                                      textAlign: 'left',
                                      padding: '4px',
                                    }}
                                  >
                                    {col}
                                  </Typography>
                                </TableCell>
                              ))}
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {question?.matrixRowsArr &&
                            question?.matrixRowsArr.map((row) => (
                              <TableRow key={row.id}>
                                <TableCell style={cellStyles}>
                                  <Typography
                                    component="p"
                                    sx={{
                                      whiteSpace: 'pre-wrap',
                                      wordBreak: 'break-word',
                                      textAlign: 'left',
                                      padding: '4px',
                                    }}
                                  >
                                    {row.name}
                                  </Typography>
                                </TableCell>
                                {row.columns.map((col, colIndex) => (
                                  <TableCell key={colIndex} style={cellStyles}>
                                    <Box
                                      sx={{
                                        width: '100%',
                                        display: 'flex',
                                        justifyContent: question.matrixType === 'text' ? 'left' : 'center',
                                      }}
                                    >
                                      {question.matrixType === 'text' ? (
                                        <Typography
                                          component="p"
                                          sx={{
                                            whiteSpace: 'pre-wrap',
                                            wordBreak: 'break-word',
                                            textAlign: 'left',
                                            padding: '4px',
                                          }}
                                        >
                                          {col}
                                        </Typography>
                                      ) : (
                                        <Checkbox checked={col} />
                                      )}
                                    </Box>
                                  </TableCell>
                                ))}
                              </TableRow>
                            ))}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  </Box>
                </Grid>
              </Grid>
            )}
            {question.qType === 'Single-Line Input' && (
              <Grid container marginTop marginBottom spacing={1}>
                <Grid item xs={12}>
                  {/* Question Titles (Outside the Box) */}
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between', // English left, Arabic right
                      alignItems: 'flex-start', // Align titles to the top
                      gap: '10px', // Add gap between titles
                      mb: 1, // Margin below titles
                    }}
                  >
                    {(language === 'english' || language === 'both') && (
                      <Box sx={{ flex: language === 'both' ? 1 : 1 }}>
                        {/* English Title */}
                        <Typography
                          variant="p"
                          sx={{
                            fontWeight: '500',
                            fontSize: '12px',
                            textAlign: 'left',
                            direction: 'ltr',
                          }}
                        >
                          {question?.questionTitle}
                          {question?.isRequired && (
                            <Typography
                              component="span"
                              color={question?.questionAns !== '<p><br></p>' ? 'primary' : 'error'}
                            >
                              *
                            </Typography>
                          )}
                          {question?.isShowQuestionDesc && question?.questionDescription && (
                            <Typography
                              variant="body1"
                              fontStyle="italic"
                              mb={1}
                              sx={{
                                textAlign: 'left',
                                fontSize: '10px',
                              }}
                            >
                              {question?.questionDescription}
                            </Typography>
                          )}
                        </Typography>
                      </Box>
                    )}
                  </Box>

                  {/* Boxes for Long Text (Same Height) */}
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'stretch', // Ensure both boxes stretch to the same height
                      gap: '10px', // Add gap between the boxes
                    }}
                  >
                    {(language === 'english' || language === 'both') && (
                      <Box
                        sx={{
                          flex: language === 'both' ? 1 : 1, // Equal width for both boxes
                          background: bgColour ? '#f9f9f9' : '#ffffff',
                          border: '1px solid #ddd',
                          borderRadius: '4px',
                          padding: '8px',
                          height: 'auto', // Height adjusts to content
                          minHeight: '100%', // Ensure it stretches to match the taller box
                        }}
                      >
                        {/* Input for English */}
                        <Box
                          dangerouslySetInnerHTML={{ __html: question.questionAns || '-' }}
                          sx={{
                            direction: 'ltr',
                            overflow: 'auto',
                          }}
                        />
                      </Box>
                    )}
                  </Box>
                </Grid>
              </Grid>
            )}
            {question.qType === 'Yes/No (Boolean)' && (
              <Grid container marginTop marginBottom spacing={1}>
                <Grid item xs={12}>
                  <Box
                    sx={{
                      mb: 1,
                      display: 'flex',
                      justifyContent: 'space-between', // English left, Arabic right
                      alignItems: 'center',
                    }}
                  >
                    {(language === 'english' || language === 'both') && (
                      <Grid item xs={language === 'both' ? 6 : 12} sx={{ marginRight: '10px' }}>
                        <>
                          {/* English Title */}
                          <Typography
                            variant="p"
                            sx={{
                              fontWeight: '500',
                              fontSize: '12px',
                              textAlign: 'left',
                              direction: 'ltr',
                            }}
                          >
                            {question?.questionTitle}
                            {question?.isRequired && (
                              <Typography component="span" color={question?.questionAns ? 'primary' : 'error'}>
                                *
                              </Typography>
                            )}
                            {question?.isShowQuestionDesc && question?.questionDescription && (
                              <Typography
                                variant="body1"
                                fontStyle="italic"
                                mb={1}
                                sx={{
                                  textAlign: 'left',
                                  fontSize: '10px',
                                }}
                              >
                                {question?.questionDescription}
                              </Typography>
                            )}
                          </Typography>

                          <Box
                            display="flex"
                            width="100%"
                            border="1px solid #ccc"
                            borderRadius="4px"
                            overflow="hidden"
                            sx={{
                              backgroundColor: '#fff',
                            }}
                          >
                            {/* Yes Button */}
                            <Box
                              flex={1}
                              display="flex"
                              alignItems="center"
                              justifyContent="flex-start"
                              sx={{
                                backgroundColor: question.questionAns === true ? '#f0f2f5' : 'white',
                                color: question.questionAns === true ? '#1976d2' : 'inherit',
                                borderRight: '1px solid #ccc',
                                padding: '7px',
                                cursor: 'pointer',
                              }}
                            >
                              <Radio
                                checked={question.questionAns === true}
                                value="yes"
                                color="primary"
                                size="small"
                                sx={{ pointerEvents: 'none', padding: 0, marginRight: '5px' }}
                              />
                              <Typography fontWeight="bold">Yes</Typography>
                            </Box>

                            {/* No Button */}
                            <Box
                              flex={1}
                              display="flex"
                              alignItems="center"
                              justifyContent="flex-start"
                              sx={{
                                backgroundColor: question.questionAns === false ? '#f0f2f5' : 'white',
                                color: question.questionAns === false ? '#1976d2' : 'inherit',
                                padding: '7px',
                                cursor: 'pointer',
                              }}
                            >
                              <Radio
                                checked={question.questionAns === false}
                                value="no"
                                color="primary"
                                size="small"
                                sx={{ pointerEvents: 'none', padding: 0, marginRight: '5px' }}
                              />
                              <Typography>No</Typography>
                            </Box>
                          </Box>
                        </>
                      </Grid>
                    )}
                  </Box>
                </Grid>
              </Grid>
            )}
            {question.qType === 'Scale Rating' && (
              <>
                <Grid container marginTop marginBottom spacing={1}>
                  <Grid item xs={12}>
                    <Box
                      sx={{
                        mb: 1,
                        display: 'flex',
                        justifyContent: 'space-between', // English left, Arabic right
                        alignItems: 'center',
                      }}
                    >
                      {(language === 'english' || language === 'both') && (
                        <Grid item xs={language === 'both' ? 6 : 12} sx={{ marginRight: '10px' }}>
                          {/* Question Titles */}
                          {language !== 'arabic' && (
                            <>
                              {/* English Title */}
                              <Typography
                                variant="p"
                                sx={{
                                  fontWeight: '500',
                                  fontSize: '12px',
                                  textAlign: 'left',
                                  direction: 'ltr',
                                  color: '#000',
                                }}
                              >
                                {question?.questionTitle}
                                {question?.isRequired && (
                                  <Typography component="span" color={question?.questionAns ? 'primary' : 'error'}>
                                    *
                                  </Typography>
                                )}
                                {question?.isShowQuestionDesc && question?.questionDescription && (
                                  <Typography
                                    variant="body1"
                                    fontStyle="italic"
                                    mb={1}
                                    sx={{
                                      textAlign: 'left',
                                      fontSize: '10px',
                                    }}
                                  >
                                    {question?.questionDescription}
                                  </Typography>
                                )}
                              </Typography>
                            </>
                          )}
                        </Grid>
                      )}
                      {(language === 'arabic' || language === 'both') && (
                        <Grid
                          item
                          xs={language === 'both' ? 6 : 12}
                          sx={{
                            textAlign: 'right',
                            direction: 'rtl',
                          }}
                        >
                          {language !== 'english' && (
                            <>
                              {/* Arabic Title */}
                              <Typography
                                variant="p"
                                sx={{
                                  fontWeight: '500',
                                  fontSize: '12px',
                                  textAlign: 'right',
                                  direction: 'rtl',
                                }}
                              >
                                {question?.questionTitleArabic}
                                {question?.isRequired && (
                                  <Typography component="span" color={question?.questionAns ? 'primary' : 'error'}>
                                    *
                                  </Typography>
                                )}
                                {question?.isShowQuestionDesc && question?.questionDescriptionArabic && (
                                  <Typography
                                    variant="body1"
                                    fontStyle="italic"
                                    mb={1}
                                    sx={{
                                      textAlign: 'right',
                                      fontSize: '10px',
                                    }}
                                  >
                                    {question?.questionDescriptionArabic}
                                  </Typography>
                                )}
                              </Typography>
                            </>
                          )}
                        </Grid>
                      )}
                    </Box>
                  </Grid>
                  <Grid item xs={12} display="flex" justifyContent="center">
                    <Box display="flex" alignItems="center" justifyContent="center" mb={2} flexWrap="wrap">
                      <Typography variant="caption" color="textSecondary" sx={{ mr: 1 }}>
                        {question?.scaleRating?.lowestText}
                      </Typography>

                      {range.map((value) => (
                        <CircleBox
                          key={value + 1}
                          selected={question.questionAns === value}
                          // onClick={() => {
                          //   const newValue = value === question.questionAns ? '' : value;
                          //   // handleScaleRatingChange(newValue, sectionIndex, subSectionIndex, questionIndex, "english");
                          // }}
                        >
                          {value}
                        </CircleBox>
                      ))}

                      <Typography variant="caption" color="textSecondary" sx={{ ml: 1 }}>
                        {question?.scaleRating?.highestText}
                      </Typography>
                    </Box>
                  </Grid>
                </Grid>
                <Box sx={sectionStyle}></Box>
              </>
            )}
          </>
        )}
      </React.Fragment>
    );
  };

  const StarRatingPrint = ({ value, maxStars = 5 }) => {
    return (
      <Box sx={{ display: 'flex', gap: '2px', alignItems: 'center' }}>
        {[...Array(maxStars)].map((_, index) => (
          <svg
            key={index}
            width="25"
            height="25"
            viewBox="0 0 24 24"
            fill={index < value ? '#ff6d75' : '#ddd'} // Filled stars vs empty
            stroke="#ff6d75"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ printColorAdjust: 'exact', WebkitPrintColorAdjust: 'exact' }}
          >
            <polygon points="12 2 15 9 22 9 17 14 18 21 12 17 6 21 7 14 2 9 9 9"></polygon>
          </svg>
        ))}
      </Box>
    );
  };

  console.log(sectionContent, 'section');
  console.log(templateData, 'templateData');

  return (
    <Box component="form" sx={formStyle}>
      {sectionContent && renderSections(sectionContent, language)}
    </Box>
  );
}

export default DynamicFieldPrint;

const formStyle = { marginTop: '20px' };

export const CustomDPWrapper = styled(Box)(({ theme, color, isTable }) => ({
  position: 'relative !important',
  input: { fontSize: '12px !important' },
  '.custom-date-picker-label': {
    position: 'absolute !important',
    top: '8px !important',
    left: '0px !important',
    transition: 'all 0.2s ease-out !important',
    pointerEvents: 'none !important',
    color: `${color || theme.palette.primary.main} !important`,
    fontWeight: theme.typography.fontWeightBold,
    zIndex: '998 !important',
    background: 'white !important',
    paddingLeft: '5px !important',
    paddingRight: '5px !important',
  },
  '.custom-date-picker-label.focused': {
    transform: 'translateY(-20px) scale(0.75) !important',
  },
  '.custom-date-picker': {
    border: '1px solid #d1d5db !important',
    borderRadius: '8px !important',
    padding: '10px !important',
    transition: 'border-color 0.2s ease-out !important',
    paddingRight: isTable ? '0px !important' : '30px !important',
  },
  '.custom-date-picker:focus': { outline: 'none !important' },
  '.react-datepicker-wrapper': { width: '100% !important' },
  '.react-datepicker__input-container input': {
    padding: isTable ? '0px !important' : '8px 12px !important',
    fontSize: '14px !important',
    borderRadius: '8px !important',
    border: isTable ? '0px !important' : '1px solid #dcdcdc !important',
    outline: 'none !important',
    width: '100% !important',
    height: '2.5rem !important',
  },
  '.react-datepicker__portal': {
    position: 'fixed !important',
    zIndex: '9999 !important',
  },
  '.react-datepicker': { fontFamily: "'Roboto', sans-serif !important" },
  '.react-datepicker__header': {
    backgroundColor: theme.palette.primary.main || '#4fb6bb !important',
    borderBottom: 'none !important',
    borderTopLeftRadius: '4px !important',
    borderTopRightRadius: '4px !important',
    paddingTop: '8px !important',
  },
  '.react-datepicker__current-month,\n.react-datepicker-time__header': {
    display: 'none',
    fontSize: '16px !important',
    color: theme.palette.common.white || '#fff !important',
    marginTop: '5px !important',
    marginBottom: '5px !important',
  },
  // '.react-datepicker__navigation': { top: '10px !important' },
  '.react-datepicker__day-name,\n.react-datepicker__time-name': {
    fontSize: '14px !important',
    color: theme.palette.common.white || '#fff !important',
  },
  '.react-datepicker__day': {
    fontSize: '14px !important',
    color: '#000 !important',
  },
  '.react-datepicker__day--disabled,\n.react-datepicker__month-text--disabled,\n.react-datepicker__quarter-text--disabled,\n.react-datepicker__year-text--disabled':
    {
      color: '#ccc !important',
    },
  '.react-datepicker__day--today': {
    backgroundColor: theme.palette.primary.main || '#4fb6bb !important',
  },
  '.react-datepicker__day--selected': {
    backgroundColor: theme.palette.primary.main || '#4fb6bb !important',
    color: theme.palette.common.white || '#fff !important',
  },
  '.react-datepicker__day--keyboard-selected': {
    backgroundColor: theme.palette.primary.main || '#4fb6bb !important',
    color: theme.palette.common.white || '#fff !important',
  },
  ".react-datepicker-popper[data-placement^='bottom'] .react-datepicker__triangle": {
    fill: theme.palette.primary.main || '#4fb6bb !important',
    color: theme.palette.primary.main || '#4fb6bb !important',
  },
  '.react-datepicker-popper': { zIndex: '9999 !important' },
  '.react-datepicker-popper .react-datepicker__triangle': {
    stroke: '#aeaeae !important',
  },
  '.react-datepicker__year-read-view--down-arrow,\n.react-datepicker__month-read-view--down-arrow,\n.react-datepicker__month-year-read-view--down-arrow,\n.react-datepicker__navigation-icon::before':
    {
      borderColor: '#fff !important',
    },
  '.react-datepicker__input-container .react-datepicker__calendar-icon': {
    right: '0 !important',
    color: '#b0b0b0 !important',
  },
  '.date-picker-icon': {
    position: 'absolute !important',
    top: '50% !important',
    right: '3px !important',
    transform: 'translateY(-50%) !important',
    zIndex: '100 !important',
  },
  '.date-picker-icon .MuiSvgIcon-root': { fontSize: '1.2rem !important' },
  '.react-datepicker__close-icon': {
    left: theme.direction === 'rtl' ? `0 !important` : '',
    right: theme.direction === 'ltr' ? `0 !important` : '',
  },
  '.react-datepicker__close-icon::after': {
    backgroundColor: '#ffffff !important',
    color: '#000 !important',
    fontSize: '1rem !important',
    width: '27px !important',
    height: '25px !important',
  },
}));

const selectedChartImgsStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-start',
  flexWrap: 'wrap',
  '.sImg': {
    width: '10rem',
    height: '8rem',
    border: '1px dashed gray',
    padding: '5px',
    margin: '5px',
    borderRadius: '5px',
    cursor: 'pointer',
  },
  '.deleteicon': {
    position: 'absolute',
    right: '6px',
    top: '6px',
    zIndex: '10',
  },
};

const sectionStyle = {
  border: '1px solid rgba(145, 158, 171, 0.24)',
  margin: '10px 0px',
};

const CircleBox = styled(Box)(({ selected }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  minWidth: 40,
  height: 40,
  borderRadius: '50%',
  margin: '0 5px',
  backgroundColor: selected ? '#4fb6bb' : '#fff',
  color: selected ? '#fff' : '#000',
  border: selected ? '1px solid #4fb6bb' : '1px solid #ccc',
  boxShadow: selected ? '0 0 0 4px rgba(41, 121, 255, 0.3)' : 'none',
  transition: 'all 0.3s ease',
  cursor: 'pointer',
  '&:hover': {
    backgroundColor: '#4fb6bb',
    borderColor: '#4fb6bb',
    color: '#fff',
  },
}));
