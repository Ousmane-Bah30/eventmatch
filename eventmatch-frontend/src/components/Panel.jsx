import { Link } from 'react-router-dom';

function Panel({ title, children, action, actionPath, badge }) {
  return (
    <section className="panel">
      <div className="panel-head">
        <h2>{title}</h2>
        {badge}
        {action && (
          <Link className="ghost-button inline-link" to={actionPath ?? '#'}>
            {action}
          </Link>
        )}
      </div>
      <div className="panel-body">{children}</div>
    </section>
  );
}

export default Panel;
