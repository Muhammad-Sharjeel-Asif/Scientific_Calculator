import Calculator from "./calculator";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center font-sans">
      <main className="flex flex-col items-center justify-center">
        <Calculator />
      </main>
    </div>
  );
}
