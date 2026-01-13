import { useState } from "react";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Stack from "@mui/material/Stack";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import { useDropzone } from "react-dropzone";
import { Layout } from "./components/layouts/layout";
import "./App.css";

function App() {
  const [files, setFiles] = useState<File[]>([]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: (acceptedFiles) => {
      setFiles(acceptedFiles);
      console.log("Uploaded files:", acceptedFiles);
    },
    accept: {
      "application/pdf": [".pdf"],
      "image/*": [".png", ".jpg", ".jpeg"],
    },
    multiple: true,
  });

  return (
    <Layout>
      <Box
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "flex-start",
          my: 4,
        }}
      >
        <Card sx={{ minWidth: 320 }}>
          <Stack spacing={4}>
            <Typography variant="h3">
              Your service charge increased — let's investigate
            </Typography>
            <Box
              {...getRootProps()}
              sx={{
                border: "2px dashed",
                borderColor: isDragActive ? "primary.main" : "grey.300",
                borderRadius: 2,
                p: 4,
                textAlign: "center",
                cursor: "pointer",
                bgcolor: isDragActive ? "action.hover" : "background.paper",
                transition: "all 0.2s ease",
                "&:hover": {
                  borderColor: "primary.main",
                  bgcolor: "action.hover",
                },
              }}
            >
              <input {...getInputProps()} />
              <CloudUploadIcon
                sx={{ fontSize: 48, color: "primary.main", mb: 2 }}
              />
              <Typography variant="body1" gutterBottom>
                {isDragActive
                  ? "Drop your file(s) here"
                  : "Upload your service charge statement or management accounts"}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Drag & drop or click to browse (PDF, Images)
              </Typography>
              {files.length > 0 && (
                <Box sx={{ mt: 2 }}>
                  <Typography variant="body2" color="success.main">
                    {files.length} file(s) selected:
                  </Typography>
                  {files.map((file, index) => (
                    <Typography
                      key={index}
                      variant="caption"
                      display="block"
                      color="text.secondary"
                    >
                      {file.name}
                    </Typography>
                  ))}
                </Box>
              )}
            </Box>
            <Typography variant="body1">
              ✨ Our AI will audit your documents and highlight any
              discrepancies or unusual charges.
            </Typography>
          </Stack>
        </Card>
      </Box>
    </Layout>
  );
}

export default App;
