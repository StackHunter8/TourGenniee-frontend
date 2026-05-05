import React, { useEffect } from "react";

const Chatbot= () => {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://www.noupe.com/embed/019aedc7ab72729ba68fe4e6b0fad3febe0a.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <div>
     
    </div>
  );
};

export default Chatbot;
