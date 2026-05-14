export default function Workspace({
  workspace,
  moveBlock,
  removeBlock,
  runCode
}) {
  return (
    <div className="bg-white/40 rounded-3xl p-5 shadow-lg border border-white/30 min-h-[350px] flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-2xl font-bold text-[#0B5563]">
          Build Your Code
        </h3>

        <button
          onClick={runCode}
          className="bg-[#FF9F1C] hover:scale-105 transition rounded-full w-14 h-14 text-white text-2xl shadow-lg"
        >
          ▶
        </button>
      </div>

      <div className="flex-1 bg-[#D9FFF7] rounded-2xl p-4 border-4 border-dashed border-[#5BC8AF] flex flex-col gap-3 overflow-auto">
        {workspace.length === 0 && (
          <p className="text-[#4A7B7B] text-center mt-10">
            Tap blocks below to build your code.
          </p>
        )}

        {workspace.map((block, index) => (
          <div
            key={index}
            className="bg-[#6EE7C8] rounded-2xl p-3 shadow flex items-center justify-between"
          >
            <span className="font-mono text-[#083B42] text-sm">
              {block}
            </span>

            <div className="flex gap-2">
              <button
                onClick={() => moveBlock(index, -1)}
                className="bg-white rounded-lg px-2 py-1"
              >
                ↑
              </button>

              <button
                onClick={() => moveBlock(index, 1)}
                className="bg-white rounded-lg px-2 py-1"
              >
                ↓
              </button>

              <button
                onClick={() => removeBlock(index)}
                className="bg-[#FF6B6B] text-white rounded-lg px-2 py-1"
              >
                ✕
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}