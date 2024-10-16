'use client';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import { Box, Card, CardContent, CardHeader } from '@mui/material';
import { useEffect, useState } from 'react';
import UploadProductContentAdapterPlugin from '../../utils/upload-adapter-ckeditor';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { getBlogSlice, updateBlogState } from '@/redux/slices/blog-slice';
import { StorageUtils } from '@/utils/storage';

const debounce = require('lodash.debounce');

export const BlogEditor = () => {
  const [initCkEditor, setInitCkEditor] = useState<boolean>(false);

  const { blog } = useAppSelector(getBlogSlice);
  const dispatch = useAppDispatch();

  useEffect(() => {
    setInitCkEditor(true);
  }, []);

  const onChangeEditor = debounce(function (_event, editor) {
    let content = editor.getData();
    const reg = new RegExp(`${StorageUtils.blogImagesDir}/`, 'g');
    content = content.replace(reg, '');
    dispatch(
      updateBlogState({
        content: content,
        summary: content.substring(0, 200),
        imageListPath: [],
      })
    );
  }, 1000);

  const data = blog?.content;

  return (
    <Card sx={{ mt: 2 }}>
      <CardHeader
        subheader='This content will automatically be saved after every 1 second of change'
        title='Present blog content'
      />
      <CardContent sx={{ pt: 0 }}>
        <Box sx={{ m: -1.5 }}>
          {initCkEditor && (
            <CKEditor
              config={{
                placeholder: 'Enter blog content...',
                extraPlugins: [UploadProductContentAdapterPlugin],
              }}
              editor={ClassicEditor}
              data={data}
              onReady={(_editor) => {
                // You can store the "editor" and use when it is needed.
                console.log('Editor is ready to use!');
              }}
              onChange={onChangeEditor}
              // config={{ initialData: "<p>Hello from CKEditor&nbsp;5!</p>" }}
              // onBlur={(event, editor) => {
              //   console.log("Blur.", editor)
              // }}
              // onFocus={(event, editor) => {
              //   console.log("Focus.", editor)
              // }}
            />
          )}
        </Box>
      </CardContent>
      {/* <Divider />
      <CardActions sx={{ justifyContent: "flex-end" }}>
        <Button type="submit" variant="contained">
          Lưu lại
        </Button>
      </CardActions> */}
    </Card>
  );
};
