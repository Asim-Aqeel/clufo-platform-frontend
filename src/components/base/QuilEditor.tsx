// src/components/QuillEditor.tsx
import React, { useEffect, useState } from "react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

interface QuillEditorProps {
  value: string;
  onChange: (content: string) => void;
  readOnly: boolean
}

const QuillEditor: React.FC<QuillEditorProps> = ({ value, onChange, readOnly }) => {
  const [editorValue, setEditorValue] = useState<string>("");

  useEffect(() => {
    setEditorValue(value || "");
  }, [value]);

  const handleChange = (content: string) => {
    setEditorValue(content);
    onChange(content);
  };

  const modules = {
    toolbar: [
      [{ header: [1, 2, false] }],
      ["bold", "italic", "underline", "strike"],
      [{ list: "ordered" }, { list: "bullet" }],
      ["link"],
      ["clean"],
    ],
  };

  return (
    <ReactQuill
      value={editorValue}
      onChange={handleChange}
      modules={modules}
      theme="snow"
      readOnly={readOnly}
    />
  );
};

export default QuillEditor;
