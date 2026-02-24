const AddTaskForm = ({ taskName, setTaskName, submitForm }) => {
  return (
    <form id='add-task-form' onSubmit={submitForm}>
      <input
        className='text-input'
        autoComplete='off'
        type='text'
        placeholder='Type your description'
        id='task-name'
        value={taskName}
        onChange={(event) => setTaskName(event.target.value)}
      />
      <button className='btn' type='submit'>
        Add
      </button>
    </form>
  );
};

export default AddTaskForm;
