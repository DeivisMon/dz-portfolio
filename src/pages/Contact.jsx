import { useResponsive } from "../hooks/useResponsive";
import PageSlideInTransitions from "../components/layout/PageSlideInTransitions";
import ContactComponent from "../components/InfoComonent";
import WiperDesktop from "../components/layout/WiperDesktop";
import WiperMobile from "../components/layout/WiperMobile";

export default function Contact() {
  const { isTouchDevice } = useResponsive();

  return (
    <>
      <PageSlideInTransitions>
        <ContactComponent />
      </PageSlideInTransitions>
      {!isTouchDevice ? <WiperDesktop /> : <WiperMobile />}
    </>
  );
}
