import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import BlogCard from "./BlogCard";
import Particle from "../Particle";

function Blog() {
  return (
    <Container fluid className="blog-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Blog Posts</strong>
        </h1>
        <p style={{ color: "white" }}>
          Sharing my thoughts, learnings, and experiences in tech.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="blog-card">
            <BlogCard
              imgPath="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=500&h=300&fit=crop"
              title="Getting Started with React.js"
              description="A beginner-friendly guide to understanding React.js fundamentals, including components, state management, and hooks. Learn how to build modern, interactive user interfaces with this powerful JavaScript library."
              date="February 15, 2026"
              link="#"
            />
          </Col>

          <Col md={4} className="blog-card">
            <BlogCard
              imgPath="https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500&h=300&fit=crop"
              title="Building RESTful APIs with Node.js"
              description="Explore how to design and build scalable RESTful APIs using Node.js and Express. This post covers routing, middleware, authentication, and best practices for backend development."
              date="January 28, 2026"
              link="#"
            />
          </Col>

          <Col md={4} className="blog-card">
            <BlogCard
              imgPath="https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=500&h=300&fit=crop"
              title="AI in Agriculture: Plant Disease Detection"
              description="Discover how artificial intelligence and deep learning are transforming agriculture by enabling early detection of plant diseases. A deep dive into my Plant AI project and the technology behind it."
              date="January 10, 2026"
              link="#"
            />
          </Col>

          <Col md={4} className="blog-card">
            <BlogCard
              imgPath="https://images.unsplash.com/photo-1536104968055-4d61aa56f46a?w=500&h=300&fit=crop"
              title="Tips for Building a Developer Portfolio"
              description="Learn how to create an impressive developer portfolio that stands out. From choosing the right tech stack to showcasing your projects effectively, this guide covers everything you need to know."
              date="December 20, 2025"
              link="#"
            />
          </Col>

          <Col md={4} className="blog-card">
            <BlogCard
              imgPath="https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=500&h=300&fit=crop"
              title="Understanding MongoDB for Beginners"
              description="A comprehensive introduction to MongoDB, a popular NoSQL database. Learn about document-based storage, CRUD operations, indexing, and how to integrate MongoDB with your full-stack applications."
              date="December 5, 2025"
              link="#"
            />
          </Col>

          <Col md={4} className="blog-card">
            <BlogCard
              imgPath="https://images.unsplash.com/photo-1550439062-609e1531270e?w=500&h=300&fit=crop"
              title="Deploying Web Apps: A Complete Guide"
              description="Step-by-step guide to deploying web applications using platforms like Vercel, Netlify, and GitHub Pages. Learn about CI/CD pipelines, environment variables, and production-ready configurations."
              date="November 18, 2025"
              link="#"
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Blog;
