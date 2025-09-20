import React, { useEffect, useState } from 'react';
import { Box, Button } from '@mui/material';
import VerifiedIcon from '@mui/icons-material/Verified';
import DrawIcon from '@mui/icons-material/Draw';

import SimpleFileUpload from './SimpleFileUpload';

const RequestDocTypeComponent = ({
    data,
    handleChangeSelectFileSignature,
    handleChangeSelectFileUploadForm,
    handleChangeSelectFileUploadFormRquest,
    selectedFile,
    selectedFileForm,
    selectedFileFormReuest,
    addSignature,
    addUploadForm,
    addSignatureReady
  }) => {
    const [showSignatureBox, setShowSignatureBox] = useState(false);
    const [showUploadFormBox, setShowUploadFormBox] = useState(false);
    const [showRequestFormBox, setShowRequestFormBox] = useState(false);
  
    useEffect(() => {
      if (data.SignObj) {
        setShowSignatureBox(true);
      } else if (data.formReady) {
        setShowUploadFormBox(true);
      }
      else if(data.formReq){
        setShowRequestFormBox(true);
      }
    }, [data.SignObj, data.formReady,data.formReq]);
  
    
    const handleCloseUploadFormBoxRquest = () => {
      setShowUploadFormBox(false);
    };

    const handleUploadFormRquest = (event) => {
      handleChangeSelectFileUploadFormRquest(event);
      setShowUploadFormBox(true);
    };

  
    const handleCloseUploadFormBox = () => {
      setShowUploadFormBox(false);
    };

    const handleUploadForm = (event) => {
      handleChangeSelectFileUploadForm(event);
      setShowUploadFormBox(true);
    };
  
    const handleUploadSignature = (event) => {
      handleChangeSelectFileSignature(event);
      setShowSignatureBox(true);

    };
    const handleCloseSignatureBox = () => {
      setShowSignatureBox(false);
    };
    
  
    let isType = '';
  
    try {
      if (data) {
        switch (data.RequestDocType) {
          case 0:
            isType = '';
            break;
          case 1:
            isType = (
              <Box className='d-flex justify-content-end justify-content-center'>
                {showSignatureBox ? (
                  <>
                  
                    {data.SignObj && <VerifiedIcon sx={{ color: "green" }} />}

                    <SimpleFileUpload
                      comFun={handleUploadSignature}
                      fileName={data.SignObj ? `${data.SignObj.DocName}${data.SignObj.DocExtension}` : (selectedFile ? selectedFile.name : "")}
                      accept={".pdf,.PDF"}
                      Type={"pdf"}
                      closeBtn={!data.SignObj}
                      closeBox={true}
                      closeFun={handleCloseSignatureBox}
                    />
                    <Box>
                      <Button
                        variant='contained'
                        className='btn-blue'
                        size='small'
                        startIcon={<DrawIcon />}
                        onClick={() => addSignatureReady(data)}
                      >
                        Signature
                      </Button>
                    </Box>
                  </>
                ) : (
                  <SimpleFileUpload
                    comFun={handleUploadSignature}
                    fileName={selectedFile ? selectedFile.name : ""}
                    accept={".pdf,.PDF"}
                    Type={"pdf"}
                    closeBtn={true}
                    closeBox={false}
                  />
                )}
              </Box>
            );
            break;
          case 2:
            isType = (
              <Box className='d-flex justify-content-end justify-content-center'>
                {showUploadFormBox ? (
                  <>
                    {data.formReady && <VerifiedIcon sx={{ color: "green" }} />}
                    <SimpleFileUpload
                      comFun={handleUploadForm}
                      fileName={data.formReady ? `${data.formReady.DocName}${data.formReady.DocExtension}` : (selectedFileForm ? selectedFileForm.name : "")}
                      accept={".xlsx,.xls,.doc,.docx"}
                      Type={"doc"}
                      closeBtn={!data.formReady}
                      closeBox={true}
                      closeFun={handleCloseUploadFormBox}
                    />
                  </>
                ) : (
                  <SimpleFileUpload
                    comFun={handleUploadForm}
                    fileName={selectedFileForm ? selectedFileForm.name : ""}
                    accept={".xlsx,.xls,.doc,.docx"}
                    Type={"doc"}
                    closeBtn={true}
                    closeBox={false}
                  />
                )}
              </Box>
            );
            break;
          case 3:
            isType = (
              <Box className='d-flex justify-content-end justify-content-center'>
                {showRequestFormBox ? (
                  <>
                    {data.formReq && <VerifiedIcon sx={{ color: "green" }} />}
                    <SimpleFileUpload
                      comFun={handleUploadFormRquest}
                      fileName={data.formReq ? `${data.formReq.DocName}${data.formReq.DocExtension}` : (selectedFileFormReuest ? selectedFileFormReuest.name : "")}
                      accept={""}
                      Type={"doc"}
                      closeBtn={!data.formReq}
                      closeBox={true}
                      closeFun={handleCloseUploadFormBoxRquest}
                    />
                  </>
                ) : (
                  <SimpleFileUpload
                    comFun={handleUploadFormRquest}
                    fileName={selectedFileFormReuest ? selectedFileFormReuest.name : ""}
                    accept={""}
                    Type={"doc"}
                    closeBtn={true}
                    closeBox={false}
                  />
                )}
              </Box>
            );
            break;
          default:
            isType = '';
        }
      } else {
        return '';
      }
    } catch (error) {
      console.log('RequestDocTypeComponent', error);
    }
    return isType;
  };
  export default RequestDocTypeComponent;