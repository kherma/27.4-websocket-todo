import { useEffect, useState } from 'react';
import io from 'socket.io-client';
import AddTaskForm from './components/AddTaskForm';
import TaskList from './components/TaskList';

const App = () => {
  const [socket, setSocket] = useState(null);
  const [tasks] = useState([]);

  useEffect(() => {
    const newSocket = io('ws://localhost:8000', { transports: ['websocket'] });
    setSocket(newSocket);

    return () => {
      newSocket.disconnect();
    };
  }, []);

  return (
    <div className='App'>
      <header>
        <h1>ToDoList.app</h1>
      </header>

      <section className='tasks-section' id='tasks-section'>
        <h2>Tasks</h2>
        <TaskList tasks={tasks} />
        <AddTaskForm />
      </section>
    </div>
  );
};

export default App;
