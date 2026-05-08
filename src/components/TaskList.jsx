import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { TaskContext } from '../context/TaskContext';
import './TaskList.css';

export default function TaskList() {
  const { tasks, removeTask } = useContext(TaskContext);

  const getPriorityClass = (priority) => {
    return `priority-${priority}`;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  };

  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📭</div>
        <h2>Nenhuma tarefa criada ainda!</h2>
        <p>Comece a adicionar tarefas para gerenciá-las.</p>
        <Link to="/add-task" className="btn btn-primary">
          Criar Primeira Tarefa
        </Link>
      </div>
    );
  }

  return (
    <div className="task-list">
      <h2>Minhas Tarefas ({tasks.length})</h2>
      <div className="tasks-grid">
        {tasks.map(task => (
          <div key={task.id} className={`task-card ${getPriorityClass(task.priority)}`}>
            <div className="task-header">
              <h3>{task.title}</h3>
              <span className={`priority-badge ${task.priority}`}>
                {task.priority === 'low' && 'Baixa'}
                {task.priority === 'medium' && 'Média'}
                {task.priority === 'high' && 'Alta'}
              </span>
            </div>

            {task.description && (
              <p className="task-description">{task.description}</p>
            )}

            <div className="task-meta">
              <span className="task-date">
                📅 {formatDate(task.createdAt)}
              </span>
            </div>

            <div className="task-actions">
              <Link to={`/edit-task/${task.id}`} className="btn btn-secondary">
                ✏️ Editar
              </Link>
              <button
                onClick={() => removeTask(task.id)}
                className="btn btn-danger"
              >
                🗑️ Deletar
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
