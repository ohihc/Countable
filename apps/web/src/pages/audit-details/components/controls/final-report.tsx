import type { AgentControlProps } from ".";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

export const FinalReport = ({ agentUpdate }: AgentControlProps) => {
  return (
    <Box sx={{ my: 2 }}>
      <Typography variant="h3" sx={{ mb: 3 }}>
        Final Audit Result
      </Typography>
      <Typography variant="h4" fontSize={17} gutterBottom>
        Report Summary
      </Typography>
      <Typography sx={{ mb: 3 }}>
        {agentUpdate.data.uiComponent.data.reportSummary}
      </Typography>
      <Typography variant="h4" fontSize={17} sx={{ mb: 2 }}>
        Key Findings
      </Typography>
      {agentUpdate.data.uiComponent.data.keyFindings.map((item: any) => (
        <Box key={item.category} sx={{ mb: 2 }}>
          <Typography
            variant="h4"
            color="text.secondary"
            fontSize={15}
            gutterBottom
            sx={{
              borderLeft: 2,
              borderColor: "secondary.main",
              pl: 1,
            }}
          >
            {item.category}
          </Typography>
          <Typography>{item.finding}</Typography>
        </Box>
      ))}
    </Box>
  );
};
