import Header from "../../components/header";

export default function ProfileLayout({ children }) {
  return (
    <div className="h-screen bg-background text-foreground font-sans relative overflow-hidden flex flex-col">

      <Header />

      {children}
    </div>
  );
}
