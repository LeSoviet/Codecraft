import Header from "@/components/Header";
import Projects from "@/components/Projects";

const ProjectsPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <Projects />
      </main>
    </div>
  );
};

export default ProjectsPage;