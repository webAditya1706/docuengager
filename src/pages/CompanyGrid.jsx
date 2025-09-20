import { Box } from "@mui/material";
import DataGrid, {
  Column,
  FilterRow,
  Pager,
  Paging,
  Scrolling
} from "devextreme-react/data-grid";
import { useNavigate } from "react-router-dom";
const pageSizes = [20, 50, 100];

export default function CompanyGrid({
  dataSourceOptions,
  selectedFolder,
  filterEnable,
}) {
  const navigate = useNavigate();
  const handleRowDoubleClick = (target) => {
    navigate(
      `/user/client-details?OrgNo=${target.data.OriginatorNo}&folder=${selectedFolder?.FolderID}`
    );
  };

  return (
    <Box>
      <DataGrid
        dataSource={
          dataSourceOptions && dataSourceOptions.length > 0
            ? dataSourceOptions
            : []
        }
        allowColumnReordering={true}
        rowAlternationEnabled={true}
        showBorders={true}
        className="table-grid table-height  table-width"
        columnAutoWidth={true}
        onRowDblClick={handleRowDoubleClick}
        remoteOperations={true}
      >
        <FilterRow visible={filterEnable} />
        <Scrolling columnRenderingMode="virtual" />
        <Column dataField="OriginatorNo" caption="ID" dataType="string" />

        <Column dataField="Company Name" caption="Name" dataType="string" />

        <Column
          dataField="Contact Number"
          caption="Phone Number"
          dataType="string"
        />

        <Column
          dataField="Mobile Number"
          caption=" Mobile Number"
          dataType="string"
        />

        <Column dataField="E-Mail" caption="E-Mail" dataType="string" />

        <Column
          dataField="CompanyNo"
          caption=" Company Number"
          dataType="string"
        />

        <Pager allowedPageSizes={pageSizes} showPageSizeSelector={true} />
        <Paging defaultPageSize={20} />
      </DataGrid>
    </Box>
  );
}
