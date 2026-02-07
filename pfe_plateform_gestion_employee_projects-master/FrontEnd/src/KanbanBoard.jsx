import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';

const KanbanBoard = () => {
  const [tasks, setTasks] = useState([
    {
      id: 'task-1',
      title: 'Task 1',
      description: 'Description for Task 1',
      status: 'todo',
    },
    {
      id: 'task-2',
      title: 'Task 2',
      description: 'Description for Task 2',
      status: 'todo',
    },
    {
      id: 'task-3',
      title: 'Task 3',
      description: 'Description for Task 3',
      status: 'doing',
    },
    {
      id: 'task-4',
      title: 'Task 4',
      description: 'Description for Task 4',
      status: 'done',
    },
  ]);

  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewTask((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddTask = () => {
    const id = uuidv4();
    const task = {
      id,
      ...newTask,
      status: 'todo',
    };
    setTasks((prev) => [...prev, task]);
    setNewTask({
      title: '',
      description: '',
    });
  };

  const handleDragEnd = (result) => {
    if (!result.destination) return;
    const { source, destination } = result;
    const sourceTasks = tasks.filter(
      (task) => task.status === source.droppableId
    );
    const destTasks = tasks.filter(
      (task) => task.status === destination.droppableId
    );
    const [removed] = sourceTasks.splice(source.index, 1);
    destTasks.splice(destination.index, 0, removed);
    setTasks((prev) => [
      ...prev.filter((task) => task.status !== source.droppableId),
      ...sourceTasks,
      ...destTasks,
    ]);
  };

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <div className="flex">
        <Droppable droppableId="todo">
          {(provided) => (
            <div
              {...provided.droppableProps}
              ref={provided.innerRef}
              className="bg-gray-100 p-4 m-4 rounded-md w-96"
            >
              <h2 className="font-bold text-lg mb-4">To Do</h2>
              {tasks
                .filter((task) => task.status === 'todo')
                .map((task, index) => (
                  <Draggable key={task.id} draggableId={task.id} index={index}>
                    {(provided) => (
                      <div
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                        ref={provided.innerRef}
                        className="bg-white p-2 mb-2 rounded-md shadow-sm"
                      >
                        <h3 className="font-bold">{task.title}</h3>
                        <p className="text-gray-700">{task.description}</p>
                      </div>
                    )}
                  </Draggable>
                ))}
              {provided.placeholder}
              <div className="bg-white p-2 mb-2 rounded-md"></div>
              <h3 className="font-bold mb-2">Add Task</h3>
              <input
                type="text"
                name="title"
                value={newTask.title}
                onChange={handleInputChange}
                placeholder="Title"
                className="w-full p-2 mb-2 rounded-md shadow-sm"
              />
              <textarea
                name="description"
                value={newTask.description}
                onChange={handleInputChange}
                placeholder="Description"
                className="w-full p-2 mb-2 rounded-md shadow-sm"
              ></textarea>
              <button
                onClick={handleAddTask}
                className="bg-blue-500 text-white p-2 rounded-md shadow-sm hover:bg-blue-600"
              >
                Add
              </button>
            </div>
          )}
        </Droppable>
        <Droppable droppableId="doing">
          {(provided) => (
            <div
              {...provided.droppableProps}
              ref={provided.innerRef}
              className="bg-gray-100 p-4 m-4 rounded-md w-96"
            >
              <h2 className="font-bold text-lg mb-4">Doing</h2>
              {tasks
                .filter((task) => task.status === 'doing')
                .map((task, index) => (
                  <Draggable key={task.id} draggableId={task.id} index={index}>
                    {(provided) => (
                      <div
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                        ref={provided.innerRef}
                        className="bg-white p-2 mb-2 rounded-md shadow-sm"
                      >
                        <h3 className="font-bold">{task.title}</h3>
                        <p className="text-gray-700">{task.description}</p>
                      </div>
                    )}
                  </Draggable>
                ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
        <Droppable droppableId="done">
          {(provided) => (
            <div
              {...provided.droppableProps}
              ref={provided.innerRef}
              className="bg-gray-100 p-4 m-4 rounded-md w-96"
            >
              <h2 className="font-bold text-lg mb-4">Done</h2>
              {tasks
                .filter((task) => task.status === 'done')
                .map((task, index) => (
                  <Draggable key={task.id} draggableId={task.id} index={index}>
                    {(provided) => (
                      <div
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                        ref={provided.innerRef}
                        className="bg-white p-2 mb-2 rounded-md shadow-sm"
                      >
                        <h3 className="font-bold">{task.title}</h3>
                        <p className="text-gray-700">{task.description}</p>
                      </div>
                    )}
                  </Draggable>
                ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </div>
    </DragDropContext>
  );
};

export default KanbanBoard;

                
