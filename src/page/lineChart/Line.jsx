 
 
import React from "react";
import { Box, useTheme, useMediaQuery } from "@mui/material";
import { ResponsiveLine } from "@nivo/line";

const data = [
  {
    id: "France",
    data: [
      { x: "Plane", y: 79 },
      { x: "Helicopter", y: 28 },
      { x: "Boat", y: 150 },
      { x: "Train", y: 173 },
      { x: "Subway", y: 234 },
      { x: "Bus", y: 98 },
      { x: "Car", y: 244 },
    ],
  },
  {
    id: "US",
    data: [
      { x: "Plane", y: 278 },
      { x: "Helicopter", y: 222 },
      { x: "Boat", y: 65 },
      { x: "Train", y: 213 },
      { x: "Subway", y: 89 },
      { x: "Bus", y: 278 },
      { x: "Car", y: 231 },
    ],
  },
  {
    id: "Germany",
    data: [
      { x: "Plane", y: 40 },
      { x: "Helicopter", y: 187 },
      { x: "Boat", y: 259 },
      { x: "Train", y: 294 },
      { x: "Subway", y: 158 },
      { x: "Bus", y: 146 },
      { x: "Car", y: 125 },
    ],
  },
  {
    id: "Norway",
    data: [
      { x: "Plane", y: 213 },
      { x: "Helicopter", y: 271 },
      { x: "Boat", y: 80 },
      { x: "Train", y: 270 },
      { x: "Subway", y: 140 },
      { x: "Bus", y: 190 },
      { x: "Car", y: 210 },
    ],
  },
];

const Line = ({ isDahboard = false }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  // Dashboard palette colors:
  const chartColors = [
    theme.palette.primary.main,   // Terracotta Rust #B76C49
    theme.palette.secondary.main, // Amber Gold #F8AE29
    theme.palette.info.main,      // Slate Teal #4C7273
    theme.palette.secondary.light || "#86B9B0", // Mint Aqua #86B9B0
  ];

  return (
    <Box
      sx={{
        height: isDahboard ? "280px" : { xs: "380px", sm: "480px", md: "75vh" },
        width: "100%",
      }}
    >
      <ResponsiveLine
        data={data}
        colors={chartColors}
        theme={{
          textColor: theme.palette.text.primary,
          fontSize: isMobile ? 10 : 12,
          axis: {
            domain: {
              line: {
                stroke: theme.palette.divider,
                strokeWidth: 1,
              },
            },
            legend: {
              text: {
                fontSize: isMobile ? 11 : 13,
                fill: theme.palette.text.primary,
                fontWeight: 600,
              },
            },
            ticks: {
              line: {
                stroke: theme.palette.divider,
                strokeWidth: 1,
              },
              text: {
                fontSize: isMobile ? 10 : 11,
                fill: theme.palette.text.secondary,
              },
            },
          },
          grid: {
            line: {
              stroke: theme.palette.divider,
              strokeWidth: 1,
              strokeDasharray: "4 4",
            },
          },
          legends: {
            text: {
              fontSize: isMobile ? 10 : 12,
              fill: theme.palette.text.primary,
              fontWeight: 500,
            },
          },
          tooltip: {
            container: {
              background: theme.palette.background.paper,
              color: theme.palette.text.primary,
              fontSize: 12,
              borderRadius: "8px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
              border: `1px solid ${theme.palette.divider}`,
              padding: "8px 12px",
            },
          },
        }}
        curve="catmullRom"
        margin={
          isMobile
            ? { top: 20, right: 20, bottom: 65, left: 45 }
            : { top: 50, right: 110, bottom: 50, left: 60 }
        }
        xScale={{ type: "point" }}
        yScale={{
          type: "linear",
          min: "auto",
          max: "auto",
          stacked: false,
          reverse: false,
        }}
        yFormat=" >-.2f"
        axisTop={null}
        axisRight={null}
        axisBottom={{
          tickSize: 5,
          tickPadding: 5,
          tickRotation: 0,
          legend: isDahboard ? null : "Transportation",
          legendOffset: 36,
          legendPosition: "middle",
        }}
        axisLeft={{
          tickSize: 5,
          tickPadding: 5,
          tickRotation: 0,
          legend: isDahboard || isMobile ? null : "Count",
          legendOffset: -45,
          legendPosition: "middle",
        }}
        pointSize={10}
        pointColor={{ theme: "background" }}
        pointBorderWidth={2}
        pointBorderColor={{ from: "serieColor" }}
        pointLabelYOffset={-12}
        useMesh={true}
        legends={[
          {
            anchor: isMobile ? "bottom" : "bottom-right",
            direction: isMobile ? "row" : "column",
            justify: false,
            translateX: isMobile ? 0 : 100,
            translateY: isMobile ? 55 : 0,
            itemsSpacing: isMobile ? 6 : 4,
            itemDirection: "left-to-right",
            itemWidth: isMobile ? 70 : 80,
            itemHeight: 20,
            itemOpacity: 0.9,
            symbolSize: isMobile ? 12 : 14,
            symbolShape: "circle",
            effects: [
              {
                on: "hover",
                style: {
                  itemTextColor: theme.palette.primary.main,
                  itemOpacity: 1,
                },
              },
            ],
          },
        ]}
      />
    </Box>
  );
};

export default Line;

