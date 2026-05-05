import { useState } from "react";
import type { MouseEvent } from "react";
import Card from "@mui/material/Card";
import { useTheme } from "@mui/material/styles";
import type { Theme } from "@mui/material/styles";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { BsCheckCircleFill } from "react-icons/bs";
import { MdMoreVert } from "react-icons/md";
import VuiBox from "components/VuiBox";
import VuiTypography from "components/VuiTypography";
import Table from "shared/Tables/Table";
import data from "features/dashboard/components/Projects/data";

function Projects() {
  const { columns, rows } = data();
  const theme = useTheme();
  const isLightMode = theme.palette.mode === "light";
  const [menu, setMenu] = useState<HTMLElement | null>(null);

  const openMenu = ({ currentTarget }: MouseEvent<HTMLElement>) => setMenu(currentTarget);
  const closeMenu = () => setMenu(null);

  const renderMenu = (
    <Menu
      id="simple-menu"
      anchorEl={menu}
      anchorOrigin={{
        vertical: "top",
        horizontal: "left",
      }}
      transformOrigin={{
        vertical: "top",
        horizontal: "right",
      }}
      open={Boolean(menu)}
      onClose={closeMenu}
    >
      <MenuItem onClick={closeMenu}>Action</MenuItem>
      <MenuItem onClick={closeMenu}>Another action</MenuItem>
      <MenuItem onClick={closeMenu}>Something else</MenuItem>
    </Menu>
  );

  return (
    <Card
      sx={{
        height: "100% !important",
      }}
    >
      <VuiBox display="flex" justifyContent="space-between" alignItems="center" mb="20px">
        <VuiBox mb="auto">
          <VuiTypography color="white" variant="lg" mb="6px" gutterBottom>
            Projects
          </VuiTypography>
          <VuiBox display="flex" alignItems="center" lineHeight={0}>
            <BsCheckCircleFill color="green" size="15px" />
            <VuiTypography variant="button" fontWeight="regular" color="text" ml="5px">
              &nbsp;<strong>30 done</strong> this month
            </VuiTypography>
          </VuiBox>
        </VuiBox>
        <VuiBox color="text" px={2}>
          <VuiBox
            component="button"
            type="button"
            onClick={openMenu}
            sx={{
              border: 0,
              outline: 0,
              p: 0,
              m: 0,
              background: "transparent",
              color: "inherit",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
            }}
            aria-label="Open project actions"
          >
            <MdMoreVert size={20} />
          </VuiBox>
        </VuiBox>
        {renderMenu}
      </VuiBox>
      <VuiBox
        sx={{
          px: 0,
          pb: 0,
          "& th": {
            borderBottom: ({ borders: { borderWidth }, palette: { grey } }: Theme) =>
              `${borderWidth[1]} solid ${grey[700]}`,
          },
          "& .MuiTableRow-root:not(:last-child)": {
            "& td": {
              borderBottom: ({ borders: { borderWidth }, palette: { grey } }: Theme) =>
                `${borderWidth[1]} solid ${grey[700]}`,
            },
          },
          "& .MuiTableContainer-root": {
            pl: { xs: 1.5, md: 2 },
            pr: { xs: 1, md: 1.5 },
            pb: 0.5,
          },
        }}
      >
        <VuiBox
          sx={{
            borderRadius: "14px",
            overflow: "hidden",
            border: isLightMode ? "1px solid rgba(148, 163, 184, 0.24)" : "1px solid rgba(45, 46, 95, 0.9)",
            background: "transparent",
          }}
        >
          <Table columns={columns} rows={rows} />
        </VuiBox>
      </VuiBox>
    </Card>
  );
}

export default Projects;
