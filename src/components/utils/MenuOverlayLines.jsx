export default function MenuOverlayLines() {
  return (
    <div>
      <div className="fixed  inset-0 flex h-full w-full justify-center [transform:skew(-13deg)_translateX(25%)] group-hover/menu:duration-800 group-hover/menu:[transform:skew(-13deg)_translateX(-57.5%)]">
        <div className="relative h-[100%] w-42 xl:w-64 bg-white/1 mix-blend-difference"></div>
      </div>
      <div className="absolute  inset-0 flex h-full w-full justify-center [transform:skew(-13deg)_translateX(0%)] group-hover/menu:duration-800 group-hover/menu:[transform:skew(-13deg)_translateX(-57.5%)]">
        <div className="relative h-[100%] w-42 xl:w-64 bg-white/1 mix-blend-difference"></div>
      </div>
      <div className="absolute  inset-0 flex h-full w-full justify-center [transform:skew(-13deg)_translateX(-25%)] group-hover/menu:duration-800 group-hover/menu:[transform:skew(-13deg)_translateX(-57.5%)]">
        <div className="relative h-[100%] w-42 xl:w-64 bg-white/1 mix-blend-difference"></div>
      </div>
      <div className="absolute  inset-0 flex h-full w-full justify-center [transform:skew(-13deg)_translateX(50%)] group-hover/menu:duration-800 group-hover/menu:[transform:skew(-13deg)_translateX(-57.5%)]">
        <div className="relative h-[100%] w-42 xl:w-64 bg-white/1 mix-blend-difference"></div>
      </div>
      <div className="absolute  inset-0 flex h-full w-full justify-center [transform:skew(-13deg)_translateX(-50%)] group-hover/menu:duration-800 group-hover/menu:[transform:skew(-13deg)_translateX(-57.5%)]">
        <div className="relative h-[100%] w-42 xl:w-64 bg-white/1 mix-blend-difference"></div>
      </div>
      <div className="absolute  inset-0 flex h-full w-full justify-center [transform:skew(-13deg)_translateX(-75%)] group-hover/menu:duration-800 group-hover/menu:[transform:skew(-13deg)_translateX(-57.5%)]">
        <div className="relative h-[100%] w-42 xl:w-64 bg-white/1 mix-blend-difference"></div>
      </div>
      <div className="absolute  inset-0 flex h-full w-full justify-center [transform:skew(-13deg)_translateX(75%)] group-hover/menu:duration-800 group-hover/menu:[transform:skew(-13deg)_translateX(-57.5%)]">
        <div className="relative h-[100%] w-42 xl:w-64 bg-white/1 mix-blend-difference"></div>
      </div>
    </div>
  );
}
