import React, { useState } from "react";
import Row1 from "./Row1";
import Row2 from "./Row2";
import Row3 from "./Row3";
import Button from "@mui/material/Button";
import { DownloadOutlined } from "@mui/icons-material";
import { Alert, Box, Snackbar, Stack, useTheme } from "@mui/material";
import Header from "../../components/Header";

const Dashboard = () => {
  const theme = useTheme();
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const handleDownloadReport = () => {
    setSnackbarOpen(true);
  };

  const handleCloseSnackbar = (event, reason) => {
    if (reason === "clickaway") return;
    setSnackbarOpen(false);
  };

  return (
    <Box>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", sm: "center" },
          flexWrap: "wrap",
          mb: 2,
          gap: 2,
          width: "100%",
        }}
      >
        <Header
          isDashboard={true}
          title={"DASHBOARD"}
          subTitle={"Welcome to your dashboard"}
        />

        <Button
          onClick={handleDownloadReport}
          sx={{
            padding: "8px 18px",
            textTransform: "capitalize",
            fontWeight: "bold",
            gap: 1,
            borderRadius: "8px",
            ml: "auto", // Ensures button is strictly aligned to the far right
          }}
          variant="contained"
          color="primary"
        >
          <DownloadOutlined />
          Download Reports
        </Button>
      </Box>

      <Stack spacing={3}>
        <Row1 />
        <Row2 onDownloadReport={handleDownloadReport} />
        <Row3 />
      </Stack>

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity="success"
          variant="filled"
          sx={{ width: "100%", fontWeight: "bold" }}
        >
          Report downloaded successfully!
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Dashboard;


