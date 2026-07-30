import React from "react";
import { ResponsiveBar } from "@nivo/bar";
import { Box, useTheme, useMediaQuery } from "@mui/material";

const data = [
  {
    year: 2019,
    Spain: 900,
    France: 1400,
    Germany: 1700,
  },
  {
    year: 2020,
    Spain: 1000,
    France: 1500,
    Germany: 1800,
  },
  {
    year: 2021,
    Spain: 1100,
    France: 1600,
    Germany: 1900,
  },
  {
    year: 2022,
    Spain: 1200,
    France: 1700,
    Germany: 2000,
  },
  {
    year: 2023,
    Spain: 1260,
    France: 1709,
    Germany: 2080,
  },
];

const Bar = ({ isDashbord = false }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  // Vibrant palette matching the dashboard identity: Orange + Cyan + Emerald Teal
  const chartColors = [
    theme.palette.primary.main,   // Warm Orange
    theme.palette.secondary.main, // Ocean Cyan
    theme.palette.info.main,      // Emerald Teal
  ];

  return (
    <Box
      sx={{
        height: isDashbord ? "300px" : { xs: "380px", sm: "480px", md: "75vh" },
        width: "100%",
      }}
    >
      <ResponsiveBar
        data={data}
        keys={["Spain", "France", "Germany"]}
        indexBy="year"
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
            ticks: {
              line: {},
              text: {
                fontSize: 10,
                fill: theme.palette.text.primary,
              },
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
          isMobile
            ? { top: 20, right: 20, bottom: 70, left: 45 }
            : { top: 50, right: 130, bottom: 50, left: 60 }
        }
        padding={0.3}
        valueScale={{ type: "linear" }}
        indexScale={{ type: "band", round: true }}
        borderColor={{
          from: "color",
          modifiers: [["darker", 1.6]],
        }}
        axisTop={null}
        axisRight={null}
        axisBottom={{
          tickSize: 5,
          tickPadding: 5,
          tickRotation: 0,
          legend: isDashbord ? null : "Year",
          legendPosition: "middle",
          legendOffset: 35,
        }}
        axisLeft={{
          tickSize: 5,
          tickPadding: 5,
          tickRotation: 0,
          legend: isDashbord || isMobile ? null : "Salary (EUR / month)",
          legendPosition: "middle",
          legendOffset: -50,
        }}
        labelSkipWidth={12}
        labelSkipHeight={12}
        labelTextColor="#ffffff"
        legends={[
          {
            dataFrom: "keys",
            anchor: isMobile ? "bottom" : "bottom-right",
            direction: isMobile ? "row" : "column",
            justify: false,
            translateX: isMobile ? 0 : 120,
            translateY: isMobile ? 60 : 0,
            itemsSpacing: isMobile ? 8 : 6,
            itemWidth: isMobile ? 75 : 100,
            itemHeight: 20,
            itemDirection: "left-to-right",
            itemOpacity: 0.9,
            symbolSize: isMobile ? 14 : 18,
            symbolShape: "circle",
            effects: [
              {
                on: "hover",
                style: {
                  itemOpacity: 1,
                },
              },
            ],
          },
        ]}
        role="application"
        ariaLabel="Minimum wage bar chart"
        barAriaLabel={(e) =>
          e.id + ": " + e.formattedValue + " in year: " + e.indexValue
        }
      />
    </Box>
  );
};

export default Bar;


