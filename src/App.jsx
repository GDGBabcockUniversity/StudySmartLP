import { BiRightArrowCircle } from "react-icons/bi";
import {
  FileSpreadsheet,
  Scale,
  Monitor,
  UsersRound,
  LineChart,
  Cog,
  Sprout,
  Wrench,
  Brain,
  Stethoscope,
  Building2,
  Scroll,
} from "lucide-react";
import notebookIllustration from "./assets/Notes.png";
import googleDevelopersLogo from "./assets/google-developers-svgrepo-com 1.png";

const courseChips = [
  {
    label: "Accounting",
    Icon: FileSpreadsheet,
    color: "#F9AB0026",
    textColor: "#F9AB00",
  },
  { label: "Law", Icon: Scale, color: "#FCE3E1", textColor: "#EA4335" },
  {
    label: "Computer Science",
    Icon: Monitor,
    color: "#E1EBFF",
    textColor: "#4285F4",
  },
  {
    label: "Mass communication",
    Icon: UsersRound,
    color: "#DDF4DA",
    textColor: "#34A853",
  },
  {
    label: "Economics",
    Icon: LineChart,
    color: "#EA433526",
    textColor: "#EA4335",
  },
  {
    label: "Software Engineering",
    Icon: Cog,
    color: "#367CFF26",
    textColor: "#4285F4",
  },
];

const courseChips2 = [
  {
    label: "Agriculture",
    Icon: Sprout,
    color: "#E1F2E5",
    textColor: "#34A853",
  },
  {
    label: "Mechanical Engineering",
    Icon: Wrench,
    color: "#EA433526",
    textColor: "#EA4335",
  },
  { label: "ILD", Icon: Brain, color: "#FEF2D9", textColor: "#F9AB00" },
  {
    label: "Nursing",
    Icon: Stethoscope,
    color: "#E1EBFF",
    textColor: "#4285F4",
  },
  {
    label: "Architecture",
    Icon: Building2,
    color: "#E1F2E5",
    textColor: "#34A853",
  },
  { label: "History", Icon: Scroll, color: "#FEF2D9", textColor: "#F9AB00" },
];

const CourseChip = ({ label, Icon, color, textColor }) => (
  <span
    className="inline-flex items-center justify-center gap-2 rounded-[20px] px-5 py-[15px] sm:text-xl"
    style={{ backgroundColor: color }}
  >
    <span
      aria-hidden="true"
      className="text-sm sm:text-lg font-medium"
      style={{ color: textColor }}
    >
      {label}
    </span>
    <Icon
      className="h-4 w-4 sm:h-5 sm:w-5"
      strokeWidth={2.5}
      style={{ color: textColor }}
    />
  </span>
);

const App = () => (
  <main className="w-full bg-white p-8 md:p-12 flex flex-col gap-10">
    <section className="flex flex-col-reverse items-center gap-10 lg:flex-row lg:items-center lg:gap-12">
      <div className="w-full max-w-xl text-center lg:text-left">
        <h1 className="mt-3 text-4xl font-medium text-[#1E1E1E] sm:text-[100px]">
          Study<span className="text-[#35a83b]">Smart</span>
        </h1>
        <div className="text-sm sm:text-[32px] font-normal flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-2">
          <p>Brought to you from</p>
          <div className="inline-flex items-center gap-2">
            <img
              src={googleDevelopersLogo}
              alt="Google Developer Group"
              className="h-8 w-8"
            />
            <div>
              <p className="sm:text-base text-[#1E1E1E]">
                Google Developer Group
              </p>
              <p className="sm:text-sm text-[#4285F4]">Babcock University</p>
            </div>
          </div>
        </div>
        <p className="mt-4 sm:text-3xl font-light font-product-light leading-relaxed text-[#1E1E1E]">
          Your personalized academic hub for course-specific notes, past
          questions, and smart flashcards.
        </p>
        <button
          onClick={() => {}}
          className="mt-6 inline-flex items-center gap-2 rounded-[20px] bg-[#367CFF26] px-6 py-3 sm:text-2xl text-[#4285F4] hover:bg-[#4285F4] hover:text-white cursor-pointer"
        >
          Start Studying Smarter
          <span aria-hidden="true">
            <BiRightArrowCircle />
          </span>
        </button>
      </div>
      <div className="flex w-full justify-end">
        <img
          src={notebookIllustration}
          alt="Student holding a pencil writing on a notebook"
          className="w-full sm:h-[624px] max-w-sm sm:max-w-[650px]"
        />
      </div>
    </section>

    <section className="text-center">
      <h2 className="sm:text-3xl font-product-light text-[#1E1E1E] md:text-2xl">
        All your courses at the tip of your fingers
      </h2>
      <div className="mt-6 grid grid-cols-2 gap-6 sm:flex justify-center flex-wrap">
        {courseChips.map((chip) => (
          <CourseChip key={chip.label} {...chip} />
        ))}
      </div>
      <div className="mt-6 grid grid-cols-2 gap-6 sm:flex justify-center flex-wrap">
        {courseChips2.map((chip) => (
          <CourseChip key={chip.label} {...chip} />
        ))}
      </div>
    </section>
  </main>
);

export default App;
