import { Box, Paper, Stack, Typography, useTheme } from "@mui/material";
import Pie from "../../page/pieChart/pie";
import React from "react";
import Bar from "../../page/barChart/bar";
import Geo from "../../page/geography/geo";

const Row3 = () => {
  const theme = useTheme();

  return (
    <Stack direction={{ xs: "column", lg: "row" }} gap={2.5}>
      {/* Campaign Pie Card */}
      <Paper
        elevation={2}
        sx={{
          flexGrow: 1,
          width: { xs: "100%", lg: "calc(33.333% - 14px)" },
          p: 2,
          borderRadius: "12px",
          border: `1px solid ${theme.palette.divider}`,
        }}
      >
        <Typography
          color={theme.palette.primary.main}
          variant="h6"
          fontWeight="bold"
          gutterBottom
        >
          Campaign
        </Typography>

        <Pie isDashbord={true} />

        <Typography variant="h6" align="center" sx={{ mt: 1, fontWeight: "bold" }}>
          $48,352 revenue generated
        </Typography>
        <Typography variant="body2" color="text.secondary" align="center">
          Includes extra misc expenditures and costs
        </Typography>
      </Paper>

      {/* Sales Bar Card */}
      <Paper
        elevation={2}
        sx={{
          flexGrow: 1,
          width: { xs: "100%", lg: "calc(33.333% - 14px)" },
          p: 2,
          borderRadius: "12px",
          border: `1px solid ${theme.palette.divider}`,
        }}
      >
        <Typography
          color={theme.palette.primary.main}
          variant="h6"
          fontWeight="bold"
          gutterBottom
        >
          Sales Quantity
        </Typography>

        <Bar isDashbord={true} />
      </Paper>

      {/* Geography Map Card */}
      <Paper
        elevation={2}
        sx={{
          flexGrow: 1,
          width: { xs: "100%", lg: "calc(33.333% - 14px)" },
          p: 2,
          borderRadius: "12px",
          border: `1px solid ${theme.palette.divider}`,
        }}
      >
        <Typography
          color={theme.palette.primary.main}
          variant="h6"
          fontWeight="bold"
          gutterBottom
        >
          Geography Based Traffic
        </Typography>

        <Geo isDashbord={true} />
      </Paper>
    </Stack>
  );
};

export default Row3;

