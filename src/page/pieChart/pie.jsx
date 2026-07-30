import React from "react";
import { ResponsivePie } from "@nivo/pie";
import { Box, useTheme, useMediaQuery } from "@mui/material";

const data = [
  {
    id: "React",
    label: "React",
    value: 380,
  },
  {
    id: "JavaScript",
    label: "JavaScript",
    value: 290,
  },
  {
    id: "Python",
    label: "Python",
    value: 240,
  },
  {
    id: "TypeScript",
    label: "TypeScript",
    value: 190,
  },
  {
    id: "HTML/CSS",
    label: "HTML/CSS",
    value: 150,
  },
];

const Pie = ({ isDashbord = false }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  // Using the dashboard's signature color palette:
  const chartColors = [
    theme.palette.primary.main,   // Terracotta #B76C49
    theme.palette.secondary.main, // Amber Gold #F8AE29
    theme.palette.info.main,      // Slate Teal #4C7273
    theme.palette.secondary.light || "#86B9B0", // Mint Aqua #86B9B0
    theme.palette.primary.dark || "#042630",    // Petrol Dark Teal
  ];

  return (
    <Box
      sx={{
        height: isDashbord ? "220px" : { xs: "380px", sm: "480px", md: "75vh" },
        width: "100%",
      }}
    >
      <ResponsivePie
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
                fontSize: 12,
                fill: theme.palette.text.primary,
              },
            },
            ticks: {
              line: {
                stroke: theme.palette.divider,
                strokeWidth: 1,
              },
              text: {
                fontSize: 11,
                fill: theme.palette.text.secondary,
              },
            },
          },
          grid: {
            line: {
              stroke: theme.palette.divider,
              strokeWidth: 1,
            },
          },
          legends: {
            title: {
              text: {
                fontSize: 12,
                fill: theme.palette.text.primary,
              },
            },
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
        margin={
          isDashbord
            ? { top: 10, right: 0, bottom: 10, left: 0 }
            : isMobile
            ? { top: 20, right: 20, bottom: 60, left: 20 }
            : { top: 40, right: 80, bottom: 80, left: 80 }
        }
        innerRadius={isDashbord ? 0.75 : 0.5}
        padAngle={1.2}
        cornerRadius={5}
        activeOuterRadiusOffset={8}
        borderWidth={1}
        borderColor={{
          from: "color",
          modifiers: [["darker", 0.3]],
        }}
        arcLinkLabelsSkipAngle={isMobile ? 15 : 10}
        arcLinkLabelsTextColor={theme.palette.text.primary}
        arcLinkLabelsThickness={2}
        arcLinkLabelsColor={{ from: "color" }}
        arcLabelsSkipAngle={10}
        enableArcLabels={!isDashbord}
        enableArcLinkLabels={!isDashbord && !isMobile}
        arcLabelsTextColor="#ffffff"
        legends={
          isDashbord
            ? []
            : [
                {
                  anchor: "bottom",
                  direction: "row",
                  justify: false,
                  translateX: 0,
                  translateY: isMobile ? 50 : 60,
                  itemsSpacing: isMobile ? 4 : 10,
                  itemWidth: isMobile ? 70 : 90,
                  itemHeight: 20,
                  itemTextColor: theme.palette.text.primary,
                  itemDirection: "left-to-right",
                  itemOpacity: 0.9,
                  symbolSize: isMobile ? 12 : 16,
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
              ]
        }
      />
    </Box>
  );
};

export default Pie;

