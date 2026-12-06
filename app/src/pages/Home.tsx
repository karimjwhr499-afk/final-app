import { useEffect, useRef, useState } from "react";
import Header from "../components/Header";
import Container from "../components/Re-UsableCom/Container";
import { useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";
import img from "../assets/qahwa-hero-packs-chico-768x618.png";
export default function Home() {
  const [searchPatams] = useSearchParams();
  const [translate, settranslate] = useState({
    x: 50,
    y: 50,
  });

  useEffect(() => {
    const test = (e: any) => {
      settranslate({
        x: e.clientX * 0.05,
        y: e.clientY * 0.05,
      });
    };

    window.addEventListener("mousemove", test);
  }, []);

  useEffect(() => {
    const status = searchPatams.get("status");

    if (status == "noAuth") {
      toast.warning("must be Loginig");
    }
  }, []);
  return (
    <Container>
      <Header />
      <div className="flex items-center justify-center h-100   relative mt-80">
        <img
          style={{
            position: "absolute",
            transform: ` translate( ${translate.x}px , ${translate.y}px ) `,
            transition: "linear 0.1s",
            pointerEvents: "none",
          }}
          className={`   w-100 h-100 object-contain`}
          src={img}
          alt=""
        />
      </div>
    </Container>
  );
}
