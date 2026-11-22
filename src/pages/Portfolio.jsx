import { useResponsive } from "../hooks/useResponsive";
import PageSlideInTransitions from "../components/layout/PageSlideInTransitions";
import PortfolioComponent from "../components/PortfolioComponent";
import WiperDesktop from "../components/layout/WiperDesktop";
import WiperMobile from "../components/layout/WiperMobile";

export default function Portfolio() {
  const { isTouchDevice } = useResponsive();

  return (
    <>
      <PageSlideInTransitions>
        <PortfolioComponent />
      </PageSlideInTransitions>
      {!isTouchDevice ? <WiperDesktop /> : <WiperMobile />}
    </>
  );
}
