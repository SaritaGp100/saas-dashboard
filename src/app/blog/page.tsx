"use client";

import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Button,
  Grid
} from "@mui/material";
import Link from "next/link";

const blogs = [
  {
    slug: "saas-metrics",
    title: "Key SaaS Metrics Every Startup Should Track",
    desc: "Learn about MRR, churn rate, CAC, and other important metrics.",
  },
  {
    slug: "user-behavior",
    title: "Understanding User Behavior with Analytics",
    desc: "Track user journeys and improve engagement using data.",
  },
  {
    slug: "growth-strategies",
    title: "Data-Driven Growth Strategies",
    desc: "Use analytics insights to scale your startup faster.",
  },
];

export default function BlogPage() {
  return (
    <Box sx={{ py: 10 }}>
      <Container maxWidth="md">

        <Typography variant="h4" gutterBottom>
          Analytics Blog
        </Typography>

        <Grid container spacing={3} sx={{ mt: 2 }}>
          {blogs.map((blog) => (
            <Grid key={blog.slug} size={{ xs: 12 }}>
              <Card sx={{ p: 2 }}>
                <CardContent>
                  <Typography variant="h6">
                    {blog.title}
                  </Typography>

                  <Typography sx={{ my: 1, color: "gray" }}>
                    {blog.desc}
                  </Typography>

                  <Link href={`/blog/${blog.slug}`}>
                    <Button size="small">Read More →</Button>
                  </Link>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

      </Container>
    </Box>
  );
}