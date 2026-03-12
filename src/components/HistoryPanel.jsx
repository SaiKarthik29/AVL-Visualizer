export default function HistoryPanel({ steps }) {

  if (!steps.length) return null

  return (

    <div className="mt-6 text-white text-center">

      <h2 className="text-xl font-bold mb-2">
        Operations
      </h2>

      <div className="bg-white/10 p-4 rounded-lg inline-block text-left">

        {steps.map((step, i) => (
          <div key={i}>
            {step.message}
          </div>
        ))}

      </div>

    </div>

  )
}