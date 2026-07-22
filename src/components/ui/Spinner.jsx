// Simple centered loading spinner, used while dummy data "loads"
function Spinner({ label = 'Loading...' }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16">
      <div className="spinner" />
      {label && <p className="text-sm text-gray-500">{label}</p>}
    </div>
  )
}

export default Spinner
