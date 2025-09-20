import React, { useEffect, useState } from 'react';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import { useDispatch } from 'react-redux';
import { setOpenCalandlyInstructionModal, setOpenIntegrationModal } from '../redux/modalSlice';
import { Box, Grid, IconButton } from '@mui/material';
import CloseIcon from "@mui/icons-material/Close";
import Image1 from "../assets/images/icons/Image1.png"
import Image2 from "../assets/images/icons/image2.png"
import Image3 from "../assets/images/icons/image3.png"
import Image4 from "../assets/images/icons/image4.png"
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import { useRef } from 'react';


function CalandlyInstruction({ open }) {



    const dispatch = useDispatch()
    const textRef = useRef(null);

    const ContacthandleCloseCalandlyInstruction = () => {
        dispatch(setOpenCalandlyInstructionModal(false))
        dispatch(setOpenIntegrationModal(true))

    };

    const hanldeCopyText = () => {
        const redirectURL = textRef.current.innerText;  
        navigator.clipboard.writeText(redirectURL).then(() => {
        }).catch((err) => {
          console.error('Failed to copy text: ', err);
        });
    }


    return (
        <>
            <Dialog
                open={open}
                onClose={ContacthandleCloseCalandlyInstruction}
                aria-labelledby="alert-dialog-title"
                aria-describedby="alert-dialog-description"
                className="custom-modal"
            // sx={{ "& .MuiDialog-paper": { width: "50%" } }}
            >
                <Box className="d-flex align-items-center justify-content-between modal-head">
                    <Box className="clearfix">
                        <DialogTitle>{"Calendly Integration"}</DialogTitle>
                    </Box>
                    <Button onClick={ContacthandleCloseCalandlyInstruction} autoFocus>
                        <CloseIcon />
                    </Button>
                </Box>

                <DialogContent className=' white-box '>

                    <Box sx={{ flexGrow: 1 }} >
                        <Grid container spacing={2}>

                            <Box className='mt-3'>
                                <h6 className='step-text'>1. Visit <a href="#" onClick={() =>{
                                    window.open('https://developer.calendly.com/' , '_blank')
                                }}>https://developer.calendly.com/</a> </h6>
                                <h6 className="step-text">2. Log in with your Calendly account.</h6>
                                <h6 className="step-text">3. Click on "Create New App."</h6>
                                <img src={Image1} alt="Create New App" className='setup-image' />
                                <h6 className="step-text mt-2">4. Enter an app name; you can use "DocuSoft."</h6>
                                <h6 className="step-text mt-2">5. Select "Web" for Kind of app.</h6>
                                <h6 className="step-text mt-2">6. Select "Sandbox" for Environment type.</h6>
                                <h6 className="step-text mt-2">7. Add this Redirect URI for Redirect URI </h6>
                                <p style={{ marginBottom: '10px', marginLeft: '20px', marginTop: '-10px' }}>
                                    <span ref={textRef} id="redirectURlSaveInstruction"> https://docuengager.com/user/redirect-calandly </span> <IconButton onClick={hanldeCopyText}>
                                        <ContentCopyIcon />
                                    </IconButton>
                                </p>
                                <img src={Image2} alt="Create New App" className='setup-image' />
                                <h6 className="step-text mt-2">8. You will now be provided a Client ID, Client Secret, and Webhook Signing Key.</h6>
                                <img src={Image3} alt="Create New App" className='setup-image' />
                                <h6 className="step-text mt-2">9. Copy the Client ID and Client Secret and enter them into the Calendly settings form on Docusoft.</h6>
                                <img src={Image3} alt="Create New App" className="setup-image" />
                                <h6 className="step-text mt-2">10. Click on "Validate Key"</h6>
                                <h6 className="step-text">11. You may be asked to sign in to your Calendly account.</h6>
                                <h6 className="step-text">12. Once this is complete, you can choose to display all your Calendly events on Docusoft or just a specific one.</h6>
                                <h6 className="step-text">13. Set up your preferred Calendly event and press "Save."</h6>
                                <h6 className="step-text">14. Done! Your clients can now book Calendly appointments from the client portal.</h6>
                            </Box>

                        </Grid>
                    </Box>

                </DialogContent>
            </Dialog>
        </>
    )
}

export default CalandlyInstruction