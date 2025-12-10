import React, { useState } from "react";
import Faq from "./Faq";
import Footer from "./Footer";
import GradientText from "./GradientText";
import ImageBg from "./ImageBg";
import Logomarquee from "./Partners";
import { useInView } from "./useInView";
import AnimatedElement from "./AnimatedElement";
import appStore from "./assets/appStore.svg";
import banner2 from "./assets/banner2.svg";
import banner3 from "./assets/banner3.svg";
import banner4 from "./assets/banner4.svg";
import bannerImg from "./assets/bannerImg.svg";
import demoImg from "./assets/demoImg.svg";
import footerBanner from "./assets/footerBanner.svg";
import googlePlay from "./assets/googleplay.svg";
import lootgoLogo from "./assets/lootgoLogo.svg";
import lootgoCompass from "./assets/lootgo_compass.gif";
import lootieMap from "./assets/lootieMap.svg";
import lootiePointing from "./assets/lootiePointing.svg";
import lootieTicket from "./assets/lootieTicket.svg";
import mob1 from "./assets/mob1.svg";
import mob2 from "./assets/mob2.svg";
import mob3 from "./assets/mob3.svg";
import mob4 from "./assets/mob4.svg";

function App() {
  return (
    <>
      <main className="bg-[#070406] text-white h-full">
        {/* NAVBAR */}
        <div className="fixed w-full left-0 px-30 right-0 mt-2 z-100 rounded-full overflow-hidden max-lg:px-10 max-md:px-4 ">
          <nav className="  bg-white/20 rounded-full backdrop-blur-xl">
            <div className="flex justify-between items-center max-w-7xl mx-auto w-full p-4 max-md:p-2">
              <img src={lootgoLogo} alt="" className="max-md:w-25" />
              <a
                href="https://linktr.ee/lootgo_official"
                className="bg-white text-black font-semibold px-4 py-2 rounded-3xl max-md:px-2 max-md:py-1.5"
              >
                Download
              </a>
            </div>
          </nav>
        </div>

        {/* NAVBAR END */}
        <div className="">
          {/* BANNER */}
          <ImageBg
            img={bannerImg}
            className="min-h-[90vh] flex items-center justify-center "
          >
            <div className=" flex flex-col items-start justify-center h-full">
              <div className="w-[50%] flex flex-col gap-2 max-lg:w-[60%] max-md:w-full">
                <h1 className="text-7xl font-bold animate-fade-in-down max-lg:text-5xl max-sm:text-5xl">
                  Real World{" "}
                  <GradientText
                    text="Treasure"
                    className="text-7xl max-lg:text-5xl max-sm:text-5xl"
                  />{" "}
                  Hunt
                </h1>
                <AnimatedElement className="animate-fade-in-up">
                  <p className="animate-fade-in-up">
                    LootGO is a free walk-to-earn mobile app that turns your
                    daily steps into exciting rewards. Explore your
                    neighborhood, discover hidden treasures, and earn real
                    crypto while you walk. Every step brings you closer to
                    amazing prizes and exclusive NFTs.
                  </p>
                </AnimatedElement>
                <div className="w-full flex gap-4">
                  <a
                    href="https://linktr.ee/lootgo_official"
                    className="cursor-pointer bg-white text-black font-bold px-4 py-2 rounded-3xl btn-animated animate-fade-in-up"
                    style={{ animationDelay: "0.4s" }}
                  >
                    Download
                  </a>
                  <a
                    href="https://youtu.be/7eSjoEpZ2vk?list=TLGGdK-qMWGfNFgxMDEyMjAyNQ"
                    className="cursor-pointer bg-linear-to-br from-[#FEC01D] to-[#72FF56] text-black px-4 py-2 rounded-3xl font-bold btn-animated animate-fade-in-up btn-shimmer"
                    style={{ animationDelay: "0.5s" }}
                  >
                    Watch Demo
                  </a>
                </div>
              </div>
            </div>
            <img
              src={lootiePointing}
              alt=""
              className="-bottom-10 right-30 absolute animate-float img-hover-zoom max-lg:right-10 max-lg:scale-85 max-md:scale-50 max-md:-right-10 max-md:-bottom-25"
            />
          </ImageBg>
          {/* BANNER END */}

          {/* ABOUT LOOTGO */}
          <ImageBg className="h-full">
            <div className="grid grid-cols-2 gap-6 items-center z-100 py-20 max-md:grid-cols-1">
              <div className=" h-full flex justify-center">
                <img
                  src={demoImg}
                  alt=""
                  className="bg-cover bg-center w-[600px] animate-fade-in-left img-hover-zoom"
                />
              </div>
              <div className="flex flex-col gap-4">
                <GradientText
                  text="FAST AND EASY"
                  className="header-animated max-md:text-4xl"
                  style={{ animationDelay: "0.2s" }}
                />
                <AnimatedElement className="animate-fade-in-up">
                  <p className="animate-fade-in-up">
                    LootGO is a free walk-to-earn mobile app turning your daily
                    life into a treasure hunt for rewards. Imagine if Pokémon GO
                    let you win real crypto. <br />
                    <br />
                    LootGO is a walk-to-earn mobile game that turns your steps
                    into a real-world crypto treasure hunt. <br />
                    <br />
                    Everyday steps turn into crypto rewards, NFTs, and surprise
                    treasure chests—with jackpots hidden across the map waiting
                    to be claimed. Treasure hunting is universal - instantly
                    familiar across every culture. Whether you're in Tokyo,
                    Toronto, or Istanbul, everyone understands the thrill of
                    discovery.
                    <br />
                    <br />
                    <span
                      className="font-mono text-animated"
                      style={{ animationDelay: "0.5s" }}
                    >
                      Just Walk, Collect, and Win.
                    </span>
                  </p>
                </AnimatedElement>
              </div>
            </div>
          </ImageBg>
          {/* ABOUT END */}
          {/* EARN REWARDS */}
          <ImageBg img={banner2}>
            <div className="flex flex-col py-10 justify-center">
              <GradientText
                text="EARN REWARDS "
                className="header-animated max-md:text-4xl"
              />
              <GradientText
                text="FAST AND EASY"
                className="header-animated max-md:text-4xl"
                style={{ animationDelay: "0.2s" }}
              />
              <AnimatedElement className="animate-fade-in-up w-[50%] max-md:w-full">
                <p className="animate-fade-in-up ">
                  Earn cryptocurrency, NFTs, and exclusive rewards by completing
                  in-game challenges. Unlock achievements, participate in
                  special events, and climb the leaderboards to unlock premium
                  rewards. Every achievement brings you closer to rare treasures
                  and limited edition collectibles.
                </p>
              </AnimatedElement>
            </div>
            <img
              src={lootieMap}
              alt=""
              className="absolute -bottom-10 right-30 animate-float img-hover-zoom max-lg:right-10 max-lg:scale-80 max-md:scale-40 max-md:-right-15 max-md:-bottom-32"
            />
          </ImageBg>
          {/* EARN REWARDS END */}
          {/* ADVENTURE */}
          <ImageBg className="">
            <div className="flex flex-col items-center my-20 max-md:my-10">
              <GradientText
                text="BEGIN YOUR ADVENTURE"
                className="header-animated max-md:text-4xl max-md:text-center"
              />
              <div className="w-[80%] my-10 flex flex-col gap-10 items-center justify-center max-md:w-full">
                <div className="flex gap-10 items-center justify-center w-full max-md:gap-4 max-md:flex-col">
                  <img
                    src={mob1}
                    alt=""
                    className="animate-fade-in-left img-hover-zoom"
                    style={{ animationDelay: "0.1s" }}
                  />
                  <p className="animate-fade-in-up">
                    Walk around your neighborhood using our interactive map to
                    discover hidden treasure chests. Each location holds unique
                    rewards and surprises. Explore parks, streets, and landmarks
                    you've passed a thousand times and find them in a whole new
                    way.
                  </p>
                </div>
                <div className="flex gap-10 items-center justify-center w-full max-md:gap-4 max-md:flex-col-reverse">
                  <AnimatedElement className="animate-fade-in-up">
                    <p className="animate-fade-in-up">
                      Open treasure chests to claim your rewards instantly. Each
                      chest may contain crypto tokens, NFT collectibles, or
                      bonus points. The rarity of your rewards depends on the
                      location's difficulty level and your player ranking.
                    </p>
                  </AnimatedElement>
                  <img
                    src={mob2}
                    alt=""
                    className="animate-fade-in-right img-hover-zoom"
                    style={{ animationDelay: "0.25s" }}
                  />
                </div>
                <div className="flex gap-10 items-center justify-center w-full max-md:gap-4 max-md:flex-col">
                  <img
                    src={mob3}
                    alt=""
                    className="animate-fade-in-left img-hover-zoom"
                    style={{ animationDelay: "0.3s" }}
                  />
                  <p className="animate-fade-in-up">
                    Upgrade your account to gain access to exclusive features
                    and premium treasures. Unlock special abilities, earn bonus
                    multipliers on rewards, and join VIP events. Level up your
                    status and unlock the most valuable rewards the game has to
                    offer.
                  </p>
                </div>
              </div>
              <div className="w-full flex items-center justify-center">
                <a
                  href="https://youtu.be/7eSjoEpZ2vk?list=TLGGdK-qMWGfNFgxMDEyMjAyNQ"
                  className="cursor-pointer bg-linear-to-br from-[#FEC01D] to-[#72FF56] text-black px-4 py-2 rounded-3xl font-bold mb-20 btn-animated animate-bounce-in"
                >
                  Watch Demo
                </a>
              </div>
            </div>
          </ImageBg>
          {/* ADVENTURE END */}
          {/* RAFFLES */}
          <ImageBg img={banner3} className="py-20">
            <div className="flex items-center gap-10 max-md:flex-col-reverse">
              <div className="flex flex-col gap-4">
                <GradientText
                  text="ENTER RAFFLES"
                  className="text-5xl font-semibold header-animated max-md:text-4xl"
                />
                <AnimatedElement className="animate-fade-in-up">
                  <p className="animate-fade-in-up">
                    Enter our monthly raffles with your earned blue tickets for
                    a chance to win life-changing prizes. Participate in
                    community drawings and unlock exclusive rewards. Every
                    ticket increases your chances of winning big.
                  </p>
                </AnimatedElement>
              </div>
              <img
                src={mob4}
                alt=""
                className="animate-fade-in-right img-hover-zoom "
              />
            </div>
            <img
              src={lootieTicket}
              alt=""
              className="absolute -bottom-10 left-30 animate-float img-hover-zoom max-lg:left-10 max-lg:scale-85 max-md:scale-45 max-md:-left-10 max-lg:-bottom-25"
            />
          </ImageBg>
          {/* RAFFLES ENDS */}
          {/* COMPASS */}
          <ImageBg className="py-20 flex flex-col gap-4 items-center justify-center">
            <GradientText
              text="LOOTGO COMPASS"
              className="text-5xl font-semibold header-animated max-md:text-4xl"
            />
            <div className="grid grid-cols-3 items-center justify-center h-full w-full gap-6 max-md:grid-cols-1">
              <div className="col-span-1">
                <img
                  src={lootgoCompass}
                  alt=""
                  className="w-full img-hover-tilt"
                />
              </div>
              <div className="col-span-2 justify-center h-full gap-4 flex flex-col">
                <AnimatedElement className="animate-fade-in-up">
                  <p className="animate-fade-in-up">
                    The LootGO Compass is a rare NFT genesis artifact that marks
                    you as one of the first adventurers in our ecosystem. This
                    exclusive collectible grants you special privileges, early
                    access to features, and legendary treasure locations. Own a
                    piece of history while enjoying premium gaming benefits.
                  </p>
                </AnimatedElement>
                <div className="w-full flex max-md: items-center max-md:justify-center">
                  <a
                    href="https://magiceden.io/collections/monad/COMPASS"
                    className="cursor-pointer bg-linear-to-br from-[#FEC01D] to-[#72FF56] text-black px-4 py-2 rounded-3xl font-bold mb-20 w-fit btn-animated animate-scale-in"
                  >
                    Secure Compass🧭
                  </a>
                </div>
              </div>
            </div>
          </ImageBg>
          {/* COMPASS ENDS */}
          {/* DOWNLOAD LOOTGO */}
          <ImageBg
            img={banner4}
            className="flex flex-col py-20 items-center justify-center gap-6"
          >
            <GradientText
              text="DOWNLOAD LOOTGO"
              className="text-5xl font-semibold header-animated"
            />
            <AnimatedElement className="animate-fade-in-up">
              <p className="animate-fade-in-up">
                Download lootgo app on your mobile device and join the
                adventure.
              </p>
            </AnimatedElement>
            <img
              src={demoImg}
              alt=""
              className="animate-scale-in img-hover-zoom"
            />
            <div className="flex gap-2">
              <a
                href="https://apps.apple.com/us/app/lootgo/id6740266137"
                target="_blank"
              >
                <img
                  src={appStore}
                  alt=""
                  className="animate-fade-in-left img-hover-zoom"
                />
              </a>
              <a
                href="https://play.google.com/store/apps/details?id=com.lootgo.app"
                target="_blank"
              >
                <img
                  src={googlePlay}
                  alt=""
                  className="animate-fade-in-right img-hover-zoom"
                />
              </a>
            </div>
          </ImageBg>
          {/* FAQ */}
          <ImageBg className="my-20">
            <Faq />
          </ImageBg>
          {/* FAQ END */}
          {/* PARTNERS */}

          <ImageBg className="my-20 flex flex-col items-center gap-4 overflow-hidden">
            <GradientText text="PARTNERS" />
            <Logomarquee />
          </ImageBg>
          {/* PARTNERS END */}
          {/* FOOT BANNER */}
          <div className="w-full">
            <img className="w-full" src={footerBanner} />
          </div>
          {/* Foot BANNER ENd */}
          {/* DOWNLOAD LOOTGO END*/}
        </div>
        <Footer />
      </main>
    </>
  );
}

export default App;
