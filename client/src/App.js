import AddTaskForm from './components/AddTaskForm';
import TaskList from './components/TaskList';

const App = () => {
  return (
    <div className="App">
      <header>
        <h1>ToDoList.app</h1>
      </header>

      <section className="tasks-section" id="tasks-section">
        <h2>Tasks</h2>
        <TaskList />
        <AddTaskForm />
      </section>
    </div>
  );
};

export default App;
