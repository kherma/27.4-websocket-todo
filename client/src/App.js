import { useEffect, useState } from 'react';
import io from 'socket.io-client';
import { v4 as uuidv4 } from 'uuid';
import AddTaskForm from './components/AddTaskForm';
import TaskList from './components/TaskList';

const App = () => {
  const [socket, setSocket] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [taskName, setTaskName] = useState('');

  useEffect(() => {
    const newSocket = io('ws://localhost:8000', { transports: ['websocket'] });
    setSocket(newSocket);

    return () => {
      newSocket.disconnect();
    };
  }, []);

  const removeTask = (id) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
    socket?.emit('removeTask', id);
  };

  const addTask = (task) => {
    setTasks((prevTasks) => [...prevTasks, task]);
    socket?.emit('addTask', task);
    setTaskName('');
  };

  const submitForm = (event) => {
    event.preventDefault();
    addTask({ id: uuidv4(), name: taskName });
  };

  return (
    <div className='App'>
      <header>
        <h1>ToDoList.app</h1>
      </header>

      <section className='tasks-section' id='tasks-section'>
        <h2>Tasks</h2>
        <TaskList tasks={tasks} removeTask={removeTask} />
        <AddTaskForm
          taskName={taskName}
          setTaskName={setTaskName}
          submitForm={submitForm}
        />
      </section>
    </div>
  );
};

export default App;
