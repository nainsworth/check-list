const FLAKE_COUNT = 50;

export default function Snow() {
  return (
    <div className="snow-container" aria-hidden="true">
      <div className="initial-snow">
        {Array.from({ length: FLAKE_COUNT }, (_, i) => (
          <div key={i} className="snow">
            &#10052;
          </div>
        ))}
      </div>
    </div>
  );
}
