import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Menu,
  IconButton,
  Typography,
  Box,
  FormControl,
  InputLabel,
  Select,
} from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import DataGrid, {
  Column,
  FilterRow,
  HeaderFilter,
  SearchPanel,
  Paging,
  Pager,
  Toolbar,
  Item,
} from "devextreme-react/data-grid";
import "devextreme/dist/css/dx.light.css";
import { ad_Json_GetUserItemDetailsByCCodeByPubUser_action } from "../../redux/dev_aditya_action";
import { useDispatch, useSelector } from "react-redux";
import { MenuItem, ListItemIcon } from "@mui/material";
import CustomLoader from "../../components/CustomLoader";
import DownloadIcon from "@mui/icons-material/Download";
import PreviewIcon from "@mui/icons-material/Preview";
import doc from "../../../src/assets/images/files-icon/doc.png";
import xls from "../../../src/assets/images/files-icon/xls.png";
import csv from "../../../src/assets/images/files-icon/csv.png";
import rtf from "../../../src/assets/images/files-icon/rtf.png";
import pdf from "../../../src/assets/images/files-icon/pdf.png";
import { AccountancyMydocusoftURL } from "../../redux/AxiosInstance";
const ActionColumn = ({ doc, onDownload }) => {
  const [menuAnchor, setMenuAnchor] = useState(null);

  const Json_SearchDocById = async (ItemId) => {
    const payload = {
      Email: localStorage.getItem("EmailClient"),
      password: localStorage.getItem("passwordClient"),
      agrno: localStorage.getItem("accIdClient"),
      ItemId: ItemId,
    };

    try {
      const response = await axios.post(
        `${AccountancyMydocusoftURL}/Json_SearchDocByIdForPubUer`,
        payload
      );

      const res = JSON.parse(response?.data?.d)["Table1"];
      if (res && res.length > 0) {
        const docData = res[0];
        const previewURL = `https://mydocusoft.com/viewer.html?GuidG=${docData.Guid
          }&srtAgreement=${localStorage.getItem("accIdClient")}&strItemId=${docData["Registration No."]
          }&filetype=${docData.Type}&ViewerToken=${localStorage.getItem(
            "ViewerToken"
          )}&IsApp=${""}&PortalID=${""}`;

        window.open(previewURL, "_blank");
      }
    } catch (error) {
      console.error("Error fetching document details:", error);
    }
  };

  const handleMenuClick = (event) => {
    setMenuAnchor(event.currentTarget);
  };

  const handleMenuClose = () => {
    setMenuAnchor(null);
  };

  const handlePreview = () => {
    Json_SearchDocById(doc.PItemId);
    handleMenuClose();
  };

  const handleDownload = () => {
    onDownload(doc);
    handleMenuClose();
  };

  return (
    <>
      <IconButton className="" onClick={handleMenuClick}>
        <MoreVertIcon className="" />
      </IconButton>

      <Menu
        className="custom-dropdown"
        anchorEl={menuAnchor}
        open={Boolean(menuAnchor)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={handlePreview}>
          <ListItemIcon>
            <PreviewIcon fontSize="small" />
          </ListItemIcon>
          Preview Document
        </MenuItem>
        <MenuItem onClick={handleDownload}>
          <ListItemIcon>
            <DownloadIcon fontSize="small" />
          </ListItemIcon>
          Download
        </MenuItem>
      </Menu>
    </>
  );
};

const MyDocuments = () => {
  const { rtk_getAllDocumentsPubUser } = useSelector((state) => state.aditya);
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);
  const [noData, setNoData] = useState(false);
  const [viewerToken, setViewerToken] = useState(
    localStorage.getItem("ViewerToken") || ""
  );
  const { UdfNameId } = useSelector((state) => state.ak);
  const [selectedCompany, setSelectedCompany] = useState(UdfNameId[0]);

  useEffect(() => {
    if (UdfNameId && UdfNameId.length > 0) {
      setSelectedCompany(UdfNameId[0]);
      localStorage.setItem('selectedoriginator', JSON.stringify(UdfNameId[0]));
    }
  }, [UdfNameId]);

  useEffect(() => {
    if (!viewerToken) {
      Json_getViewerToken();
    }
  }, []);

  const Json_getViewerToken = async () => {
    const payload = {
      Email: localStorage.getItem("EmailClient"),
      password: localStorage.getItem("passwordClient"),
      agrno: localStorage.getItem("accIdClient"),
    };

    try {
      const response = await axios.post(
        `${AccountancyMydocusoftURL}/Json_getViewerTokenByPubUser`,
        payload
      );
      const token = response?.data?.d;
      setViewerToken(token);
      localStorage.setItem("ViewerToken", token);
    } catch (error) {
      console.error("Error fetching viewer token:", error);
    }
  };

  useEffect(() => {
    setLoading(true);
    dispatch(ad_Json_GetUserItemDetailsByCCodeByPubUser_action())
      .then((response) => {
        if (!response || response.length === 0) {
          setNoData(true);
        } else {
          setNoData(false);
        }
      })
      .catch((error) => {
        console.error("Error fetching documents:", error);
        setNoData(true);
      })
      .finally(() => setLoading(false));
  }, [dispatch]);

  const Json_GetItemBase64DataByIdByPubUser = async (doc) => {
    const { PItemId, Description, Type } = doc;

    const payload = {
      Email: localStorage.getItem("EmailClient"),
      password: localStorage.getItem("passwordClient"),
      agrno: localStorage.getItem("accIdClient"),
      ItemId: PItemId,
    };

    try {
      const response = await axios.post(
        `${AccountancyMydocusoftURL}/Json_GetItemBase64DataByIdByPubUser`,
        payload
      );
      let base64 = await JSON.parse(response?.data?.d);
      if (base64) {
        downloadBase64File(base64, `${Description}.${Type}`, getMimeType(Type));
      }
    } catch (error) {
      console.log(error, "Error in Json_GetItemBase64DataByIdByPubUser");
    }
  };

  const downloadBase64File = (base64Data, fileName, mimeType) => {
    const byteCharacters = atob(base64Data);
    const byteNumbers = new Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);
    const blob = new Blob([byteArray], { type: mimeType });

    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getMimeType = (extension) => {
    const mimeTypes = {
      pdf: "application/pdf",
      xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      xls: "application/vnd.ms-excel",
      docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      doc: "application/msword",
      txt: "text/plain",
      csv: "text/csv",
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      zip: "application/zip",
    };
    return mimeTypes[extension.toLowerCase()] || "application/octet-stream";
  };
  const handleSelectChange = (event) => {
    const selectedCompanyName = event.target.value;
    const selectedCompany = UdfNameId.find(
      (company) => company["Company Name"] === selectedCompanyName
    );
    setSelectedCompany(selectedCompany);

    localStorage.setItem("selectedoriginator", JSON.stringify(selectedCompany));
    setLoading(true);

    dispatch(
      ad_Json_GetUserItemDetailsByCCodeByPubUser_action(selectedCompany?.OriginatorNo)
    )
      .then((response) => {
        if (!response || response.length === 0) {
          setNoData(true);
        } else {
          setNoData(false);
        }
      })
      .catch((error) => {
        console.error("Error fetching documents:", error);
        setNoData(true);
      })
      .finally(() => setLoading(false));
  };

  return (
    <>
      {loading ? (
        <CustomLoader />
      ) : noData ? (
        <DataGrid
          dataSource={[]}
          keyExpr="PItemId"
          showBorders={true}
          allowColumnReordering={true}
          rowAlternationEnabled={true}
          allowColumnResizing={true}
          columnAutoWidth={true}
          allowEllipsis={true}
          className="mt-2 dx-widget  table-responsive custom-max-height table-grid custom-table"
        >
          <Toolbar>
            <Item name="searchPanel" />
            <Item location="before">
              <Box display="flex" alignItems="center" mt={1}>
                <FormControl size="small" sx={{ minWidth: 200 }}>
                  <Select
                    value={selectedCompany && selectedCompany['Company Name']}
                    onChange={handleSelectChange}
                    variant="standard"
                  >
                    {UdfNameId?.map((originator, index) => (
                      <MenuItem key={index} value={originator["Company Name"]}>
                        {originator["Company Name"]}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Box>
            </Item>
          </Toolbar>
          <SearchPanel visible={true} width={250} placeholder="Search..." />
          <FilterRow visible={true} />
          <HeaderFilter visible={true} />
          <Paging defaultPageSize={10} />
          <Pager
            showPageSizeSelector={true}
            allowedPageSizes={[5, 10, 20]}
            showInfo={true}
          />
          <Column
            dataField="Type"
            caption="Type"
            cellRender={({ data }) => {
              const fileIcons = {
                pdf: pdf,
                xlsx: xls,
                xls: xls,
                docx: doc,
                doc: doc,
                txt: rtf,
                csv: csv,
              };

              return (
                <Box display="flex" alignItems="center">
                  {fileIcons[data.Type.toLowerCase()] && (
                    <img
                      src={fileIcons[data.Type.toLowerCase()]}
                      alt={data.Type}
                      style={{ width: 14, height: 14, marginRight: 6 }}
                    />
                  )}
                  <Typography variant="body2">{data.Type}</Typography>
                </Box>
              );
            }}
          />

          <Column dataField="Description" caption="Description" />
          <Column dataField="Section" caption="Section" />
          <Column dataField="Client" caption="Client Name" />
          <Column dataField="ReceivedBy" caption="Manager" />
          <Column
            dataField="Received Date"
            caption="Received On"
            dataType="date"
            format="dd/MM/yyyy"
          />
          <Column
            caption="Registration Number"
            calculateCellValue={(rowData) => rowData["Registration No."]}
            alignment="left"
            allowFiltering={true}
            allowSearch={true}
          />
          <Column
            caption="Action"
            cellRender={({ data }) => (
              <ActionColumn
                doc={data}
                onDownload={Json_GetItemBase64DataByIdByPubUser}
              />
            )}
          />
        </DataGrid>
      ) : (
        <DataGrid
          dataSource={rtk_getAllDocumentsPubUser}
          keyExpr="PItemId"
          showBorders={true}
          allowColumnResizing={true}
          columnAutoWidth={true}
          className="mt-2 dx-widget  table-responsive custom-max-height table-grid custom-table"


        >
          <Toolbar>
            <Item name="searchPanel" />
            <Item location="before">
              <Box display="flex" alignItems="center" mt={1}>
                <FormControl size="small" sx={{ minWidth: 200 }}>
                  <Select
                    value={selectedCompany && selectedCompany['Company Name']}
                    onChange={handleSelectChange}
                    variant="standard"
                  >
                    {UdfNameId?.map((originator, index) => (
                      <MenuItem key={index} value={originator["Company Name"]}>
                        {originator["Company Name"]}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Box>
            </Item>
          </Toolbar>
          <SearchPanel visible={true} width={250} placeholder="Search..." />
          <FilterRow visible={true} />
          <HeaderFilter visible={true} />
          <Paging defaultPageSize={10} />
          <Pager
            showPageSizeSelector={true}
            allowedPageSizes={[5, 10, 20]}
            showInfo={true}
          />
          <Column
            dataField="Type"
            caption="Type"
            cellRender={({ data }) => {
              const fileIcons = {
                pdf: pdf,
                xlsx: xls,
                xls: xls,
                docx: doc,
                doc: doc,
                txt: rtf,
                csv: csv,
              };

              return (
                <Box display="flex" alignItems="center">
                  {fileIcons[data.Type.toLowerCase()] && (
                    <img
                      src={fileIcons[data.Type.toLowerCase()]}
                      alt={data.Type}
                      style={{ width: 22, height: 22, marginRight: 6 }}
                    />
                  )}
                  <Typography variant="body2">{data.Type}</Typography>
                </Box>
              );
            }}
          />

          <Column dataField="Description" caption="Description" />
          <Column dataField="Section" caption="Section" />
          <Column dataField="Client" caption="Client Name" />
          <Column dataField="ReceivedBy" caption="Manager" />
          <Column
            dataField="Received Date"
            caption="Received On"
            dataType="date"
            format="dd/MM/yyyy"
          />
          <Column
            caption="Registration Number"
            calculateCellValue={(rowData) => rowData["Registration No."]}
            alignment="left"
            allowFiltering={true}
            allowSearch={true}
          />
          <Column
            caption="Action"
            cellRender={({ data }) => (
              <ActionColumn
                doc={data}
                onDownload={Json_GetItemBase64DataByIdByPubUser}
              />
            )}
          />
        </DataGrid>
      )}
    </>
  );
};

export default MyDocuments;
