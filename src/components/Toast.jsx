export default function Toast({ message, visible }) {
  return (
    <div role="status" className={`toast ${visible ? 'toast-visible' : ''}`}>
      {message}
    </div>
  );
}
