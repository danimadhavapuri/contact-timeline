import ContactForm from "./components/ContactForm";

export default function App() {
  return (
    <div
      className="
        min-h-screen 
        flex items-center justify-center 
        px-6
        bg-gradient-to-br
        from-blue-200/60
        via-slate-200/70
        to-blue-300/60
      "
    >
      <ContactForm />
    </div>
  );
}
