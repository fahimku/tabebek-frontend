import PropTypes from 'prop-types';
import '../../../../utils/highlight';
import ReactQuill from 'react-quill';
// material
import styled from '@emotion/styled';
//
import EditorToolbar, { formats, redoChange, undoChange } from './QuillEditorToolbar';
import { useEffect } from 'react';

// ----------------------------------------------------------------------

const RootStyle = styled('div')(({ theme, error, dirClass }) => ({
  borderRadius: '5px',
  border: `1px solid ${error ? 'red' : theme.palette.gray.contrastText}`,
  '& .ql-container.ql-snow': {
    borderColor: 'transparent',
    ...theme.typography.body1,
    fontFamily: theme.typography.fontFamily,
  },
  '& .ql-editor': {
    minHeight: 200,
    // direction: dirClass === 'ql-active' ? 'rtl' : 'ltr',
    // textAlign: dirClass === 'ql-active' ? 'right' : 'left',

    '&.ql-blank::before': {
      fontStyle: 'normal',
      color: theme.palette.gray.main,
    },
    '& pre.ql-syntax': {
      ...theme.typography.body2,
      padding: theme.spacing(2),
      borderRadius: '5px',
      backgroundColor: theme.palette.gray.main,
    },

    '& .node-variable': {
      // background: '#deeef3',
      // borderRadius: '2px',
      // color: '#006b8a',
      // display: 'inline-block',
      // lineHeight: '1.375rem',
      // textDecoration: 'inherit',
      // position: 'relative',
      // padding: '0 0.25rem',
      // userSelect: 'none',
      // '&:before': {
      //   display: 'block',
      //   background: '#deeef3',
      //   borderRadius: '2px',
      //   position: 'absolute',
      //   top: '0.125rem',
      //   right: '1px',
      //   bottom: '1px',
      //   left: '1px',
      // },
    },
  },
}));

// ----------------------------------------------------------------------

QuillEditor.propTypes = {
  id: PropTypes.string,
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  error: PropTypes.bool,
  simple: PropTypes.bool,
  sx: PropTypes.object,
};

export default function QuillEditor({
  id,
  quillId,
  dirClass,
  error,
  value,
  onChange,
  reactQuillRef,
  simple = false,
  sx,
  ...other
}) {
  // useEffect(() => {
  //   if (dirClass === 'arabic') {
  //     console.log(document.getElementsByClassName('ql-editor'));
  //     document.getElementById(dirClass).classList.add('ql-active');
  //     document.getElementsByClassName('ql-editor').addClass('ql-align-right ql-direction-rtl');
  //   }
  // }, []);
  const modules = {
    toolbar: {
      container: `#${id}`,
      handlers: {
        undo: undoChange,
        redo: redoChange,
      },
    },
    history: {
      delay: 500,
      maxStack: 100,
      userOnly: true,
    },
    syntax: true,
    clipboard: {
      matchVisual: false,
    },
  };

  return (
    <RootStyle
      // sx={{
      //   ...(error && {
      //     border: (theme) => `solid 1px ${theme.palette.error.main}`,
      //   }),
      //   ...sx,
      // }}
      error={error}
      dirClass={dirClass}
    >
      <EditorToolbar id={id} dirClass={dirClass} isSimple={simple} />
      <ReactQuill
        id={quillId}
        // ref={(el) => (reactQuillRef.current = el)}
        value={value}
        onChange={onChange}
        modules={modules}
        formats={formats}
        placeholder="Write something awesome..."
        // style={{
        //   '& .ql-editor': {
        //     textAlign: 'right',
        //     direction: 'rtl',
        //   },
        // }}
        {...other}
      />
    </RootStyle>
  );
}
