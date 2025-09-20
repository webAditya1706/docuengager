import { Box, Typography } from '@mui/material'
import React, { useEffect, useState } from 'react'
import PinDropIcon from '@mui/icons-material/PinDrop';
import PhoneIcon from '@mui/icons-material/Phone';

const agrno = localStorage.getItem("agrno");
const Email = localStorage.getItem("Email");
const password = localStorage.getItem("password");
const folderId = localStorage.getItem("FolderId");

function CompanyDetails({ companyDetails, originatorNo, Cls }) {
    const [mainAddress, setMainAddress] = useState({});
   
    return (
        <Box className="col-xl-6 col-lg-6 col-md-12  border-end main-company-details">
            <Typography variant="body1" className='mb-2 semibold font-18' gutterBottom>
                Company Details
            </Typography>

            <Box className="row">
                <Box className="col-lg-4 col-md-6 col-sm-6 pe-2">
                    <Box className="company-details-box d-flex">
                        {(mainAddress && Object.keys(mainAddress).length > 0) && <Box className="flex-grow-1 ms-2">
                            <Box className="d-flex align-items-center">
                            <PinDropIcon sx={{ color: '#4780FF' }} />
                            <Typography variant="h6" className="ms-1 font-18" >
                                Address
                            </Typography>
                            </Box>

                            <Typography variant="body1" gutterBottom>
                                {mainAddress.Add1}
                            </Typography>
                        </Box>}
                    </Box>

                    <Box className="company-details-box d-flex align-items-center">
                        <Box className="flex-shrink-0 ms-2">
                            <PhoneIcon sx={{ color: '#4780FF' }} />
                        </Box>
                        <Box className="flex-grow-1 ms-1">
                            <Typography variant="h6" class = "font-18" >
                                Tel
                            </Typography>
                            <Typography variant="body1" gutterBottom>
                                {companyDetails[0]?.TelNo}
                            </Typography>
                        </Box>
                    </Box>

                </Box>

                <Box className="col-lg-8 col-md-6 col-sm-12 ps-1">
                    <Box className="row">
                        {(companyDetails && companyDetails[0]?.StatusName) && <Box className="col-xxl-4 col-lg-6 col-md-6">
                            <Box className="company-details-box">
                                <Typography variant="h6" className="font-18">
                                    Status
                                </Typography>
                                <Typography variant="body1" gutterBottom>
                                    {companyDetails[0]?.StatusName}
                                </Typography>
                            </Box>
                        </Box>}

                        {(companyDetails && companyDetails[0]?.SourceName) && <Box className="col-xxl-4 col-lg-6 col-md-6">
                            <Box className="company-details-box">
                                <Typography variant="h6" className="font-18">
                                    Source
                                </Typography>
                                <Typography variant="body1" gutterBottom>
                                    {companyDetails[0]?.SourceName}
                                </Typography>
                            </Box>
                        </Box>}

                        {(companyDetails && companyDetails[0]?.ManagerName) && <Box className="col-xxl-4 col-lg-6 col-md-6">
                            <Box className="company-details-box">
                                <Typography variant="h6" className="font-18">
                                    Manager
                                </Typography>
                                <Typography variant="body1" gutterBottom>
                                    {companyDetails[0]?.ManagerName}
                                </Typography>
                            </Box>
                        </Box>}

                        {(companyDetails && companyDetails[0]?.Email) && <Box className="col-xxl-4 col-lg-12">
                            <Box className="company-details-box">
                                <Typography variant="h6" className="font-18">
                                    Email
                                </Typography>
                                <Typography variant="body1" gutterBottom>
                                    {companyDetails[0]?.Email}
                                </Typography>
                            </Box>
                        </Box>}

                        {(companyDetails && companyDetails[0]?.BussName) && <Box className="col-xxl-8 col-lg-12">
                            <Box className="company-details-box">
                                <Typography variant="h6" className="font-18" >
                                    Business
                                </Typography>
                                <Typography variant="body1" gutterBottom>
                                    {companyDetails[0]?.BussName}
                                </Typography>
                            </Box>
                        </Box>}
                    </Box>
                </Box>


            </Box>
        </Box>
    )
}

export default CompanyDetails
