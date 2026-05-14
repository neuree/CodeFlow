export default function CodeBlocks({ blocks, addBlock }) {
  return (
    <div className="bg-white/40 rounded-3xl p-5 shadow-lg border border-white/30 min-h-[350px]">
      <h3 className="text-2xl font-bold text-[#0B5563] mb-4">
        Code Blocks
      </h3>

      <div className="flex flex-col gap-4">
        {blocks.map((block, index) => (
          <button
            key={index}
            onClick={() => addBlock(block)}
            className="bg-[#C7F36B] hover:translate-x-1 transition rounded-2xl p-4 text-left shadow-lg border-b-4 border-[#7EA62E] font-mono text-[#304900]"
          >
            {block}
          </button>
        ))}
      </div>
    </div>
  );
}