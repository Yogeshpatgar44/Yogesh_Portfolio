import React, { useState, useEffect } from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { useNavigate, useParams, Link } from "react-router-dom";
import Particle from "../Particle";
import {
  AiOutlineEdit,
  AiOutlineDelete,
  AiOutlineRollback,
} from "react-icons/ai";

function BlogDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [blog, setBlog] = useState(null);

  useEffect(() => {
    const blogs = JSON.parse(localStorage.getItem("blogs") || "[]");
    const found = blogs.find((b) => b.id === id);
    if (found) {
      setBlog(found);
    } else {
      navigate("/blog");
    }
  }, [id, navigate]);

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this blog?")) {
      const blogs = JSON.parse(localStorage.getItem("blogs") || "[]");
      const filtered = blogs.filter((b) => b.id !== id);
      localStorage.setItem("blogs", JSON.stringify(filtered));
      navigate("/blog");
    }
  };

  if (!blog) return null;

  return (
    <Container fluid className="blog-section">
      <Particle />
      <Container>
        <Row style={{ justifyContent: "center", paddingBottom: "30px" }}>
          <Col md={8}>
            <div className="blog-detail-card">
              <h1
                style={{
                  color: "white",
                  fontWeight: "bold",
                  marginBottom: "10px",
                }}
              >
                {blog.title}
              </h1>
              <p style={{ color: "#c770f0", marginBottom: "5px" }}>
                By {blog.author}
              </p>
              <p
                style={{
                  color: "#aaa",
                  fontSize: "0.85em",
                  marginBottom: "20px",
                }}
              >
                Published:{" "}
                {new Date(blog.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
                {blog.updatedAt !== blog.date && (
                  <>
                    {" "}
                    | Updated:{" "}
                    {new Date(blog.updatedAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </>
                )}
              </p>
              <p
                style={{
                  color: "#c0c0c0",
                  fontStyle: "italic",
                  borderLeft: "3px solid #c770f0",
                  paddingLeft: "15px",
                  marginBottom: "25px",
                }}
              >
                {blog.description}
              </p>
              <div
                style={{
                  color: "white",
                  whiteSpace: "pre-wrap",
                  lineHeight: "1.8",
                  fontSize: "1.05em",
                  textAlign: "left",
                }}
              >
                {blog.content}
              </div>

              <div
                style={{
                  display: "flex",
                  gap: "10px",
                  justifyContent: "center",
                  marginTop: "30px",
                  flexWrap: "wrap",
                }}
              >
                <Button
                  as={Link}
                  to={`/blog/edit/${blog.id}`}
                  variant="primary"
                >
                  <AiOutlineEdit /> &nbsp;Edit
                </Button>
                <Button variant="outline-danger" onClick={handleDelete}>
                  <AiOutlineDelete /> &nbsp;Delete
                </Button>
                <Button
                  as={Link}
                  to="/blog"
                  variant="outline-light"
                >
                  <AiOutlineRollback /> &nbsp;Back to Blogs
                </Button>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default BlogDetail;
