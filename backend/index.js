const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// In-memory data store with original structure
const INITIAL_PROJECTS = [
  {
    id: "1",
    title: "SEMLops",
    description: "End-to-end machine learning operations pipeline for semantic analysis models.",
    createdBy: "CT Jayanth",
    createdDate: "2023-10-15",
    category: "AI"
  },
  {
    id: "2",
    title: "SEMCAT",
    description: "Categorization engine leveraging advanced NLP for automated tagging.",
    createdBy: "Shreya B",
    createdDate: "2023-11-02",
    category: "AI"
  },
  {
    id: "3",
    title: "RAS",
    description: "Revenue Assurance System for ad-tech billing reconciliation.",
    createdBy: "Ruvaid",
    createdDate: "2023-12-10",
    category: "AD"
  },
  {
    id: "4",
    title: "Codev",
    description: "Internal developer platform for rapid ad-campaign deployment.",
    createdBy: "Abhinav",
    createdDate: "2024-01-05",
    category: "AD"
  },
  {
    id: "5",
    title: "ELM",
    description: "Enterprise Lead Management system for tracking ad conversions.",
    createdBy: "Varun N",
    createdDate: "2024-01-20",
    category: "AD"
  },
  {
    id: "6",
    title: "AAF",
    description: "Automated Acceptance Framework for quality control testing.",
    createdBy: "CT Jayanth",
    createdDate: "2024-02-01",
    category: "QC"
  }
];

let projects = [...INITIAL_PROJECTS];

// POST /projects/reset - Reset projects to initial state
app.post('/projects/reset', (req, res) => {
    projects = [...INITIAL_PROJECTS];
    res.json({ message: 'Projects reset successfully', projects });
});

// GET /projects - List all projects
app.get('/projects', (req, res) => {
    res.json(projects);
});

// GET /projects/:id - Get a single project
app.get('/projects/:id', (req, res) => {
    const project = projects.find(p => p.id === req.params.id);
    if (!project) {
        return res.status(404).json({ message: 'Project not found' });
    }
    res.json(project);
});

// DELETE /projects/:id - Delete a project
app.delete('/projects/:id', (req, res) => {
    const initialLength = projects.length;
    projects = projects.filter(p => p.id !== req.params.id);
    
    if (projects.length === initialLength) {
        return res.status(404).json({ message: 'Project not found' });
    }
    
    res.json({ message: 'Project deleted successfully' });
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
