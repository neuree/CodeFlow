export default function ChallengeCard({ title, description }) {
  return (
    <div className="bg-white/40 backdrop-blur-md rounded-3xl p-5 shadow-lg border border-white/30">
      <h2 className="text-2xl font-bold text-[#0B5563] mb-2">
        Challenge: {title}
      </h2>

      <p className="text-[#155E63]">{description}</p>
    </div>
  );
}