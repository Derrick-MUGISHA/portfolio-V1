import TextType from '../ui/TextType';

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden z-10 mx-auto flex flex-col lg:flex-row">
      {/* Main Container */}
      <div className="relative flex w-full flex-col items-center px-6 pt-10 lg:w-1/2 lg:px-12 bg-[#D9D9D9] text-black border-r-2 border-gray-300">
        <span className="text-center text-2xl font-bold lg:text-3xl bg-[#D9D9D9] rounded-full px-4 py-2 border-2 border-gray-500">
          <TextType
            text={['Text typing effect', 'for your websites', 'Happy coding!']}
            typingSpeed={75}
            pauseDuration={1500}
            showCursor
            cursorCharacter="_"
            texts={[
              'Welcome to React Bits! Good to see you!',
              'Build some amazing experiences!',
            ]}
            deletingSpeed={50}
            variableSpeedEnabled={false}
            variableSpeedMin={60}
            variableSpeedMax={120}
            cursorBlinkDuration={0.5}
          />
        </span>

        <div className=""></div>
      </div>

      {/* RIGHT SIDE */}
      <div className="relative flex w-full items-center justify-center lg:w-1/2"></div>
    </section>
  );
}
