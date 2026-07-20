export default function ProgressBar({ progress }) {

  return (
    <div className="w-full mb-12">

      <div className="w-full h-[2px] bg-white/5 rounded-full overflow-hidden">

        <div
          className="h-full bg-white/40 rounded-full transition-all duration-700 ease-out"
          style={{
            width: `${progress}%`,
          }}
        />

      </div>

    </div>
  );
}