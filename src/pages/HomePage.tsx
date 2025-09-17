import React from "react";
import { Link } from "react-router-dom";
import "./HomePage.css";

const HomePage: React.FC = () => {
  const workspaces = [
    {
      id: "1",
      name: "Workspace 1",
      description: "Pembelajaran dasar programming",
    },
    { id: "2", name: "Workspace 2", description: "Latihan loop dan kondisi" },
    { id: "3", name: "Workspace 3", description: "Project algoritma" },
  ];

  return (
    <div className="home-page">
      <div className="home-container">
        <header className="home-header">
          <h1>Blockly Learning Platform</h1>
          <p>Pilih workspace untuk memulai pembelajaran coding visual</p>
        </header>

        <div className="workspaces-grid">
          {workspaces.map((workspace) => (
            <Link
              key={workspace.id}
              to={`/workspace/${workspace.id}`}
              className="workspace-card"
            >
              <div className="workspace-card-content">
                <h3>{workspace.name}</h3>
                <p>{workspace.description}</p>
                <span className="workspace-arrow">→</span>
              </div>
            </Link>
          ))}

          <Link to="/workspace/new" className="workspace-card new-workspace">
            <div className="workspace-card-content">
              <h3>+ New Workspace</h3>
              <p>Buat workspace baru</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
