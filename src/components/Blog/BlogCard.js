import React from "react";
import Card from "react-bootstrap/Card";
import { ImBlog } from "react-icons/im";

function BlogCard(props) {
  return (
    <Card className="blog-card-view">
      <Card.Img variant="top" src={props.imgPath} alt="blog-img" className="blog-img" />
      <Card.Body>
        <Card.Title style={{ fontWeight: "600" }}>{props.title}</Card.Title>
        <Card.Text style={{ textAlign: "justify", fontSize: "0.95em" }}>
          {props.description}
        </Card.Text>
        <Card.Text style={{ color: "#c770f0", fontSize: "0.85em" }}>
          <em>Published: {props.date}</em>
        </Card.Text>
        {props.link && (
          <a
            href={props.link}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            <ImBlog /> &nbsp; Read More
          </a>
        )}
      </Card.Body>
    </Card>
  );
}

export default BlogCard;
