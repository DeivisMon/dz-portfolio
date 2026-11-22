import { useResponsive } from "../hooks/useResponsive";
import PageSlideInTransitions from "../components/layout/PageSlideInTransitions";
import IndexComponent from "../components/IndexComponent";
import WiperDesktop from "../components/layout/WiperDesktop";
import WiperMobile from "../components/layout/WiperMobile";

export default function Index() {
  const { isTouchDevice } = useResponsive();

  return (
    <>
      <PageSlideInTransitions>
        <IndexComponent />
      </PageSlideInTransitions>
      {!isTouchDevice ? <WiperDesktop /> : <WiperMobile />}
    </>
  );
}
