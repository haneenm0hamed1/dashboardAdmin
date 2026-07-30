import React from "react";
import { ResponsiveChoropleth } from "@nivo/geo";
import { Box, useTheme, useMediaQuery } from "@mui/material";
import { geo } from "./world_countries";
import { data } from "./data";

const Geo = ({ isDashbord = false }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  // Dashboard signature palette colors for choropleth map steps
  const mapColors = ["#86B9B0", "#4C7273", "#B76C49", "#F8AE29"];

  return (
    <Box
      sx={{
        borderRadius: "12px",
        height: isDashbord
          ? { xs: "250px", sm: "290px", md: "340px" }
          : { xs: "360px", sm: "460px", md: "75vh" },
        width: "100%",
        border: isDashbord ? undefined : `1px solid ${theme.palette.divider}`,
        overflow: "hidden",
      }}
    >
      <ResponsiveChoropleth
        projectionScale={
          isDashbord
            ? isMobile ? 55 : 70
            : isMobile ? 85 : 140
        }
        data={data}
        features={geo.features}
        margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
        colors={mapColors}
        domain={[0, 1000000]}
        unknownColor={theme.palette.mode === "dark" ? "#042630" : "#d0d6d6"}
        label="properties.name"
        valueFormat=".2s"
        projectionTranslation={[0.5, 0.5]}
        projectionRotation={[0, 0, 0]}
        enableGraticule={false}
        graticuleLineColor={theme.palette.divider}
        borderWidth={1}
        borderColor={theme.palette.background.paper}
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
              strokeWidth: 0,
            },
          },
          legends: {
            title: {
              text: {
                fontSize: 11,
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
        legends={
          isDashbord
            ? []
            : [
                {
                  anchor: isMobile ? "bottom-left" : "bottom-left",
                  direction: "column",
                  justify: true,
                  translateX: isMobile ? 10 : 20,
                  translateY: isMobile ? -10 : -20,
                  itemsSpacing: 0,
                  itemWidth: isMobile ? 75 : 94,
                  itemHeight: 18,
                  itemDirection: "left-to-right",
                  itemTextColor: theme.palette.text.primary,
                  itemOpacity: 0.9,
                  symbolSize: isMobile ? 14 : 18,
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

export default Geo;

