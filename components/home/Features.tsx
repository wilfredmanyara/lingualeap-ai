import Chat from "@/constants/icons/Chat";
import Globe from "@/constants/icons/Globe";
import Lession from "@/constants/icons/Lession";

const Features = () => {
  return (
    <section className="features">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight">
            Why LinguaLeap AI?
          </h2>
          <p className="features-p">
            Go beyond flashcards and textbooks with a truly interactive learning
            experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          <div className="text-center p-6 bg-slate-100 dark:bg-slate-800 rounded-2xl">
            <div className="flex justify-center mb-4">
              <div className="p-4 bg-primary rounded-full">
                <Lession />
              </div>
            </div>
            <h3 className="text-xl font-semibold mb-2">
              Tailored Lesson Plans
            </h3>
            <p className="text-slate-500 dark:text-slate-400">
              Generate lessons on any topic you choose, perfectly matched to
              your proficiency level from beginner to fluent.
            </p>
          </div>
          <div className="text-center p-6 bg-slate-100 dark:bg-slate-800 rounded-2xl">
            <div className="flex justify-center mb-4">
              <div className="p-4 bg-primary rounded-full">
                <Chat />
              </div>
            </div>
            <h3 className="text-xl font-semibold mb-2">Real-World Practice</h3>
            <p className="text-slate-500 dark:text-slate-400">
              Chat with an advanced AI tutor that provides instant feedback,
              corrections, and encouragement.
            </p>
          </div>
          <div className="text-center p-6 bg-slate-100 dark:bg-slate-800 rounded-2xl">
            <div className="flex justify-center items-center mb-4">
              <div className="p-4 bg-primary rounded-full">
                <Globe />
              </div>
            </div>
            <h3 className="text-xl font-semibold mb-2">Explore Languages</h3>
            <p className="text-slate-500 dark:text-slate-400">
              Start your journey in Spanish, French, German, and many more. New
              languages are added regularly.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
