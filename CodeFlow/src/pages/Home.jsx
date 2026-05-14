import React from 'react';
import { challenges } from '../data/challenges';
import ChallengeCard from '../components/ChallengeCard';
import OutputPanel from '../components/OutputPanel';
import Workspace from '../components/Workspace';
import CodeBlocks from '../components/CodeBlocks';

export default function Home() {
  const [challengeIndex, setChallengeIndex] = React.useState(0);

  const currentChallenge = challenges[challengeIndex];

  const [workspace, setWorkspace] = React.useState([]);
  const [message, setMessage] = React.useState(
    'Arrange the blocks and press Run!'
  );
  const [output, setOutput] = React.useState('');

  const addBlock = (block) => {
    setWorkspace([...workspace, block]);
  };
  const removeBlock = (index) => {
    const updated = [...workspace];
    updated.splice(index, 1);
    setWorkspace(updated);
  };

  const moveBlock = (index, direction) => {
    const updated = [...workspace];
    const newIndex = index + direction;

    if (newIndex < 0 || newIndex >= updated.length) return;

    [updated[index], updated[newIndex]] = [updated[newIndex], updated[index]];

    setWorkspace(updated);
  };

  const runCode = () => {
    const isCorrect =
      JSON.stringify(workspace) ===
      JSON.stringify(currentChallenge.correctOrder);
    if (isCorrect) {
      setMessage('Correct! Your code runs successfully.');
      setOutput(currentChallenge.output);
    } else {
      setMessage('Something is wrong with your structure.');
      setOutput('Error detected.');
    }
  };

  const nextChallenge = () => {
    if (challengeIndex < challenges.length - 1) {
      setChallengeIndex(challengeIndex + 1);
      setWorkspace([]);
      setOutput('');
      setMessage('Arrange the blocks and press Run!');
    }
  };

  return (
    <div className="min-h-screen bg-[#9FE3D7] p-6 font-sans flex flex-col gap-6">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-[#0B5563]">
          C Coding Adventure
        </h1>
        <p className="text-lg text-[#155E63] mt-2">
          Learn C Programming Through Drag & Drop
        </p>
      </div>

      <ChallengeCard
        title={currentChallenge.title}
        description={currentChallenge.description}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <OutputPanel output={output} message={message} />

        <Workspace
          workspace={workspace}
          moveBlock={moveBlock}
          removeBlock={removeBlock}
          runCode={runCode}
        />

        <CodeBlocks
          blocks={currentChallenge.blocks}
          addBlock={addBlock}
        />
      </div>

      <div className="flex justify-center gap-4">
        <button
          onClick={nextChallenge}
          className="bg-[#FF9F1C] text-white px-6 py-3 rounded-2xl shadow-lg hover:scale-105 transition"
        >
          Next Challenge
        </button>
      </div>
    </div>
  );
}