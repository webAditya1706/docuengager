import CloseIcon from "@mui/icons-material/Close";
import { Box, Button } from "@mui/material";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import { useDispatch } from "react-redux";
import EditCompany from "../pages/EditCompany";
import { EditCompanyOpenMdalReducer } from "../redux/adityaReducer";
// import CreateCompany from '../pages/CreateCompany';

export default function CompanyOpenNewModal({ open }) {
  const dispatch = useDispatch();
  const handleClose = () => {
    // dispatch(setOpenCompanyModal(false));
    dispatch(EditCompanyOpenMdalReducer());
  };
  return (
    <div>
      <Dialog
        open={open}
        onClose={handleClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        className="custom-modal modal-lg"
        fullWidth={true}
        maxWidth={"lg"}
      >
        <Box className="d-flex align-items-center justify-content-between modal-head">
          <Box className="clearfix">
            <DialogTitle>Edit Company</DialogTitle>
          </Box>

          {/*  */}
          <Button onClick={handleClose} autoFocus>
            <CloseIcon />
          </Button>
        </Box>

        <DialogContent>
          <DialogContentText id="alert-dialog-description relative">
            <EditCompany modalCloseFun={handleClose} />
          </DialogContentText>
        </DialogContent>
      </Dialog>
    </div>
  );
}
