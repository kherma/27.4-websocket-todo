const TaskList = ({ tasks }) => {
  return (
    <ul className='tasks-section__list' id='tasks-list'>
      {tasks.map((task) => (
        <li className='task' key={task.id}>
          {task.name} <button className='btn btn--red'>Remove</button>
        </li>
      ))}
    </ul>
  );
};

export default TaskList;
