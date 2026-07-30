import React, { useState } from "react";
import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { Box, Stack, useTheme } from "@mui/material";
import Header from "../../components/Header";

const faqData = [
  {
    id: "panel1",
    title: "General Settings",
    subtitle: "Manage basic application configurations and preferences.",
    details:
      "In the General Settings section, you can configure your default language, time zone, display density, and primary workspace preferences.",
  },
  {
    id: "panel2",
    title: "User Management & Permissions",
    subtitle: "Control user roles, access levels, and team invitations.",
    details:
      "Admin users can invite team members, assign predefined roles (Admin, Manager, User), and update individual permission settings for secure access.",
  },
  {
    id: "panel3",
    title: "Security & Data Privacy",
    subtitle: "Overview of authentication, encryption, and data protection.",
    details:
      "All traffic is encrypted using TLS 1.3. We enforce multi-factor authentication (MFA) and comply with standard data protection regulations to keep your information safe.",
  },
  {
    id: "panel4",
    title: "System Notifications & Alerts",
    subtitle: "Customize how and when you receive real-time alerts.",
    details:
      "Select your preferred notification channels including email, push notifications, or in-app alerts for critical system updates and team activities.",
  },
  {
    id: "panel5",
    title: "Data Export & Reports",
    subtitle: "Download CSV, PDF, and analytics reports anytime.",
    details:
      "Generate custom reports from any dashboard view. You can export data grids and analytics directly to CSV or PDF format with a single click.",
  },
  {
    id: "panel6",
    title: "Integrations & API Access",
    subtitle: "Connect third-party tools and generate API access tokens.",
    details:
      "Easily integrate external services using REST APIs and Webhooks. Manage your active secret keys securely from the Developer settings menu.",
  },
  {
    id: "panel7",
    title: "Billing & Subscription Plans",
    subtitle: "Manage payment methods, invoices, and plan upgrades.",
    details:
      "View upcoming invoices, update credit card details, or switch your subscription tier seamlessly from the Billing section.",
  },
];

const FAQ = () => {
  const theme = useTheme();
  const [expanded, setExpanded] = useState("panel1");

  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  return (
    <Box>
      <Header title="FAQ" subTitle="Frequently Asked Questions Page" />

      <Stack spacing={2} sx={{ mt: 2 }}>
        {faqData.map((faq) => (
          <Accordion
            key={faq.id}
            expanded={expanded === faq.id}
            onChange={handleChange(faq.id)}
            elevation={2}
            sx={{
              borderRadius: "8px !important",
              "&:before": { display: "none" },
              overflow: "hidden",
              border: `1px solid ${theme.palette.divider}`,
            }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon sx={{ color: theme.palette.primary.main }} />}
              aria-controls={`${faq.id}-content`}
              id={`${faq.id}-header`}
              sx={{
                py: { xs: 1, sm: 1.5 },
                px: { xs: 2, sm: 3 },
                "&.Mui-expanded": {
                  borderBottom: `1px solid ${theme.palette.divider}`,
                  backgroundColor:
                    theme.palette.mode === "dark"
                      ? "rgba(4, 38, 48, 0.4)"
                      : "rgba(183, 108, 73, 0.05)",
                },
              }}
            >
              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={{ xs: 0.5, sm: 2 }}
                alignItems={{ xs: "flex-start", sm: "center" }}
                sx={{ width: "100%" }}
              >
                <Typography
                  sx={{
                    width: { xs: "100%", sm: "35%", md: "30%" },
                    flexShrink: 0,
                    fontWeight: "bold",
                    color: expanded === faq.id ? theme.palette.primary.main : "text.primary",
                    fontSize: { xs: "0.95rem", sm: "1rem" },
                  }}
                >
                  {faq.title}
                </Typography>
                <Typography
                  sx={{
                    color: "text.secondary",
                    fontSize: { xs: "0.825rem", sm: "0.9rem" },
                  }}
                >
                  {faq.subtitle}
                </Typography>
              </Stack>
            </AccordionSummary>
            <AccordionDetails
              sx={{
                p: { xs: 2, sm: 3 },
                backgroundColor: theme.palette.background.paper,
              }}
            >
              <Typography
                color="text.secondary"
                sx={{ lineHeight: 1.7, fontSize: { xs: "0.875rem", sm: "0.95rem" } }}
              >
                {faq.details}
              </Typography>
            </AccordionDetails>
          </Accordion>
        ))}
      </Stack>
    </Box>
  );
};

export default FAQ;


