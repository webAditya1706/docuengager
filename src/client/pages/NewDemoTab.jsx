import React, { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Button,
  Card,
  CardContent,
  Box,
  IconButton,
  Avatar,
  Chip,
  Divider,
  CardActionArea,
  Collapse,
  Checkbox,
  TextField
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';
import CommentIcon from '@mui/icons-material/Comment';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import CloseIcon from '@mui/icons-material/Close';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import { styled } from '@mui/material/styles';
import AddIcon from '@mui/icons-material/Add';


const rows = [
  { title: "Tax: Corporate tax return (Form 1120) - 2024", company: 'Docusoft pvt ltd', Date: '2023-10-01' },
  { title: "Tax: Corporate tax return (Form 1120) - 2024", company: 'Company B', Date: '2023-10-02' },
  { title: "Tax: Corporate tax return (Form 1120) - 2024", company: 'Company C', Date: '2023-10-03' },
];

const TableWithDetail = () => {
  const [selectedRow, setSelectedRow] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const [showCommentBox, setShowCommentBox] = useState(false);
  const [isShow, setIsShow] = useState(false);



  const handleRowClick = (row) => {
    setSelectedRow(row);
  };
  const VisuallyHiddenInput = styled('input')({
    clip: 'rect(0 0 0 0)',
    clipPath: 'inset(50%)',
    height: 1,
    overflow: 'hidden',
    position: 'absolute',
    bottom: 0,
    left: 0,
    whiteSpace: 'nowrap',
    width: 1,
  });

  const handleBack = () => {
    setSelectedRow(null);
  };
  const cardStyle = {
    border: "1px solid #ddd",
    borderRadius: "4px",
    padding: "10px 14px",
    // margin: "10px",
    // maxWidth: "600px",
    fontFamily: "Arial, sans-serif"
  };

  const titleStyle = {
    fontWeight: "bold"
  };

  const descStyle = {
    color: "#666",
    fontSize: "14px",
    marginTop: "4px"
  };

  const iconsStyle = {
    fontSize: "12px",
    color: "#999",
    marginTop: "5px"
  };

  const commentStyle = {
    backgroundColor: "#f0f7ff",
    padding: "8px 10px",
    borderRadius: "12px",
    marginTop: "10px",
    // display: "inline-block",
    fontSize: "14px"
  };
  const footerStyle = {
    margin: "10px",
    fontSize: "14px",
    color: "#333",
    fontFamily: "Arial, sans-serif"
  };

  return (
    <Box className='p-2'>
      {!selectedRow ? (
        <>
          <Typography variant="h4" className='mb-3 font-24 semibold'>
            Request
          </Typography>
          <Box className='d-flex align-items-center justify-content-between '>
            <Typography variant="h4" className=' font-18 semibold'>
              Open Request
            </Typography>
            <Button size='small' className='border' onClick={() => setIsShow(!isShow)}>
              <CloseIcon />
            </Button>

          </Box>
          <hr className='mt-1' />
          {isShow ? <TableContainer component={Paper}>
            <Table className='custom-table table'>
              <TableHead>
                <TableRow>
                  <TableCell>Title</TableCell>
                  <TableCell>company</TableCell>
                  <TableCell>date</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {rows.map((row) => (
                  <TableRow
                    key={row.id}
                    hover
                    sx={{ cursor: 'pointer' }}
                    onClick={() => handleRowClick(row)}
                  >
                    <TableCell>{row.title}</TableCell>
                    <TableCell>{row.company}</TableCell>
                    <TableCell>{row.Date}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer> : <Box onClick={() => handleRowClick({})}>
            <Box className='d-flex justify-content-between border p-3 mt-3 rounded-3'>
              <Box className='w-100'>
                <Box className='d-flex align-items-center justify-content-between '>
                  <Box className='semibold'>Tax: Corporate tax return (Form 1120) - 2024</Box>
                  <Box className='text-red'>27.09.2000</Box>
                </Box>
                <Box>
                  DocuSoft Inc
                </Box>
              </Box>

            </Box>

          </Box>}

          

         
        </>
      ) : (
        <>
          <Button variant="outlined" startIcon={<ArrowBackIcon />} onClick={handleBack} className='mb-2 btn-blue' >
            Back
          </Button>
          <Typography variant="h4" className='mb-3 font-22 semibold'>
            Tax: Corporate tax return (Form 1120) - 2024
          </Typography>

          <Box className='d-flex justify-content-between mb-3 w-25 mb-2'>
            <Box>
              <Box className='text-secondary font-14'>Client</Box>
              <Box>Docusoft Inc</Box>

            </Box>
            <Box>
              <Box className='text-secondary font-14'>Requested By</Box>
              <Box>Susan Nieland</Box>
            </Box>
          </Box>


          <Typography variant="h4" className='mb- font-16 semibold'>
            Extension Filed
          </Typography>
          <hr className='mt-2' />


          <Box>
            {!isOpen ? (
              <Box className='' style={cardStyle} onClick={() => setIsOpen(true)}>
                <Box className='d-flex align-items-start'>
                  <Box>
                    <Checkbox className='p-0 me-3' />
                  </Box>
                  <Box>
                    <Box className='d-flex align-items-center justify-content-between'>
                      <Box style={titleStyle}>
                        An extension has been filed for your tax return.
                      </Box>
                      <Box className='text-red font-14'>+99 days overdue</Box>
                    </Box>
                    <Box style={descStyle}>
                      We have filed for an extension of time to complete your tax return because we did not receive your information in time to complete your return by the deadline...
                    </Box>
                    <Box style={iconsStyle}>
                      <span>💬 1</span>
                      <span style={{ marginLeft: "8px" }}>📄 1</span>
                    </Box>
                    <Box style={commentStyle}>
                      <b>Linda Melder</b> We have filed for an extension of time to complete your tax return which has been accepted by the IRS
                    </Box>
                  </Box>
                </Box>
              </Box>
            ) : (
              <Paper elevation={2} className='p-3'>
                <Box className="d-flex align-items-center justify-content-between mb-1">
                  <Typography variant="subtitle1" className='text-black' fontWeight="500">
                    <Checkbox className='p-0 me-3' /> An extension has been filed for your tax return.
                  </Typography>
                  <IconButton color="dark" onClick={() => setIsOpen(false)}>
                    <CloseIcon />
                  </IconButton>

                </Box>

                <Divider className='mb-2' />

                <Typography className='text-black mb-3 font-14' variant="body2">
                  We have filed for an extension of time to complete your tax return because we did not receive your information in time to complete your return by the deadline. Mark this task complete to let us know that you've received this notice.
                </Typography>

                <Divider className='mb-2' />

                <Box className='d-flex mb-3'>
                  <Box className='d-flex align-items-start justify-content-center me-3'>
                    <img src="/static/media/user-2.6177c3eeddd7b5fece19b4c8cc960b3f.svg" width={30} alt="6177c3eeddd7b5fece19b4c8cc960b3f.svg" />
                  </Box>
                  <Box className='p-3 rounded-3 flex-1' sx={{ backgroundColor: '#e6f0ff' }}>
                    <Typography variant="body2" className='text-black font-14'>
                      <strong>Linda Melder</strong> &nbsp;
                      We have filed for an extension of time to complete your tax return which has been accepted by the IRS. You will find here a copy of the e-file confirmation for your records.
                    </Typography>
                    <Box
                      sx={{
                        mt: 1,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 1,
                        p: 1,
                        backgroundColor: '#fff',
                        borderRadius: 4,
                      }}
                    >
                      <InsertDriveFileIcon color="error" />
                      <Typography variant="body2">
                        <span>2024_DocuSoft Inc_1120 E-File Ext Confirmation.pdf</span> &nbsp;
                        <Chip label="15KB" size="small" variant="outlined" />
                      </Typography>
                    </Box>
                  </Box>
                  <Box className='d-flex ms-2 align-items-end'>
                    <Typography variant="caption" className='text-secondary d-flex nowrap'>
                      Apr 11, 8:16 PM
                    </Typography>
                  </Box>
                </Box>

                <Box className='d-flex align-items-center mb-3'>
                  <Box className='me-3'>
                    <img src="/static/media/user-2.6177c3eeddd7b5fece19b4c8cc960b3f.svg" width={30} alt="6177c3eeddd7b5fece19b4c8cc960b3f.svg" />
                  </Box>
                  <Typography className='font-14' variant="body2">
                    <strong>Susan Nieland</strong> set this task as <strong>Incomplete</strong>
                  </Typography>
                  <Typography className='text-secondary' variant="caption" sx={{ ml: 1 }}>
                    Apr 11, 8:17 PM
                  </Typography>
                </Box>

                <Divider sx={{ my: 2 }} />

                <Box sx={{ display: 'flex', gap: 2 }}>
                  <Box>
                    <img src="/static/media/user-2.6177c3eeddd7b5fece19b4c8cc960b3f.svg" width={30} alt="6177c3eeddd7b5fece19b4c8cc960b3f.svg" />
                  </Box>
                  <Box className='w-100'>
                    {!showCommentBox && (
                      <Box className='d-flex gap-1'>
                        <Button
                          variant="outlined"
                          className='btn-blue'
                          startIcon={<CommentIcon />}
                          onClick={() => setShowCommentBox(true)}
                        >
                          Comment
                        </Button>

                        <Button
                          component="label"
                          role={undefined}
                          variant="contained"
                          tabIndex={-1}
                          className='btn-blue'
                          startIcon={<CloudUploadIcon />}
                        >
                          Upload files
                          <VisuallyHiddenInput
                            type="file"
                            onChange={(event) => console.log(event.target.files)}
                            multiple
                          />
                        </Button>
                      </Box>
                    )}

                    {showCommentBox && (
                      <Box
                        sx={{
                          backgroundColor: '#fff',
                          border: '2px solid #f1f1f1',
                          borderRadius: '12px',
                          p: 2,
                          position: 'relative',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: 2,
                          width: '100%',
                        }}
                      >
                        <TextField
                          multiline
                          minRows={3}
                          placeholder="Write your comment here..."
                          variant="standard"
                          InputProps={{
                            disableUnderline: true,
                            style: { paddingLeft: 20 },
                          }}
                          sx={{ backgroundColor: 'transparent', border: 'none' }}
                        />

                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <IconButton sx={{ position: 'absolute', bottom: 16, left: 8 }}>
                            <AttachFileIcon />
                          </IconButton>

                          <Box className='d-flex gap-2 ms-auto' >
                            <Button
                              variant="text"
                              size="small"
                              className='btn-red'
                              onClick={() => setShowCommentBox(false)}
                              startIcon={<CloseIcon />}
                            >
                              Cancel
                            </Button>
                            <Button variant="contained"
                              startIcon={<AddIcon />} size="small" className='btn-blue'>
                              Add
                            </Button>
                          </Box>
                        </Box>
                      </Box>
                    )}
                  </Box>
                </Box>
              </Paper>
            )}
            <Box className="semibold " style={footerStyle}>1 Task Remaining to Complete</Box>
          </Box>
        </>
      )}

    </Box>
  );
};

export default TableWithDetail;
