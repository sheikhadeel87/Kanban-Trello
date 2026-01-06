import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema({

title: {
    type: String,
    required: true,
},
descriptiption:{
    type: String,
},
status: {
    type: String,
    enum: ['todo', 'in_progress', 'completed'],
    default: 'todo',
},
board: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Board',
    required: true,
},
assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
},
attachment: {
    type: String,
},
order: {
    type: Number,
    default: 0,
}

},{
    timestamps: true,
});

const Task = mongoose.model('Task', taskSchema)
export default Task;
