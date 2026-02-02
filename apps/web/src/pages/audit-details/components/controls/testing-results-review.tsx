import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import Chip from "@mui/material/Chip";
import type { AgentControlProps } from ".";

export const TestingResultsReview = ({ agentUpdate }: AgentControlProps) => {
  return agentUpdate.data.uiComponentData.testingResults.map(
    (result: any, index: number) => (
      <Box
        key={`${result.itemName}-${index}`}
        sx={{ borderBottom: 1, borderColor: "divider", pb: 2 }}
      >
        <Typography
          variant="body2"
          fontFamily="DM Serif Display"
          color="text.secondary"
        >
          Flagged Item
        </Typography>
        <Typography variant="body1" gutterBottom fontWeight={600}>
          {result.flaggedItemName}
        </Typography>
        <Typography
          variant="body2"
          fontFamily="DM Serif Display"
          color="text.secondary"
        >
          Result
        </Typography>
        <Box display="flex" alignItems="center">
          <Typography
            variant="body1"
            fontWeight={600}
            color={result.result === "fail" ? "error" : "text.primary"}
            sx={{ textTransform: "capitalize" }}
          >
            {result.result}
          </Typography>

          <Chip
            label={`Confidence ${result.confidence}%`}
            size="small"
            sx={{ ml: 1 }}
            color={result.result === "fail" ? "error" : undefined}
          />
        </Box>
        <Divider sx={{ my: 2 }} />
        <Typography variant="h4" fontFamily="DM Serif Display" gutterBottom>
          Conclusion
        </Typography>
        <Typography>{result.overallConclusion}</Typography>
        {Array.isArray(result.partialFindings) && (
          <Box sx={{ my: 2 }}>
            <Typography
              variant="h4"
              fontFamily="DM Serif Display"
              gutterBottom
              fontSize={18}
              fontWeight={400}
            >
              Findings
            </Typography>
            {result.partialFindings.map((finding: any, idx: number) => (
              <Typography key={idx}>{finding}</Typography>
            ))}
          </Box>
        )}
        {Array.isArray(result.redFlags) && (
          <Box sx={{ my: 2 }}>
            <Typography
              variant="h4"
              fontFamily="DM Serif Display"
              gutterBottom
              fontSize={18}
              fontWeight={400}
            >
              Red Flags
            </Typography>
            {result.redFlags.map((finding: any, idx: number) => (
              <Typography key={idx}>{finding}</Typography>
            ))}
          </Box>
        )}
      </Box>
    ),
  );
};
