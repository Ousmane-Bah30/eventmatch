function Avatar({ initials, tone = 'blue' }) {
  return <div className={`avatar avatar-${tone}`}>{initials}</div>;
}

export default Avatar;
