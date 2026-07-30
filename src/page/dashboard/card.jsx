import React from "react";
import { Box, Paper, Stack, Typography, useTheme } from "@mui/material";
import { ResponsivePie } from "@nivo/pie";

const Card = ({ icon, title, subTitle, increase, data }) => {
  const theme = useTheme();

  return (
    <Paper
      elevation={2}
      sx={{
        flexGrow: 1,
        minWidth: { xs: "100%", sm: "240px", md: "260px" },
        p: 2,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        borderRadius: "12px",
        border: `1px solid ${theme.palette.divider}`,
      }}
    >
      <Stack spacing={0.8}>
        {icon}
        <Typography variant="h6" sx={{ fontWeight: "bold", fontSize: "1.1rem" }}>
          {title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {subTitle}
        </Typography>
      </Stack>

      <Stack alignItems={"center"} spacing={0.5}>
        <Box height={"70px"} width={"80px"}>
          <ResponsivePie
            data={data}
            colors={[theme.palette.primary.main, theme.palette.secondary.main]}
            margin={{ top: 5, right: 5, bottom: 5, left: 5 }}
            innerRadius={0.7}
            padAngle={1}
            cornerRadius={3}
            enableArcLabels={false}
            enableArcLinkLabels={false}
            borderWidth={1}
            borderColor={{
              from: "color",
              modifiers: [["darker", 0.2]],
            }}
            theme={{
              tooltip: {
                container: {
                  background: theme.palette.background.paper,
                  color: theme.palette.text.primary,
                  fontSize: 11,
                  borderRadius: "6px",
                  border: `1px solid ${theme.palette.divider}`,
                },
              },
            }}
          />
        </Box>
        <Typography
          variant="caption"
          sx={{
            fontWeight: "bold",
            color: theme.palette.secondary.main,
            bgcolor:
              theme.palette.mode === "dark"
                ? "rgba(248, 174, 41, 0.15)"
                : "rgba(183, 108, 73, 0.12)",
            px: 1,
            py: 0.3,
            borderRadius: "12px",
          }}
        >
          {increase}
        </Typography>
      </Stack>
    </Paper>
  );
};

export default Card;
