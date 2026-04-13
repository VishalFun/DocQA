"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Box,
  TextField,
  Button,
  Typography,
  CircularProgress,
} from "@mui/material";
import DescriptionIcon from "@mui/icons-material/Description";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [checking, setChecking] = useState(true);


  useEffect(() => {
    const stored = localStorage.getItem("username");
    if (stored) {
      router.push("/chat");
    } else {
      setChecking(false);
    }
  }, []);

  const handleLogin = () => {
    if (!username.trim()) {
      setError("Username is required");
      return;
    }
    setLoading(true);
    localStorage.setItem("username", username.trim());
    router.push("/chat");
  };

  // Show nothing while checking session
  if (checking) return null;

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "background.default",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Box
        sx={{
          width: 380,
          bgcolor: "background.paper",
          border: "1px solid",
          borderColor: "divider",
          borderRadius: 3,
          p: 4,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 2.5,
        }}
      >
        {/* Icon */}
        <Box
          sx={{
            width: 52,
            height: 52,
            bgcolor: "primary.main",
            borderRadius: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <DescriptionIcon sx={{ color: "#052e16" }} />
        </Box>

        {/* Title */}
        <Box textAlign="center">
          <Typography variant="h5" fontWeight={800}>
            DocQA
          </Typography>
          <Typography variant="body2" color="text.secondary" mt={0.5}>
            Ask anything from your documents
          </Typography>
        </Box>

        {/* Input */}
        <TextField
          label="Username"
          variant="outlined"
          fullWidth
          value={username}
          onChange={(e) => {
            setUsername(e.target.value);
            if (error) setError("");
          }}
          onKeyDown={(e) => e.key === "Enter" && handleLogin()}
          error={!!error}
          helperText={error}
          autoFocus
        />

        {/* Button */}
        <Button
          variant="contained"
          fullWidth
          size="large"
          onClick={handleLogin}
          disabled={loading}
        >
          {loading ? <CircularProgress size={22} /> : "Continue →"}
        </Button>
      </Box>
    </Box>
  );
}