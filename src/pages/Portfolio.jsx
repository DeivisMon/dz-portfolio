import { useResponsive } from "../hooks/useResponsive";
import PageSlideInTransitions from "../components/layout/PageSlideInTransitions";
import PortfolioComponent from "../components/PortfolioComponent";
import WiperDesktop from "../components/layout/WiperDesktop";
import WiperMobile from "../components/layout/WiperMobile";

export default function Portfolio() {
  const { isResponsive } = useResponsive();

  return (
    <>
      <PageSlideInTransitions>
        <PortfolioComponent />
      </PageSlideInTransitions>
      {!isResponsive ? <WiperDesktop /> : <WiperMobile />}
    </>
  );
}
