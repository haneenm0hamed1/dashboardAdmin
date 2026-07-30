import React from "react";
import {
  Box,
  IconButton,
  Paper,
  Stack,
  Typography,
  useTheme,
} from "@mui/material";
import Line from "../../page/lineChart/Line";
import { DownloadOutlined } from "@mui/icons-material";
import { Transactions } from "./data";

const Row2 = ({ onDownloadReport }) => {
  const theme = useTheme();

  return (
    <Stack direction={{ xs: "column", lg: "row" }} gap={2.5}>
      {/* Revenue Line Chart Card */}
      <Paper
        elevation={2}
        sx={{
          flexGrow: 1,
          width: { xs: "100%", lg: "calc(68% - 10px)" },
          p: 2,
          borderRadius: "12px",
          border: `1px solid ${theme.palette.divider}`,
        }}
      >
        <Stack
          direction={"row"}
          alignItems={"center"}
          justifyContent={"space-between"}
          mb={1}
        >
          <Box>
            <Typography
              variant="h6"
              fontWeight={"bold"}
              color={theme.palette.primary.main}
            >
              Revenue Generated
            </Typography>
            <Typography variant="h5" fontWeight={"bold"} color="text.primary">
              $59,342.32
            </Typography>
          </Box>

          <IconButton color="primary" onClick={onDownloadReport}>
            <DownloadOutlined />
          </IconButton>
        </Stack>

        <Line isDahboard={true} />
      </Paper>

      {/* Recent Transactions Card */}
      <Paper
        elevation={2}
        sx={{
          width: { xs: "100%", lg: "calc(32% - 10px)" },
          borderRadius: "12px",
          border: `1px solid ${theme.palette.divider}`,
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          maxHeight: 380,
        }}
      >
        <Box
          p={2}
          borderBottom={`1px solid ${theme.palette.divider}`}
          bgcolor={
            theme.palette.mode === "dark"
              ? "rgba(4, 38, 48, 0.5)"
              : "rgba(183, 108, 73, 0.05)"
          }
        >
          <Typography variant="h6" fontWeight={"bold"} color={theme.palette.primary.main}>
            Recent Transactions
          </Typography>
        </Box>

        <Box sx={{ overflowY: "auto", flexGrow: 1, p: 1.5 }}>
          {Transactions.map((item, index) => (
            <Paper
              key={index}
              elevation={0}
              sx={{
                mb: 1,
                p: 1.2,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderRadius: "8px",
                border: `1px solid ${theme.palette.divider}`,
                bgcolor: theme.palette.background.default,
              }}
            >
              <Box>
                <Typography variant="subtitle2" fontWeight="bold" color="text.primary">
                  {item.txId}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {item.user}
                </Typography>
              </Box>

              <Typography variant="caption" color="text.secondary">
                {item.date}
              </Typography>

              <Typography
                variant="caption"
                sx={{
                  fontWeight: "bold",
                  bgcolor: theme.palette.secondary.main,
                  color: theme.palette.secondary.contrastText,
                  px: 1.2,
                  py: 0.4,
                  borderRadius: "6px",
                }}
              >
                ${item.cost}
              </Typography>
            </Paper>
          ))}
        </Box>
      </Paper>
    </Stack>
  );
};

export default Row2;

