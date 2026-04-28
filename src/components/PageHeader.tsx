import { ReactNode } from 'react';

export function PageHeader({ 
  title, 
  description, 
  action,
  icon,
}: { 
  title: string; 
  description?: string; // Добавили типизацию для description
  action?: ReactNode; 
  icon?: ReactNode;
}) {
  return (
    <div className="topbar">
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
        {icon && <span className="title-icon">{icon}</span>}

        <div>
          <h1 className="page-title">{title}</h1>
          {/* Рендерим description, если он передан */}
          {description && (
            <p className="page-description" style={{ color: 'gray', marginTop: '4px' }}>
              {description}
              </p>
            )}
        </div>
      </div>
      {action}
    </div>
  );
}