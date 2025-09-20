// import { HtmlEditor, Toolbar, Item } from "devextreme-react";
import { ImageUpload, MediaResizing } from "devextreme-react/cjs/html-editor";

import { HtmlEditor, Toolbar } from "devextreme-react/html-editor";
import { Item } from "devextreme-react/html-editor"; 



const HtmlEditorDX = ({ templateDataMarkup, handleEditorChange, height = "200px" }) => {
// console.log(templateDataMarkup,"====templateDataMarkup");

  return (
    <HtmlEditor
      height={height}
      value={templateDataMarkup}  
      onValueChanged={(e) => handleEditorChange(e.value)} // Ensure correct value is passed
    >
      <MediaResizing enabled={true} />
      <ImageUpload fileUploadMode="base64" />
      <Toolbar multiline={true}>
        <Item name="undo" />
        <Item name="redo" />
        <Item name="separator" />
        <Item name="size" acceptedValues={sizeValues} options={fontSizeOptions} />
        <Item name="font" acceptedValues={fontValues} options={fontFamilyOptions} />
        <Item name="separator" />
        <Item name="bold" />
        <Item name="italic" />
        <Item name="strike" />
        <Item name="underline" />
        <Item name="separator" />
        <Item name="alignLeft" />
        <Item name="alignCenter" />
        <Item name="alignRight" />
        <Item name="alignJustify" />
        <Item name="separator" />
        <Item name="orderedList" />
        <Item name="bulletList" />
        <Item name="separator" />
        <Item name="header" acceptedValues={headerValues} options={headerOptions} />
        <Item name="separator" />
        <Item name="color" />
        <Item name="background" />
        <Item name="separator" />
        <Item name="link" />
        <Item name="image" />
        <Item name="separator" />
        <Item name="clear" />
        <Item name="codeBlock" />
        <Item name="blockquote" />
        <Item name="separator" />
        <Item name="insertTable" />
        <Item name="deleteTable" />
        <Item name="insertRowAbove" />
        <Item name="insertRowBelow" />
        <Item name="deleteRow" />
        <Item name="insertColumnLeft" />
        <Item name="insertColumnRight" />
        <Item name="deleteColumn" />
      </Toolbar>
    </HtmlEditor>
  );
};

export default HtmlEditorDX;

// Font and Header Options
const sizeValues = ["8pt", "10pt", "12pt", "14pt", "18pt", "24pt", "36pt"];
const fontValues = ["Arial", "Courier New", "Georgia", "Impact", "Lucida Console", "Tahoma", "Times New Roman", "Verdana"];
const headerValues = [false, 1, 2, 3, 4, 5];

const fontSizeOptions = { inputAttr: { "aria-label": "Font size" } };
const fontFamilyOptions = { inputAttr: { "aria-label": "Font family" } };
const headerOptions = { inputAttr: { "aria-label": "Headers" } };
