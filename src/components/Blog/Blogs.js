import React, { useState, useEffect } from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import BlogCard from "./BlogCard";
import Particle from "../Particle";
import { AiOutlinePlusCircle } from "react-icons/ai";

function Blogs() {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    const storedBlogs = JSON.parse(localStorage.getItem("blogs") || "[]");
    setBlogs(storedBlogs);
  }, []);

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this blog?")) {
      const updatedBlogs = blogs.filter((blog) => blog.id !== id);
      localStorage.setItem("blogs", JSON.stringify(updatedBlogs));
      setBlogs(updatedBlogs);
    }
  };

  return (
    <Container fluid className="blog-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My <strong className="purple">Blogs</strong>
        </h1>
        <p style={{ color: "white" }}>
          Thoughts, tutorials, and things I've learned along the way.
        </p>

        <div style={{ textAlign: "center", marginBottom: "20px" }}>
          <Button
            as={Link}
            to="/blog/create"
            variant="primary"
            size="lg"
            className="blog-create-btn"
          >
            <AiOutlinePlusCircle style={{ marginBottom: "2px" }} /> &nbsp;Create
            New Blog
          </Button>
        </div>

        {blogs.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              color: "#aaa",
              padding: "60px 0",
              fontSize: "1.2em",
            }}
          >
            <p>No blog posts yet. Start writing your first blog!</p>
          </div>
        ) : (
          <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
            {blogs.map((blog) => (
              <Col md={4} className="blog-card" key={blog.id}>
                <BlogCard blog={blog} onDelete={handleDelete} />
              </Col>
            ))}
          </Row>
        )}
      </Container>
    </Container>
  );
}

export default Blogs;
