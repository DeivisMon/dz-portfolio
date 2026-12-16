import { useResponsive } from "../hooks/useResponsive";
import PageSlideInTransitions from "../components/layout/PageSlideInTransitions";
import PhotographerAbout from "../components/AboutMeComponent";
import WiperDesktop from "../components/layout/WiperDesktop";
import WiperMobile from "../components/layout/WiperMobile";

export default function AboutMe() {
  const { isResponsive } = useResponsive();

  return (
    <>
      <PageSlideInTransitions>
        <PhotographerAbout />
      </PageSlideInTransitions>
      {!isResponsive ? <WiperDesktop /> : <WiperMobile />}
    </>
  );
}
