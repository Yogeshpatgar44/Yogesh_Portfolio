import React, { useState, useEffect } from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";
import Particle from "../Particle";
import { AiOutlineSave, AiOutlineRollback } from "react-icons/ai";

function BlogForm({ isEdit }) {
  const navigate = useNavigate();
  const { id } = useParams();

  const [formData, setFormData] = useState({
    title: "",
    author: "",
    description: "",
    content: "",
  });

  useEffect(() => {
    if (isEdit && id) {
      const blogs = JSON.parse(localStorage.getItem("blogs") || "[]");
      const blog = blogs.find((b) => b.id === id);
      if (blog) {
        setFormData({
          title: blog.title,
          author: blog.author,
          description: blog.description,
          content: blog.content,
        });
      } else {
        navigate("/blog");
      }
    }
  }, [isEdit, id, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const blogs = JSON.parse(localStorage.getItem("blogs") || "[]");

    if (isEdit && id) {
      const updatedBlogs = blogs.map((blog) =>
        blog.id === id
          ? { ...blog, ...formData, updatedAt: new Date().toISOString() }
          : blog
      );
      localStorage.setItem("blogs", JSON.stringify(updatedBlogs));
    } else {
      const newBlog = {
        ...formData,
        id: Date.now().toString(),
        date: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      blogs.unshift(newBlog);
      localStorage.setItem("blogs", JSON.stringify(blogs));
    }

    navigate("/blog");
  };

  return (
    <Container fluid className="blog-section">
      <Particle />
      <Container>
        <h1 className="project-heading" style={{ paddingBottom: "20px" }}>
          {isEdit ? (
            <>
              Edit <strong className="purple">Blog</strong>
            </>
          ) : (
            <>
              Create New <strong className="purple">Blog</strong>
            </>
          )}
        </h1>
        <Row style={{ justifyContent: "center", paddingBottom: "30px" }}>
          <Col md={8}>
            <Form onSubmit={handleSubmit} className="blog-form">
              <Form.Group className="mb-3">
                <Form.Label style={{ color: "white" }}>Title</Form.Label>
                <Form.Control
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Enter blog title"
                  required
                  className="blog-input"
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label style={{ color: "white" }}>Author</Form.Label>
                <Form.Control
                  type="text"
                  name="author"
                  value={formData.author}
                  onChange={handleChange}
                  placeholder="Enter author name"
                  required
                  className="blog-input"
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label style={{ color: "white" }}>
                  Short Description
                </Form.Label>
                <Form.Control
                  as="textarea"
                  rows={2}
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Enter a short description"
                  required
                  className="blog-input"
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label style={{ color: "white" }}>Content</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={10}
                  name="content"
                  value={formData.content}
                  onChange={handleChange}
                  placeholder="Write your blog content here..."
                  required
                  className="blog-input"
                />
              </Form.Group>

              <div
                style={{
                  display: "flex",
                  gap: "10px",
                  justifyContent: "center",
                }}
              >
                <Button variant="primary" type="submit" size="lg">
                  <AiOutlineSave /> &nbsp;
                  {isEdit ? "Update Blog" : "Publish Blog"}
                </Button>
                <Button
                  variant="outline-light"
                  size="lg"
                  onClick={() => navigate("/blog")}
                >
                  <AiOutlineRollback /> &nbsp;Cancel
                </Button>
              </div>
            </Form>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default BlogForm;
