import React, {Component, useState} from "react";
import '../styles/App.css';
import projects from "../data/projectData";

const App = () => {
  return (
    <div id="main" className="ns-wrapper">
      {
        projects?.map((project)=>(
          <div key={project.id}>
            <h1 data-ns-test="project-name">{project.name}</h1>
            <h6 data-ns-test="project-description">{project.description}</h6>
          </div>
        ))
      }
    </div>
  )
}


export default App;
