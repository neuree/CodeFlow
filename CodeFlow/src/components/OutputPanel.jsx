export default function OutputPanel({ output, message }) {
  return (
    <div className="bg-white/40 rounded-3xl p-5 shadow-lg border border-white/30 flex flex-col justify-between min-h-[350px]">
      <div>
        <h3 className="text-2xl font-bold text-[#0B5563] mb-4">
          Output Visualisation
        </h3>

        <div className="bg-[#D9FFF7] rounded-2xl p-4 h-[180px] flex items-center justify-center text-center border-4 border-[#5BC8AF]">
          {output ? (
            <p className="text-xl font-bold text-[#0B5563]">{output}</p>
          ) : (
            <p className="text-[#4A7B7B]">
              Your output will appear here...
            </p>
          )}
        </div>
      </div>

      <div className="mt-4 bg-[#FFF8D9] border-2 border-[#FFD76B] rounded-2xl p-3 text-[#7A5A00] font-medium">
        {message}
      </div>
    </div>
  );
}