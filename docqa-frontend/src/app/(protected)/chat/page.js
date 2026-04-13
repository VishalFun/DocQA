"use client";

import { useState, useRef, useEffect } from "react";
import {
  Box,
  Card,
  CardContent,
  TextField,
  IconButton,
  Typography,
  Avatar,
  CircularProgress,
  Divider,
} from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import ClearIcon from '@mui/icons-material/Clear';
import PersonIcon from "@mui/icons-material/Person";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { Button, Chip, Tooltip } from "@mui/material";
import { getUserName } from "@/lib/auth";
import { deleteCollection } from "@/lib/auth";

export default function Chat() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hi! I'm DocQA. Upload a document and ask me anything about it.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);
  const bottomRef = useRef(null);
  const username = getUserName();

  // Auto scroll to latest message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append("files", file);

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/${username}/upload`, {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      setUploadedFile(file.name);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: `✅ Document "${file.name}" uploaded successfully! You can now ask questions about it.`,
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: "❌ Upload failed. Please try again." },
      ]);
    } finally {
      setUploading(false);
      // Reset input so same file can be re-uploaded
      e.target.value = "";
    }
  };

  const handleSend = async () => {
    const question = input.trim();
    if (!question || loading) return;

    // Add user message
    setMessages((prev) => [...prev, { role: "user", text: question }]);
    setInput("");
    setLoading(true);

    try {
      // Replace with your actual FastAPI endpoint
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/${username}/ask?question=${encodeURIComponent(question)}`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });
      const data = await res.json();

      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: data.data.message },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: "Something went wrong. Please try again." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    
      <Card
        sx={{
            mt:1,
          width: "100%",
          maxWidth: 720,
          height: "85vh",
          display: "flex",
          flexDirection: "column",
          borderRadius: 3,
          border: "1px solid",
          borderColor: "divider",
          boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
        }}
      >
        {/* Header */}
        <Box
          sx={{
            px: 3,
            py: 2,
            display: "flex",
            alignItems: "center",
            gap: 1.5,
            borderBottom: "1px solid",
            borderColor: "divider",
          }}
        >
          <Avatar sx={{ bgcolor: "primary.main", width: 36, height: 36 }}>
            <SmartToyIcon sx={{ fontSize: 20, color: "#052e16" }} />
          </Avatar>
          <Box sx={{ flex: 1 }}>
            <Typography fontWeight={700} fontSize={15}>
              DocQA Assistant
            </Typography>
            <Typography fontSize={12} color="text.secondary">
              Ask anything about your documents
            </Typography>
          </Box>

          {/* Uploaded file chip */}
          {uploadedFile && (
            <Tooltip title={uploadedFile}>
              <Chip
                icon={<CheckCircleIcon sx={{ fontSize: 16 }} />}
                label={uploadedFile.length > 16 ? uploadedFile.slice(0, 16) + "…" : uploadedFile}
                size="small"
                color="primary"
                sx={{ fontSize: 11, color: "#052e16", fontWeight: 600 }}
              />
            </Tooltip>
          )}

          { uploadedFile && (
            <Tooltip title="Clear uploaded document">
              <IconButton
                size="small"
                onClick={() => {

                  deleteCollection();
                  setUploadedFile(null);
                  setMessages((prev) => [
                    ...prev,
                    { role: "assistant", text: "📄 Document cleared. You can upload a new one." },
                  ]);
                }}
              >
                <ClearIcon sx={{ fontSize: 16 }} />
              </IconButton>
            </Tooltip>
          )}

          {/* Hidden file input */}
          <input
            type="file"
            accept=".pdf,.txt,.docx"
            ref={fileInputRef}
            onChange={handleUpload}
            style={{ display: "none" }}
          />

          {/* Upload Button */}
          <Button
            variant="outlined"
            size="small"
            startIcon={
              uploading ? (
                <CircularProgress size={14} />
              ) : (
                <UploadFileIcon fontSize="small" />
              )
            }
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
            sx={{ borderRadius: 2, textTransform: "none", fontSize: 13, whiteSpace: "nowrap" }}
          >
            {uploading ? "Uploading…" : "Upload Doc"}
          </Button>



        </Box>

        {/* Messages */}
        <CardContent
          sx={{
            flex: 1,
            overflowY: "auto",
            display: "flex",
            flexDirection: "column",
            gap: 2,
            py: 3,
            px: 3,
          }}
        >
          {messages.map((msg, i) => (
            <Box
              key={i}
              sx={{
                display: "flex",
                flexDirection: msg.role === "user" ? "row-reverse" : "row",
                gap: 1.5,
                alignItems: "flex-start",
              }}
            >
              {/* Avatar */}
              <Avatar
                sx={{
                  width: 32,
                  height: 32,
                  bgcolor:
                    msg.role === "user" ? "primary.main" : "background.paper",
                  border: "1px solid",
                  borderColor: "divider",
                  flexShrink: 0,
                }}
              >
                {msg.role === "user" ? (
                  <PersonIcon sx={{ fontSize: 18, color: "#052e16" }} />
                ) : (
                  <SmartToyIcon sx={{ fontSize: 18, color: "primary.main" }} />
                )}
              </Avatar>

              {/* Bubble */}
              <Box
                sx={{
                  maxWidth: "75%",
                  bgcolor:
                    msg.role === "user" ? "primary.main" : "background.paper",
                  color: msg.role === "user" ? "#052e16" : "text.primary",
                  px: 2,
                  py: 1.5,
                  borderRadius:
                    msg.role === "user"
                      ? "16px 4px 16px 16px"
                      : "4px 16px 16px 16px",
                  border: "1px solid",
                  borderColor:
                    msg.role === "user" ? "primary.main" : "divider",
                }}
              >
                <Typography fontSize={14} lineHeight={1.6}>
                  {msg.text}
                </Typography>
              </Box>
            </Box>
          ))}

          {/* Loading bubble */}
          {loading && (
            <Box sx={{ display: "flex", gap: 1.5, alignItems: "center" }}>
              <Avatar
                sx={{
                  width: 32,
                  height: 32,
                  bgcolor: "background.paper",
                  border: "1px solid",
                  borderColor: "divider",
                }}
              >
                <SmartToyIcon sx={{ fontSize: 18, color: "primary.main" }} />
              </Avatar>
              <Box
                sx={{
                  px: 2,
                  py: 1.5,
                  bgcolor: "background.paper",
                  border: "1px solid",
                  borderColor: "divider",
                  borderRadius: "4px 16px 16px 16px",
                }}
              >
                <CircularProgress size={16} />
              </Box>
            </Box>
          )}

          <div ref={bottomRef} />
        </CardContent>

        <Divider />

        {/* Input */}
        <Box
          sx={{
            px: 2,
            py: 1.5,
            display: "flex",
            alignItems: "center",
            gap: 1,
          }}
        >
          <TextField
            fullWidth
            variant="outlined"
            placeholder="Ask a question about your document..."
            size="small"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            multiline
            maxRows={3}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: 2,
              },
            }}
          />
          <IconButton
            onClick={handleSend}
            disabled={!input.trim() || loading}
            sx={{
              bgcolor: "primary.main",
              color: "#052e16",
              borderRadius: 2,
              width: 42,
              height: 42,
              flexShrink: 0,
              "&:hover": { bgcolor: "primary.dark" },
              "&.Mui-disabled": { bgcolor: "action.disabledBackground" },
            }}
          >
            <SendIcon fontSize="small" />
          </IconButton>
        </Box>
      </Card>
    
  );
}
