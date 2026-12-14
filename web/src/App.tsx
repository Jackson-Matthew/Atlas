import { Button } from "@/components/ui/button";

function App() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-4">
      <h1 className="text-3xl font-bold">Atlas</h1>
      <Button onClick={() => alert("It works!")}>Click me</Button>
    </div>
  );
}

export default App;