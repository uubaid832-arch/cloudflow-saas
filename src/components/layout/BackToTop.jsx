import { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa";

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggle = () => {
      setVisible(window.scrollY > 400);
    };

    window.addEventListener("scroll", toggle);

    return () => window.removeEventListener("scroll", toggle);
  }, []);

  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      {visible && (
        <button
          onClick={scrollTop}
          className="fixed bottom-8 right-8 bg-cyan-500 hover:bg-cyan-600 text-white w-14 h-14 rounded-full shadow-2xl transition z-50"
        >
          <FaArrowUp className="mx-auto" />
        </button>
      )}
    </>
  );
}

export default BackToTop;
