export default function Loader({ text = 'Loading...' }) {
  return (
    <div className="d-flex flex-column justify-content-center align-items-center py-5 my-4">
      <div className="spinner-border text-main" role="status" style={{ width: '3rem', height: '3rem' }}>
        <span className="visually-hidden">{text}</span>
      </div>
      <p className="text-muted mt-3 mb-0">{text}</p>
    </div>
  );
}
