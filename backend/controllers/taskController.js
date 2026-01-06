import Task from '../models/task.model.js';

export const getTasksByBoard = async (req, res) => {
  try {
    const tasks = await Task.find({ board: req.params.boardId }).populate(
      'assignedTo',
      'name email'
    );
    res.json(tasks);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

export const createTask = async (req, res) => {
  try {
    const { title, description, status, board, assignedTo } = req.body;

    const newTask = new Task({
      title,
      description,
      status: status || 'backlog',
      board,
      assignedTo: assignedTo || null,
      attachment: req.file ? req.file.filename : null,
    });

    const task = await newTask.save();
    await task.populate('assignedTo', 'name email');
    res.json(task);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

export const updateTask = async (req, res) => {
  try {
    const { title, description, status, assignedTo } = req.body;

    let task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ msg: 'Task not found' });
    }

    const updateData = { title, description, status, assignedTo };
    if (req.file) {
      updateData.attachment = req.file.filename;
    }

    task = await Task.findByIdAndUpdate(
      req.params.id,
      { $set: updateData },
      { new: true }
    ).populate('assignedTo', 'name email');

    res.json(task);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

export const updateTaskStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { $set: { status } },
      { new: true }
    ).populate('assignedTo', 'name email');

    res.json(task);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

export const deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ msg: 'Task not found' });
    }

    await Task.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Task removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};


