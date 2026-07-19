const MESSAGES = [
  "★ FREE SHIPPING OVER Rs. 5,000",
  "★ NEW DROP EVERY FRIDAY",
  "★ MADE IN KARACHI",
  "★ COD AVAILABLE ACROSS PAKISTAN",
  "★ SHIPPED WORLDWIDE",
  "★ #DHAMAALGANG",
];

export default function Marquee() {
  const row = [...MESSAGES, ...MESSAGES, ...MESSAGES];
  return (
    <div className="overflow-hidden border-b-2 border-black bg-[#c6ff3d] py-2 text-black">
      <div className="marquee-track flex w-max whitespace-nowrap">
        {row.map((m, i) => (
          <span
            key={i}
            className="mx-6 font-display text-lg uppercase tracking-wide"
          >
            {m}
          </span>
        ))}
      </div>
    </div>
  );
}
