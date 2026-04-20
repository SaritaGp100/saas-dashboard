"use client";

import { useState } from "react";
import {
  Box,
  Button,
  Container,
  Grid,
  TextField,
  Typography
} from "@mui/material";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    comment: ""
  });

  const [errors, setErrors] = useState<any>({});

  // email regex
  const validateEmail = (email: string) => {
    return /\S+@\S+\.\S+/.test(email);
  };

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let temp: any = {};

    if (!form.name) temp.name = "Name is required";

    if (!form.email) {
      temp.email = "Email is required";
    } else if (!validateEmail(form.email)) {
      temp.email = "Invalid email format";
    }

    if (!form.comment) temp.comment = "Message is required";

    setErrors(temp);

    return Object.keys(temp).length === 0;
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();

    if (validate()) {
      alert("Form submitted successfully!");
      setForm({ name: "", email: "", phone: "", comment: "" });
      setErrors({});
    }
  };

  return (
    <Box sx={{ backgroundColor: "#f5f5f5", minHeight: "100vh", py: 10 }}>
      <Container maxWidth="sm">
    <Typography variant="h4" sx={{ mb: 1, fontWeight: 600 }}>
    Get in Touch
    </Typography>

    <Typography variant="body1" sx={{ mb: 1, color: "text.secondary" }}>
    We’d love to hear from you. Whether you have a question about features, pricing,
    or anything else — our team is ready to help.
    </Typography>

    <Typography variant="body2" sx={{ mb: 4, color: "text.secondary" }}>
     💬 Typical response time: within 24 hours
    </Typography>
            <Typography variant="h4" sx={{ mb: 4 }}>
            Contact
            </Typography>

            <Box component="form" onSubmit={handleSubmit} noValidate>

            {/* Name + Email */}
            <Grid container spacing={2}>
                <Grid size={{ xs: 12, md: 6 }}>
                <TextField
                    fullWidth
                    label="Name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    error={!!errors.name}
                    helperText={errors.name}
                    size="small"
                />
                </Grid>

                <Grid size={{ xs: 12, md: 6 }}>
                <TextField
                    fullWidth
                    label="Email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    error={!!errors.email}
                    helperText={errors.email}
                    size="small"
                />
                </Grid>
            </Grid>

            {/* Phone */}
            <TextField
                fullWidth
                label="Phone number"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                margin="normal"
                size="small"
            />

            {/* Comment */}
            <TextField
                fullWidth
                label="Comment"
                name="comment"
                value={form.comment}
                onChange={handleChange}
                multiline
                rows={4}
                margin="normal"
                error={!!errors.comment}
                helperText={errors.comment}
                size="small"
            />

            {/* Button */}
            <Button
                type="submit"
                variant="contained"
                sx={{
                mt: 2,
                textTransform: "none",
                px: 4
                }}
            >
                Send
            </Button>

            </Box>

        </Container>
        </Box>
    );
 }