const TaskList = ({ tasks, removeTask }) => {
  return (
    <ul className='tasks-section__list' id='tasks-list'>
      {tasks.map((task) => (
        <li className='task' key={task.id}>
          {task.name}{' '}
          <button className='btn btn--red' onClick={() => removeTask(task.id)}>
            Remove
          </button>
        </li>
      ))}
    </ul>
  );
};

export default TaskList;
