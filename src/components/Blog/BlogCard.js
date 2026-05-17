import React from "react";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import { Link } from "react-router-dom";
import { AiOutlineEdit, AiOutlineDelete, AiOutlineEye } from "react-icons/ai";

function BlogCard({ blog, onDelete }) {
  return (
    <Card className="blog-card-view">
      <Card.Body>
        <Card.Title style={{ fontWeight: "bold", fontSize: "1.3em" }}>
          {blog.title}
        </Card.Title>
        <Card.Subtitle
          className="mb-2"
          style={{ color: "#c770f0", fontSize: "0.85em" }}
        >
          By {blog.author} |{" "}
          {new Date(blog.date).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </Card.Subtitle>
        <Card.Text
          style={{
            textAlign: "justify",
            paddingTop: "10px",
            fontSize: "0.95em",
          }}
        >
          {blog.description.length > 150
            ? blog.description.substring(0, 150) + "..."
            : blog.description}
        </Card.Text>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          <Button
            as={Link}
            to={`/blog/${blog.id}`}
            variant="primary"
            size="sm"
          >
            <AiOutlineEye /> &nbsp;Read
          </Button>
          <Button
            as={Link}
            to={`/blog/edit/${blog.id}`}
            variant="outline-light"
            size="sm"
          >
            <AiOutlineEdit /> &nbsp;Edit
          </Button>
          <Button
            variant="outline-danger"
            size="sm"
            onClick={() => onDelete(blog.id)}
          >
            <AiOutlineDelete /> &nbsp;Delete
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}

export default BlogCard;
