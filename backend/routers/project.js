const express = require('express');
const Project = require('C:\Users\\Desktop\interior design\backend\routers');
const auth = require('C:\Users\\Desktop\interior design\backend\routers');
const router = express.Router();

router.post('/', auth, async (req, res) => {
  const project = new Project(req.body);
  await project.save();
  res.send(project);
});

router.get('/', async (req, res) => {
  const projects = await Project.find().sort({ createdAt: -1 });
  res.send(projects);
});

router.delete('/:id', auth, async (req, res) => {
  await Project.findByIdAndDelete(req.params.id);
  res.send('Deleted');
});
module.exports = router;
