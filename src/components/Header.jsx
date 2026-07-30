import React from "react";
import { Box, Typography, useTheme } from "@mui/material";

const Header = ({ title, subTitle, isDashboard = false }) => {
  const theme = useTheme();
  return (
    <Box mb={isDashboard ? 2 : 4}>
      <Typography
        variant="h5"
        color={theme.palette.info.main}
        fontWeight="bold"
        sx={{ m: "0 0 5px 0" }}
      >
        {title}
      </Typography>
      <Typography variant="body2">
        {subTitle}
      </Typography>
    </Box>
  );
};

export default Header;
