import { useState, useEffect } from "react";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import type { AgentControlProps } from ".";

export const DataReview = ({ agentUpdate }: AgentControlProps) => {
  const [lineItems, setLineItems] = useState<{ [key: string]: any[] }>({});
  const [selectedTab, setSelectedTab] = useState<number>(0);

  useEffect(() => {
    setLineItems(
      (agentUpdate.data.uiComponent.data.lineItems || []).reduce(
        (acc: any, item: any) => {
          if (!acc[item.category]) {
            acc[item.category] = [];
          }
          acc[item.category].push(item);
          return acc;
        },
        {},
      ),
    );
  }, []);

  return (
    <Box sx={{ width: "100%" }}>
      <Typography
        variant="body2"
        fontFamily="DM Serif Display"
        color="text.secondary"
      >
        Document Type
      </Typography>
      <Typography variant="body1" gutterBottom fontWeight={600}>
        {agentUpdate.data.uiComponent.data.documentType}
      </Typography>
      {agentUpdate.data.uiComponent.data.totalAmount && (
        <>
          <Typography
            variant="body2"
            fontFamily="DM Serif Display"
            color="text.secondary"
          >
            Total Amount
          </Typography>
          <Typography variant="body1" gutterBottom>
            £{agentUpdate.data.uiComponent.data.totalAmount}
          </Typography>
        </>
      )}
      {agentUpdate.data.uiComponent.data.metadata?.itemCount && (
        <>
          <Typography
            variant="body2"
            fontFamily="DM Serif Display"
            color="text.secondary"
          >
            Total Items
          </Typography>
          <Typography gutterBottom>
            #{agentUpdate.data.uiComponent.data.metadata.itemCount}
          </Typography>
        </>
      )}
      <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
        <Tabs
          value={selectedTab}
          onChange={(_, value) => setSelectedTab(value)}
          aria-label="line items tabs"
          variant="scrollable"
          scrollButtons={false}
          sx={{
            "& .MuiTabs-indicator": {
              backgroundColor: "secondary.main",
            },
            ".Mui-selected": {
              color: "secondary.main",
            },
          }}
        >
          {Object.keys(lineItems).map((category) => (
            <Tab key={category} label={category} />
          ))}
        </Tabs>
      </Box>
      <Box role="tabpanel" paddingY={2}>
        <List>
          {lineItems[Object.keys(lineItems)[selectedTab]]?.map((item, index) => (
            <ListItem
              key={index}
              sx={{
                display: "flex",
                justifyContent: "space-between",
                borderBottom: 1,
                borderColor: "divider",
              }}
            >
              <Typography>{item.name}</Typography>
              <Typography fontWeight={600}>£{item.amount}</Typography>
            </ListItem>
          ))}
        </List>
      </Box>
    </Box>
  );
};
