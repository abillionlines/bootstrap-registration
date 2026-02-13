import "./App.css";
import { Container } from "react-bootstrap";
import Navigation from "./components/Navigation";
import RegistrationForm from "./components/RegistrationForm";
import UserTable from "./components/UserTable";
import Gallery from "./components/Gallery";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navigation />

      <Container className="my-5">
        <h1 className="text-center mb-4">User Registration</h1>

        <RegistrationForm />
        <UserTable />
        <Gallery />
      </Container>

      <Footer />
    </>
  );
}

export default App;
