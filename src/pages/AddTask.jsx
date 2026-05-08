import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { TaskContext } from '../context/TaskContext';
import TaskForm from '../components/TaskForm';
import './AddTask.css';

export default function AddTask() {
  const navigate = useNavigate();
  const { addTask } = useContext(TaskContext);

  const handleSubmit = (formData) => {
    addTask(formData);
    navigate('/');
  };

  return (
    <div className="add-task-page">
      <div className="add-task-container">
        <h1>✨ Adicionar Nova Tarefa</h1>
        <TaskForm onSubmit={handleSubmit} />
      </div>
    </div>
  );
}
