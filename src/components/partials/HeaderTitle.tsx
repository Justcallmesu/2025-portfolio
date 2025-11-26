import dayjs from "dayjs";
import { useEffect, useRef, useState } from "react";

function HeaderTitle() {
  const [time, setTime] = useState(Date.now());

  const frameRef = useRef<number>(0);

  useEffect(() => {
    const updateTime = () => {
      setTime(Date.now());
      frameRef.current = requestAnimationFrame(updateTime);
    };

    frameRef.current = requestAnimationFrame(updateTime);

    return () => cancelAnimationFrame(frameRef.current);
  }, []);

  return (
    <section className="navbar_header-section">
      <p className="navbar_header-title">
        ./Su - {dayjs(time).format("HH:mm:ss")}
      </p>
    </section>
  );
}

export default HeaderTitle;
