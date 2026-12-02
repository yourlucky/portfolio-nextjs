import Link from "next/link";
import {FaLinkedin, FaGithub} from "react-icons/fa";
import Image from "next/image";
import DarkMode from "./_component/DarkMode";
import {RESUME_URL} from "./constants";

export default function Home() {
    return (
        <section className="flex flex-col lg:flex-row min-h-screen relative bg-background text-foreground dark:bg-background-dark dark:text-foreground-dark ">
            {/* 좌측 베이지색 영역 (lg 미만에서는 숨김) */}
            <div className="hidden lg:flex w-1/3 flex-col bg-accent-beige dark:bg-accent-charcoal relative">
                <div className="flex items-center p-3">
                    <span className="text-lg p-2">Dark Mode </span> <DarkMode />
                </div>
            </div>

            {/* 컨텐츠 영역 베이지색 외 전체 */}
            <div className="flex-1 flex flex-col gap-8 p-8 sm:p-20 relative">
                {/* 프로필 카드 */}
                <div className="bg-accent-brightbeige dark:bg-accent-lightgray flex flex-col items-center mx-auto w-[300px] max-w-full lg:absolute lg:left-[0%] lg:top-[11%] lg:translate-x-[-90%]">
                    <div className="h-[90%] flex flex-col items-center">
                        <div className="w-40 h-40 rounded-full overflow-hidden mx-auto mt-8 relative">
                            <Image src="/my_pic.jpg" alt="my picture" className="object-cover" fill sizes="160px" />
                        </div>
                        <div className="text-xxl font-bold pt-5 pb-3">Leo Na</div>
                        <div className="w-12 h-0.5 bg-accent-blue dark:bg-white"></div>
                        <div className="text-plus font-light py-8">FULL-STACK ENGINEER</div>
                    </div>
                    {/* 프로필 하단 아이콘 섹션 */}
                    <div className="h-[10%] bg-white dark:bg-black w-full flex justify-center items-center gap-4 py-4">
                        <a
                            href="https://www.linkedin.com/in/leona-dev/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-accent-blue"
                        >
                            <FaLinkedin size={20} color="currentColor" />
                        </a>
                        <a
                            href="https://github.com/yourlucky"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-accent-blue"
                        >
                            <FaGithub size={20} />
                        </a>
                    </div>
                </div>

                {/* 우측 컨텐츠 */}
                <div className="flex flex-col gap-8">
                    {/* Hey There! + 버튼 */}
                    <div className="flex flex-col items-start">
                        {/* 27vw keeps "There!" inside a 320px screen; from 371px up it is the full 100px. */}
                        <div className="text-[length:min(100px,27vw)] leading-[1.1] font-bold">
                            Hey <br /> There!
                        </div>
                        <div className="flex gap-10 mt-4">
                            <a
                                href={RESUME_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="button button-res"
                            >
                                RESUME
                            </a>
                            <Link href="/projects/ai" className="button button-prj">
                                PROJECTS
                            </Link>
                        </div>
                    </div>

                    {/* 나머지 글씨 */}
                    <div className="flex flex-col gap-4">
                        <div className="text-xl font-bold">From Ideas to Impact</div>
                        <div className="text-lg">:Learning, Building, and Shipping Real Systems</div>
                        <p>
                            Based in California, I am a <strong>software engineer</strong> specializing in the
                            intersection of autonomous AI systems and robust enterprise infrastructure. My foundation
                            was built during a six-year tenure at Hyundai Motor Company, where I{" "}
                            <strong>led and shipped production software</strong> at HQ while aligning complex
                            stakeholder needs across <strong>manufacturing equipment</strong>,{" "}
                            <strong>factory operations</strong>, and <strong>software engineering</strong>, designing
                            and operating large-scale distributed systems.
                        </p>

                        <p>
                            After earning a <strong>Master's degree in Computer Science</strong> from UW–Madison, I led
                            a robotics team to a <strong>3rd-place</strong> finish in the <strong>RoboCup</strong> 2023
                            Standard Platform League Challenge Shield, developing real-time{" "}
                            <strong>perception and planning systems in C++</strong>. At AptAmigo, I built
                            production-grade <strong>autonomous AI agents</strong> using{" "}
                            <strong>LLMs and multi-agent workflows</strong> (LangGraph) to automate real estate lead
                            qualification, follow-ups, and agent workflows. Today, at Pirros, I build{" "}
                            <strong>AI that reviews construction drawings</strong>.
                        </p>

                        <p>
                            From <strong>distributed manufacturing platforms</strong> processing terabytes of data
                            annually to <strong>AI agent systems</strong> deployed in real-world environments, I{" "}
                            <strong>design, build, and ship scalable systems</strong> that deliver measurable business
                            impact. Explore my portfolio to see how systems thinking and modern software engineering
                            come together in practice.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
