import CloseIcon from '@mui/icons-material/Close';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import { Box, Button, Grid } from '@mui/material';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Tab from '@mui/material/Tab';
import React from 'react';
import CustomBreadCrumbs from '../components/CustomBreadCrumbs';
import CreateCompany from './CreateCompany';
const breadcrumbItems = [
  { label: 'FileInvite', href: '/' },
  { label: 'Contacts', href: '/material-ui/getting-started/installation/' },
  { label: 'Companies' } // No href means this is the current page
];
export default function Company() {
  const [value, setValue] = React.useState('1');
  const handleChange = (event, newValue) => {
    setValue(newValue)
  };
  const [open, setOpen] = React.useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };
  return (
    <div>
      <Box className="container-fluid">
        <Box className="row">
          <Box className='col-xxl-9 m-auto'>
            <Box>
              <CustomBreadCrumbs items={breadcrumbItems} />
            </Box>

            <h2 className='title'>Companies
              |
              Directory of companies</h2>
            <Button variant="outlined" onClick={handleClickOpen}>
              Create Companies
            </Button>
            <Box sx={{ width: '100%' }}>
              <Box className='mt-2'>
                <TabContext value={value}>
                  <TabList onChange={handleChange} aria-label="lab API tabs example" className='custom-tabs mb-2'>
                    <Tab label="CONTACTS" value="1" />
                    <Tab label="COMPANIES" value="2" />

                  </TabList>

                  <TabPanel value="1" className="p-0">
                    <Box className='mt-5 well'>

                    </Box>
                  </TabPanel>

                </TabContext>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
      <Dialog
        open={open}
        onClose={handleClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        className='custom-modal'
      >
        <Box className="d-flex align-items-center justify-content-between modal-head">
          <Box className="clearfix">
            <DialogTitle>Create Company</DialogTitle>
          </Box>

          {/*  */}
          <Button onClick={handleClose} autoFocus>
            <CloseIcon />
          </Button>
        </Box>

        <DialogContent>
          <DialogContentText id="alert-dialog-description">

            <Grid container spacing={3} className="mb-">
              <CreateCompany/>
            </Grid>

          </DialogContentText>

          <DialogActions className='pt-4 px-0'>
            <Button onClick={handleClose} className='btn-red' variant="outlined">Cancel</Button>
            <Button onClick={handleClose} autoFocus variant="outlined" className='btn-blue'>
              Save
            </Button>
          </DialogActions>
        </DialogContent>

      </Dialog>
    </div>
  )
}
