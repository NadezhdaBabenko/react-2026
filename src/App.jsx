import Layout from "../src/components/Layout/Layout";
import { LayoutProvider } from "../src/store/LayoutContext.jsx";

function App() {
  return (
    <LayoutProvider>
      <Layout />
    </LayoutProvider>
  );
}

export default App;
