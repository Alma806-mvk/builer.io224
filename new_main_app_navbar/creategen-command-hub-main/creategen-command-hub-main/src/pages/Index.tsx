import TopNav from "@/components/topnav/TopNav";
import { useEffect } from "react";

const Index = () => {
  useEffect(() => {
    document.title = "CreateGen Studio — Command Center";
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <TopNav />
      <main className="container pt-24 pb-12">
        <h1 className="text-3xl font-semibold mb-3">CreateGen Studio Command Center</h1>
        <p className="text-muted-foreground max-w-2xl">
          Welcome to your minimalist powerhouse. Use the top navigation to create, analyze, and plan — or hit Ctrl+K to search.
        </p>
      </main>
    </div>
  );
};

export default Index;
