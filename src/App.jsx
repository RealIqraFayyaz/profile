import Education from "./components/Education";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Languages from "./components/Languages";
import ProfileSection from "./components/ProfileSection";
import Projects from "./components/Projects";
import Skills from "./components/Skills";

export default function App(){
  return(
    <>
    <Header/>
    <ProfileSection />
      <Education />
      <Experience />
      <Skills />
      <Projects />
      <Languages />
      <Footer />
    </>
  );
}