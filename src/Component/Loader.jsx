import { useEffect, useState } from "react";
import Logo from "./Logo";

const Loader = () => {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setDone(true), 2500);
    return () => clearTimeout(timer);
  }, []);

  if (done) return null;

  return (
    <div className="loader" role="status" aria-label="Loading Trip Around Atlas">
      <Logo className="w-24 h-24" />
      <p className="font-display text-3xl mt-5">Trip Around Atlas</p>
      <span className="loader-line" />
    </div>
  );
};

export default Loader;
