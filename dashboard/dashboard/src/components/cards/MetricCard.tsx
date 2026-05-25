type MetricCardProps = {
  title: string
  value: string
}

export default function MetricCard({
  title,
  value,
}: MetricCardProps) {
  return (
    <div className="bg-[#1E1E1E] p-5 rounded-2xl border border-zinc-800">
      
      <p className="text-zinc-400 mb-2">
        {title}
      </p>

      <h3 className="text-3xl font-bold">
        {value}
      </h3>

    </div>
  )
}