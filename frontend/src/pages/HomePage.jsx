import Button from "../components/Button";
function HomePage() {
    const linkDir = {
        links: ["signin", "Start", 'dashboard'],
    };
    return (

        <>
            <div className="min-h-screen bg-black items-start justify-center">
                <div className="text-white font-thin drop-shadow-amber-50 font-extralight text-center text-8xl pt-40 ">
                    Code and Collab
                </div>
                <Button link={linkDir} />
                <div>
                    <div className="text-center text-white pt-13 text-2xl">
                        <p className="font-extralight">Collab with your friend</p>
                        <p className="font-extralight">and compete</p>
                    </div>
                </div>
            </div>
            <div className="guide min-h-screen bg-black flex flex-col items-center justify-start py-10">
                <div className="heading text-white text-6xl text-center font-thin mb-10">
                    Guide
                </div>
                <div className="guide-bord flex items-center justify-center w-full">
                    <div className="relative w-[50%] h-[calc(100vh-10rem)] p-[4px] rounded-lg bg-gradient-to-r from-[#6185FE] to-[#0F1D4D]">
                        <div className="rounded-lg overflow-hidden w-full h-full bg-white">
                            <video
                                className="w-full h-full object-cover"
                                autoPlay
                                loop
                                muted
                                playsInline
                            >
                                <source src="./video1.mp4" type="video/mp4" />
                                Your browser does not support the video tag.
                            </video>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
export default HomePage;