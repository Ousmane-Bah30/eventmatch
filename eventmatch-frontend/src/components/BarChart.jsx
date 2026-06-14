function BarChart({ data, tone }) {
  const max = Math.max(1, ...data.map((item) => item.value));

  return (
    <div className="bar-chart">
      {data.map((item, index) => {
        const height = item.value === 0 ? 4 : Math.round((item.value / max) * 76);

        return (
          <div className="bar-wrap" key={item.label}>
            <div className="bar-value">{item.value}</div>
            <div
              className={`bar bar-${tone}`}
              style={{ height: `${height}px`, animationDelay: `${index * 0.08}s` }}
            />
            <div className="bar-label">{item.label}</div>
          </div>
        );
      })}
    </div>
  );
}

export default BarChart;
