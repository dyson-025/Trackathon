export default function BackgroundGlow() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none select-none">

      <div className="absolute bottom-[-20%] right-[-10%] w-[700px] h-[700px] bg-red-900/19 rounded-full blur-[90px]" />

      
      <div className="absolute top-[30%] left-[-15%] w-[500px] h-[500px] bg-neutral-500/19 rounded-full blur-[90px]" />

      <div className="absolute inset-0 bg-gradient-to-b from-[#030005] via-transparent to-[#030005] opacity-80" />
    </div>
  );
}
