import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import Glance from "./components/Glance.jsx";
import Award from "./components/Award.jsx";
import Story from "./components/Story.jsx";
import BlueLight from "./components/BlueLight.jsx";
import TbAudit from "./components/TbAudit.jsx";
import Publications from "./components/Publications.jsx";
import Credentials from "./components/Credentials.jsx";
import Contact from "./components/Contact.jsx";

export default function App() {
  // The page is drawn by JavaScript, so a shared link such as /#award has nothing to scroll to
  // until now. Jump to it once the sections exist.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#story">Skip to the story</a>
      <Nav />
      <main>
        <Hero />
        <Glance />
        <Award />
        <Story />
        <div id="research">
          <BlueLight />
          <TbAudit />
        </div>
        <Publications />
        <Credentials />
      </main>
      <Contact />
    </MotionConfig>
  );
}
