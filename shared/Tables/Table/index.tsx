import { useMemo } from "react";
import type { ReactNode } from "react";
import PropTypes from "prop-types";

// uuid is a library for generating unique id
import { v4 as uuidv4 } from "uuid";
import { Table as MuiTable } from "@mui/material";
import TableBody from "@mui/material/TableBody";
import TableContainer from "@mui/material/TableContainer";
import TableRow from "@mui/material/TableRow";
import VuiBox from "components/VuiBox";
import VuiAvatar from "components/VuiAvatar";
import VuiTypography from "components/VuiTypography";
import colors from "assets/theme/base/colors";
import typography from "assets/theme/base/typography";
import borders from "assets/theme/base/borders";

type TableColumnAlign = string;
type TableColumn = {
  name: string;
  align: TableColumnAlign;
  width?: string | number;
};
type TableCellValue = ReactNode | [string, string] | string | number;
type TableRowData = {
  hasBorder?: boolean;
  [key: string]: TableCellValue | boolean | undefined;
};
type TableProps = {
  columns?: TableColumn[];
  rows?: TableRowData[];
};

function Table({ columns = [], rows = [{}] }: TableProps) {
  const { grey, light } = colors;
  const { size, fontWeightBold } = typography;
  const { borderWidth } = borders;

  const renderColumns = columns.map(({ name, align, width }: TableColumn, key) => {
    let pl;
    let pr;

    if (key === 0) {
      pl = 5;
      pr = 3;
    } else if (key === columns.length - 1) {
      pl = 3;
      pr = 3;
    } else {
      pl = 1;
      pr = 1;
    }

    return (
      <VuiBox
        key={name}
        component="th"
        width={width || "auto"}
        pt={1.5}
        pb={1.25}
        pl={align === "left" ? pl : 3}
        pr={align === "right" ? pr : 3}
        textAlign={align}
        fontSize={size.xxs}
        fontWeight={fontWeightBold}
        color="text"
        opacity={0.7}
        borderBottom={`${borderWidth[1]} solid ${grey[700]}`}
      >
        {name.toUpperCase()}
      </VuiBox>
    );
  });

  const renderRows = rows.map((row: TableRowData, key) => {
    const rowKey = `row-${key}`;

    const tableRow = columns.map(({ name, align }: TableColumn, cellIndex) => {
      const isFirstCell = cellIndex === 0;
      let template;
      const cellValue = row[name];

      if (Array.isArray(cellValue)) {
        const [avatarSrc, avatarName] = cellValue as [string, string];
        template = (
            <VuiBox
              key={uuidv4()}
              component="td"
              p={1}
              pl={isFirstCell ? 3.5 : 1}
              borderBottom={row.hasBorder ? `${borderWidth[1]} solid ${light.main}` : undefined}
            >
            <VuiBox display="flex" alignItems="center" py={0.5} px={1}>
              <VuiBox mr={2}>
                <VuiAvatar src={avatarSrc} name={avatarName} variant="rounded" size="sm" />
              </VuiBox>
              <VuiTypography
                color="white"
                variant="button"
                fontWeight="medium"
                sx={{ width: "max-content" }}
              >
                {avatarName}
              </VuiTypography>
            </VuiBox>
          </VuiBox>
        );
      } else {
        template = (
            <VuiBox
              key={uuidv4()}
              component="td"
              p={1}
              pl={isFirstCell ? 3.5 : 1}
              textAlign={align}
              borderBottom={row.hasBorder ? `${borderWidth[1]} solid ${grey[700]}` : undefined}
            >
            <VuiTypography
              variant="button"
              fontWeight="regular"
              color="text"
              sx={{ display: "inline-block", width: "max-content" }}
            >
              {cellValue as ReactNode}
            </VuiTypography>
          </VuiBox>
        );
      }

      return template;
    });

    return <TableRow key={rowKey}>{tableRow}</TableRow>;
  });

  return useMemo(
    () => (
      <TableContainer>
        <MuiTable>
          <VuiBox component="thead">
            <TableRow>{renderColumns}</TableRow>
          </VuiBox>
          <TableBody>{renderRows}</TableBody>
        </MuiTable>
      </TableContainer>
    ),
    [columns, rows]
  );
}
Table.propTypes = {
  columns: PropTypes.arrayOf(PropTypes.object),
  rows: PropTypes.arrayOf(PropTypes.object),
};

export default Table;
