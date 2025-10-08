import Chart from "../components/Chart";

export default function DashboardPage() {
  return (
    <main className="flex flex-col items-center min-h-screen p-8 gap-6 bg-gray-100">
      <h1 className="text-3xl font-semibold">Dashboard</h1>
      <div className="w-full max-w-5xl">
        <Chart />
      </div>
    </main>
  );
}