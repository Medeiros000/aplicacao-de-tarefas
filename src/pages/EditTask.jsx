import { useContext, useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { TaskContext } from '../context/TaskContext';
import TaskForm from '../components/TaskForm';
import './EditTask.css';

export default function EditTask() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { getTaskById, editTask } = useContext(TaskContext);
  
  const task = useMemo(() => getTaskById(id), [id, getTaskById]);

  if (!task) {
    return (
      <div className="edit-task-page">
        <div className="edit-task-container">
          <div className="error-state">
            <h1>❌ Tarefa não encontrada</h1>
            <p>A tarefa que você está tentando editar não existe.</p>
            <button 
              className="btn btn-primary"
              onClick={() => navigate('/')}
            >
              Voltar para Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handleSubmit = (formData) => {
    editTask(task.id, formData);
    navigate('/');
  };

  return (
    <div className="edit-task-page">
      <div className="edit-task-container">
        <h1>✏️ Editar Tarefa</h1>
        <TaskForm onSubmit={handleSubmit} initialTask={task} isEditing={true} />
      </div>
    </div>
  );
}
