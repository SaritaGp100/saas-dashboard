import {
  Box,
  Container,
  Typography,
  Divider,
  Card,
  CardMedia,
  CardContent
} from "@mui/material";
import { notFound } from "next/navigation";

const blogs = [
  {
    slug: "saas-metrics",
    title: "Key SaaS Metrics Every Startup Should Track",
    date: "April 2026",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
    content: [
      { type: "text", value: "Understanding SaaS metrics is crucial for startup growth." },
      { type: "heading", value: "What is MRR?" },
      { type: "text", value: "MRR (Monthly Recurring Revenue) tracks predictable revenue." },
      { type: "heading", value: "Why Churn Matters" },
      { type: "text", value: "Churn rate shows how many users stop using your product." },
    ],
  },

  {
    slug: "user-behavior",
    title: "Understanding User Behavior with Analytics",
    date: "April 2026",
    image:
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=1200&auto=format&fit=crop",
    content: [
      { type: "text", value: "User behavior analytics helps improve UX." },
      { type: "heading", value: "Tracking User Actions" },
      { type: "text", value: "Monitor clicks, sessions, and conversions." },
    ],
  },

  {
    slug: "growth-strategies",
    title: "Data-Driven Growth Strategies",
    date: "April 2026",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop",
    content: [
      { type: "text", value: "Data-driven growth strategies help startups scale faster." },
      { type: "heading", value: "Track the Right Metrics" },
      { type: "text", value: "Focus on KPIs like conversion rate and retention." },
      { type: "heading", value: "Experiment and Iterate" },
      { type: "text", value: "Run A/B tests and improve continuously." },
    ],
  },
];

export default async function BlogDetail({ params }: any) {
  const { slug } = await params; // ✅ FIX

  const blog = blogs.find((b) => b.slug === slug);

  if (!blog) return notFound();

  return (
    <Box sx={{ py: 10, backgroundColor: "#f9f9f9", minHeight: "100vh" }}>
      <Container maxWidth="md">

        <Card sx={{ borderRadius: 3, overflow: "hidden" }}>

          <CardMedia
            component="img"
            image={blog.image}
            alt={blog.title}
            sx={{
                height: 300,
                objectFit: "cover",
                width: "100%"
            }}
            />
          <CardContent sx={{ p: 4 }}>

            <Typography variant="h4" sx={{ fontWeight: "bold" }} gutterBottom>
              {blog.title}
            </Typography>

            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              {blog.date}
            </Typography>

            <Divider sx={{ mb: 4 }} />

            {blog.content.map((item, index) =>
              item.type === "heading" ? (
                <Typography key={index} variant="h6" sx={{ mt: 3, mb: 1 }}>
                  {item.value}
                </Typography>
              ) : (
                <Typography key={index} variant="body1" sx={{ mb: 2, lineHeight: 1.8 }}>
                  {item.value}
                </Typography>
              )
            )}

          </CardContent>

        </Card>

      </Container>
    </Box>
  );
}