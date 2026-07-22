export default function StrengthWeakness({
  title,
  items,
  color,
}) {
  return (
    <div className="rounded-3xl bg-white/5 border border-white/10 p-8">

      <h2 className={`text-2xl font-bold ${color}`}>
        {title}
      </h2>

      <ul className="mt-6 space-y-3">

        {items.map((item, index) => (

          <li key={index} className="text-slate-300">

            • {item}

          </li>

        ))}

      </ul>

    </div>
  );
}
