import NumberGame from "./number-game";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-800 font-sans">
      <div className="flex flex-col gap-4">
        <h1 className="text-3xl text-white mb-8">What is the magic number?</h1>
        <NumberGame />
      </div>
    </div>
  );
}
