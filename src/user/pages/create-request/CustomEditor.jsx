import {
  Code as CodeIcon,
  FormatAlignCenter,
  FormatAlignJustify,
  FormatAlignLeft,
  FormatAlignRight,
  FormatBold,
  FormatItalic,
  FormatListBulleted,
  FormatListNumbered,
  FormatUnderlined,
  Link as LinkIcon,
  LinkOff,
  Redo,
  StrikethroughS,
  Undo,
} from "@mui/icons-material";
import {
  Box,
  FormControl,
  IconButton,
  InputLabel,
  MenuItem,
  Select
} from "@mui/material";
import html2pdf from "html2pdf.js";
import { useEffect, useState } from "react";

const CustomEditor = ({ contentRef, handleOnchange, templateDataMarkup }) => {
  const [showCode, setShowCode] = useState(false);

  const formatDoc = (cmd, value = null) => {
    document.execCommand(cmd, false, value);
  };

  const addLink = () => {
    const url = prompt("Insert URL");
    if (url) formatDoc("createLink", url);
  };

  const fileHandle = (value) => {
    const content = contentRef.current;
    const filename = document.getElementById("filename").value || "Document";

    if (value === "new") {
      content.innerHTML = "";
    } else if (value === "txt") {
      const blob = new Blob([content.innerText]);
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${filename}.txt`;
      link.click();
    } else if (value === "pdf") {
      html2pdf().from(content).save(filename);
    }
  };

  const toggleShowCode = () => {
    const content = contentRef.current;
    if (!showCode) {
      content.textContent = content.innerHTML;
    } else {
      content.innerHTML = content.textContent;
    }
    setShowCode(!showCode);
  };

  useEffect(() => {
    const content = contentRef?.current;
    if (!content) return;

    const handleInput = () => {
      if (handleOnchange) {
        handleOnchange(content.innerHTML);
      }
    };

    content.addEventListener("input", handleInput);
    return () => {
      content.removeEventListener("input", handleInput);
    };
  }, [contentRef, handleOnchange]);

  useEffect(() => {
    if (contentRef?.current && templateDataMarkup) {
      contentRef.current.innerHTML = templateDataMarkup;
    }
  }, [templateDataMarkup, contentRef]);

  return (
    <Box className="border rounded-top" p={2} pt={1}>

      <Box display="flex" flexWrap="nowrap" overflow="auto" gap={1} mb={2} pt={1}>       

        <FormControl size="small" sx={{ minWidth: 80 }}>
          <InputLabel>Format</InputLabel>
          <Select
            onChange={(e) => formatDoc("formatBlock", e.target.value)}
            label="Format"
            defaultValue=""
            sx={{
              '& .MuiSelect-select': {
                padding: '4px', 
              },
            }}
          >
            <MenuItem value="h1">H1</MenuItem>
            <MenuItem value="h2">H2</MenuItem>
            <MenuItem value="h3">H3</MenuItem>
            <MenuItem value="p">P</MenuItem>
          </Select>
        </FormControl>

        <FormControl size="small" sx={{ minWidth: 90 }}>
          <InputLabel>Font Size</InputLabel>
          <Select
            onChange={(e) => formatDoc("fontSize", e.target.value)}
            label="Font Size"
            defaultValue=""
            sx={{
              '& .MuiSelect-select': {
                padding: '4px', 
              },
            }}
          >
            <MenuItem value="1">XS</MenuItem>
            <MenuItem value="2">SM</MenuItem>
            <MenuItem value="3">RG</MenuItem>
            <MenuItem value="4">MD</MenuItem>
            <MenuItem value="5">LG</MenuItem>
            <MenuItem value="6">XL</MenuItem>
            <MenuItem value="7">BG</MenuItem>

          </Select>
        </FormControl>

        <Box display="flex" alignItems="center" gap={1}>
          <label>Color:</label>
          <input type="color" onInput={(e) => formatDoc("foreColor", e.target.value)} />
        </Box>

        <Box display="flex" alignItems="center" gap={1}>
          <label>Background:</label>
          <input type="color" onInput={(e) => formatDoc("hiliteColor", e.target.value)} />
        </Box>
        <IconButton className="pt-0" onClick={() => formatDoc("undo")}><Undo /></IconButton>
        <IconButton className="pt-0" onClick={() => formatDoc("redo")}><Redo /></IconButton>
        <IconButton className="pt-0" onClick={() => formatDoc("bold")}><FormatBold /></IconButton>
        <IconButton className="pt-0" onClick={() => formatDoc("underline")}><FormatUnderlined /></IconButton>
        <IconButton className="pt-0" onClick={() => formatDoc("italic")}><FormatItalic /></IconButton>
        <IconButton className="pt-0" onClick={() => formatDoc("strikeThrough")}><StrikethroughS /></IconButton>
        <IconButton className="pt-0" onClick={() => formatDoc("justifyLeft")}><FormatAlignLeft /></IconButton>
        <IconButton className="pt-0" onClick={() => formatDoc("justifyCenter")}><FormatAlignCenter /></IconButton>
        <IconButton className="pt-0" onClick={() => formatDoc("justifyRight")}><FormatAlignRight /></IconButton>
        <IconButton className="pt-0" onClick={() => formatDoc("justifyFull")}><FormatAlignJustify /></IconButton>
        <IconButton className="pt-0" onClick={() => formatDoc("insertOrderedList")}><FormatListNumbered /></IconButton>
        <IconButton className="pt-0" onClick={() => formatDoc("insertUnorderedList")}><FormatListBulleted /></IconButton>
        <IconButton className="pt-0" onClick={addLink}><LinkIcon /></IconButton>
        <IconButton className="pt-0" onClick={() => formatDoc("unlink")}><LinkOff /></IconButton>
        <IconButton className="pt-0" onClick={toggleShowCode}><CodeIcon color={showCode ? "primary" : "inherit"} /></IconButton>
      </Box>

      <Box
        id="content"
        ref={contentRef}
        contentEditable={true}
        spellCheck={false}
        sx={{
          minHeight: 300,
          maxHeight:400,
          border: "1px solid #ccc",
          borderRadius: 1,
          p: 2,
          overflowY: "auto",
        }}
      />
    </Box>
  );
};

export default CustomEditor;
