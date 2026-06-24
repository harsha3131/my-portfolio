/* Compose the app. */
function App() {
  const [visitor, setVisitor] = React.useState(window.loadVisitor());
  return (
    <React.Fragment>
      <Cursor />
      <Background3D />
      <div className="bg-veil" />
      <VisitorGate onSet={setVisitor} />
      <Nav visitor={visitor} />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Chat />
        <Skills />
        <ResumeSec />
        <Scheduler visitor={visitor} />
      </main>
      <Footer />
    </React.Fragment>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<App />);
