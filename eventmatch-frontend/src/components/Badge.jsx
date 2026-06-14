function Badge({ tone = 'blue', children }) {
  return <span className={`badge badge-${tone}`}>{children}</span>;
}

export default Badge;
