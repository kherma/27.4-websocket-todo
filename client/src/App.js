import { useEffect, useState } from 'react';
import io from 'socket.io-client';
import { v4 as uuidv4 } from 'uuid';
import AddTaskForm from './components/AddTaskForm';
import TaskList from './components/TaskList';

const App = () => {
  const [socket, setSocket] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [taskName, setTaskName] = useState('');

  const removeTask = (id, shouldEmit = true) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));

    if (shouldEmit) {
      socket?.emit('removeTask', id);
    }
  };

  const addTask = (task, emit = true) => {
    setTasks((prevTasks) => [...prevTasks, task]);

    if (emit) {
      socket?.emit('addTask', task);
      setTaskName('');
    }
  };

  useEffect(() => {
    const newSocket = io('ws://localhost:8000', { transports: ['websocket'] });
    setSocket(newSocket);

    newSocket.on('addTask', (task) => {
      addTask(task, false);
    });

    newSocket.on('removeTask', (taskId) => {
      removeTask(taskId, false);
    });

    newSocket.on('updateData', (tasks) => {
      setTasks(tasks);
    });

    return () => {
      newSocket.off('addTask');
      newSocket.off('removeTask');
      newSocket.off('updateData');
      newSocket.disconnect();
    };
  }, []);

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
