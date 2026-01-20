import React from "react";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import { CgWebsite } from "react-icons/cg";
import { BsGithub } from "react-icons/bs";

function ProjectCards(props) {
  return (
    <Card
      className="project-card-view shadow-lg"
      style={{ borderRadius: "15px" ,
      border: "2px solid #6f42c1"
      }}
    >
      <Card.Body>
        <Card.Subtitle className="mb-2 text-info">
          {props.subtitle}
        </Card.Subtitle>
        <Card.Title style={{ textAlign: "justify" }} className="fw-bold">
          {props.title}
        </Card.Title>

        <Card.Text style={{ textAlign: "justify", fontSize: "14px" }}>
          {props.description}
        </Card.Text>

        {/* Demo Button */}
        {!props.isBlog && props.demoLink && (
          <Button
            variant="primary"
            href={props.demoLink}
            target="_blank"
            style={{ marginLeft: "10px" }}
          >
            <CgWebsite /> &nbsp; Demo
          </Button>
        )}
      </Card.Body>
    </Card>
  );
}

export default ProjectCards;
