import ArticleIcon from '@mui/icons-material/Article';
import GroupIcon from '@mui/icons-material/Group';
import MarkAsUnreadIcon from '@mui/icons-material/MarkAsUnread';
import NotInterestedIcon from '@mui/icons-material/NotInterested';
import SignalCellularAltIcon from '@mui/icons-material/SignalCellularAlt';
import StayCurrentPortraitIcon from '@mui/icons-material/StayCurrentPortrait';
import { Box, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import { dsdesktopwebservice } from '../../redux/AxiosInstance';

const agrno = localStorage.getItem("agrno");
const Email = localStorage.getItem("Email");
const password = localStorage.getItem("password");
const folderId = localStorage.getItem("FolderId");

function ClientOverview({ originatorNo,allContactList }) {

    const [taskInProgress, setTaskInProgress] = useState([]);

    const [noStarted, setNoStarted] = useState([]);

    const [totalContacts, setTotalContacts] = useState(0);

    const [totalDocuments, setTotalDocuments] = useState(0);

    const [lastActivityDate, setLastActivityDate] = useState("");

    const Json_CRM_GetOutlookTask = async () => {
        let obj = {
            agrno: agrno,
            Email: Email,
            password: password
        };
        try {
            const res = await dsdesktopwebservice.post("/Json_CRM_GetOutlookTask", obj);
            if(res.data && res.data.d){
                let json = JSON.parse(res.data.d);
                let details = json.Table
                console.log("Json_CRM_GetOutlookTask", details);
                setTaskInProgress(details.filter((el) => el.mstatus == "In Progress"));
                setNoStarted(details.filter((el) => el.mstatus == "Not Started"));
                Json_GetAllContactsByClientID();
            }
        } catch (err) {
            console.log("Error while calling Json_CRM_GetOutlookTask", err);
        }
    }

    const Json_GetAllContactsByClientID = async () => {
        let obj = {
            agrno: agrno,
            Email: Email,
            password: password,
            ProjectID: folderId,
            ClientID: originatorNo
        };
        try {
            const res = await dsdesktopwebservice.post("/Json_GetAllContactsByClientID", obj);
            if(res.data && res.data.d){
                let json = JSON.parse(res.data.d);
                let details = json.Table
                // console.log("Json_GetAllContactsByClientID", details);
                setTotalContacts(details.length);
                Json_ExplorerSearchDoc();
            }
        } catch (err) {
            console.log("Error while calling Json_GetAllContactsByClientID", err);
        }
    }

    const Json_ExplorerSearchDoc = async () => {
        let obj = {
            agrno: agrno,
            Email: Email,
            password: password,
            ProjectId: folderId,
            ClientId: originatorNo,
            sectionId: "-1"
        };
        try {
            const res = await dsdesktopwebservice.post("/Json_ExplorerSearchDoc", obj);
            if(res.data && res.data.d){
                let json = JSON.parse(res.data.d);
                // let details = json.Table
                let tbl6 = json.Table6;
                if (tbl6) {
                    // console.log("Json_ExplorerSearchDoc", tbl6);
                    setTotalDocuments(tbl6.length);
                }
            }
        } catch (err) {
            console.log("Error while calling Json_ExplorerSearchDoc", err);
        }
    }

    useEffect(() => {
        Json_CRM_GetOutlookTask();
        let today = new Date();
        let dd = String(today.getDate()).padStart(2, '0');
        let mm = String(today.getMonth() + 1).padStart(2, '0'); //January is 0!
        let yyyy = today.getFullYear();

        today = dd + '/' + mm + '/' + yyyy;
        setLastActivityDate(today);
    }, []);

    return (
        <Box className="col-xl-6 col-lg-6 col-md-12">

            <Typography variant="body1" className='mb-2 semibold font-18'>
                Overview
            </Typography>

            <Box className="row">
                <Box className="col-xl-4 col-lg-6 col-md-6 main-dashboard-box">
                    <Box className="dashboard-box d-flex align-items-top">
                        <div className="flex-shrink-0">
                            <GroupIcon className="mt-1" sx={{ color: '#4780FF' }} />
                        </div>
                        <div className="flex-grow-1 ms-2">
                            <Typography variant="h6" className="font-18" >
                                Last Activity on
                            </Typography>
                            <Typography variant="body1" gutterBottom>
                                {lastActivityDate}
                            </Typography>
                        </div>
                    </Box>
                </Box>

                <Box className="col-xl-4 col-lg-6 col-md-6 main-dashboard-box">
                    <Box className="dashboard-box d-flex align-items-top">
                        <div className="flex-shrink-0">
                            <ArticleIcon className="mt-1" sx={{ color: '#4780FF' }} />
                        </div>
                        <div className="flex-grow-1 ms-2">
                            <Typography variant="h6" className="font-18" >
                                Total Document
                            </Typography>
                            <Typography variant="body1" gutterBottom>
                                {totalDocuments}
                            </Typography>
                        </div>
                    </Box>
                </Box>

                <Box className="col-xl-4 col-lg-6 col-md-6 main-dashboard-box">
                    <Box className="dashboard-box d-flex align-items-top">
                        <div className="flex-shrink-0">
                            <StayCurrentPortraitIcon className="mt-1" sx={{ color: '#4780FF' }} />
                        </div>
                        <div className="flex-grow-1 ms-2">
                            <Typography variant="h6" className="font-18" >
                                Total Contacts
                            </Typography>
                            <Typography variant="body1" gutterBottom>
                                {allContactList.length}
                            </Typography>
                        </div>
                    </Box>
                </Box>

                <Box className="col-xl-4 col-lg-6 col-md-6 main-dashboard-box">
                    <Box className="dashboard-box d-flex align-items-top">
                        <div className="flex-shrink-0">
                            <SignalCellularAltIcon className="mt-1" sx={{ color: '#4780FF' }} />
                        </div>
                        <div className="flex-grow-1 ms-2">
                            <Typography variant="h6" className="font-18" >
                                Task In Progress
                            </Typography>
                            <Typography variant="body1" gutterBottom>
                                {taskInProgress.length}
                            </Typography>
                        </div>
                    </Box>
                </Box>

                <Box className="col-xl-4 col-lg-6 col-md-6 main-dashboard-box">
                    <Box className="dashboard-box d-flex align-items-top">
                        <div className="flex-shrink-0">
                            <NotInterestedIcon className="mt-1"  sx={{ color: '#4780FF' }} />
                        </div>
                        <div className="flex-grow-1 ms-2">
                            <Typography variant="h6"  className="font-18">
                                Not Started
                            </Typography>
                            <Typography variant="body1" gutterBottom>
                                {noStarted.length}
                            </Typography>
                        </div>
                    </Box>
                </Box>



                <Box className="col-xl-4 col-lg-6 col-md-6 main-dashboard-box">
                    <Box className="dashboard-box d-flex align-items-top">
                        <div className="flex-shrink-0">
                            <MarkAsUnreadIcon className="mt-1" sx={{ color: '#4780FF' }} />
                        </div>
                        <div className="flex-grow-1 ms-2">
                            <Typography variant="h6" className="font-18" >
                                Messages Sent
                            </Typography>
                            <Typography variant="body1" gutterBottom>
                                200
                            </Typography>
                        </div>
                    </Box>
                </Box>

            </Box>
        </Box>
    )
}

export default ClientOverview
