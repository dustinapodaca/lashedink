import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const BookingModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  const handleResize = () => {
    setIsMobile(window.innerWidth < 768);
  };

  useEffect(() => {
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    const hasModalBeenOpened = sessionStorage.getItem("hasModalBeenOpened");
    if (!hasModalBeenOpened) {
      setIsOpen(true);
      sessionStorage.setItem("hasModalBeenOpened", "true");
    }
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpen]);

  const openModal = () => {
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
  };

  return (
    <>
      <motion.button
        className="bg-white text-black px-6 py-4 font-sanslight text-xl md:text-2xl rounded-lg border border-zinc-400 hover:border-pink-300 hover:border hover:text-pink-600 transition ease-in-out"
        style={{
          backgroundColor: "hsla(0,0%,100%,1)",
          backgroundImage: `radial-gradient(at 36% 91%, hsla(323,84%,91%,1) 0px, transparent 50%),
            radial-gradient(at 19% 20%, hsla(345,100%,96%,1) 0px, transparent 50%),
            radial-gradient(at 98% 82%, hsla(321,100%,95%,1) 0px, transparent 50%),
            radial-gradient(at 72% 21%, hsla(100,0%,100%,1) 0px, transparent 50%),
            radial-gradient(at 10% 63%, hsla(276,0%,100%,1) 0px, transparent 50%),
            radial-gradient(at 97% 34%, hsla(272,67%,80%,1) 0px, transparent 50%),
            radial-gradient(at 64% 75%, hsla(288,59%,89%,1) 0px, transparent 50%)`,
        }}
        // initial={{ borderColor: "black", border: '10px' }}
        whileHover={{
          scale: 1.05,
          transition: {
            duration: 0.07,
            ease: "easeInOut",
            delay: 0,
          },
        }}
        whileTap={{ scale: 0.95 }}
        transition={{ duration: 0.07 }}
        onClick={openModal}
      >
        BEFORE YOU BOOK
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              display: "flex",
              // backgroundColor: "rgba(0, 0, 0, 0.7)",
              justifyContent: "center",
              alignItems: "center",
              zIndex: 9999,
            }}
            className={"backdrop-blur-md bg-white/70"}
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              style={{
                maxWidth: "50%",
                maxHeight: "90%",
                overflow: "auto",
              }}
              className="mx-6 my-2 md:mx-20 lg:mx-32 xl:mx-56 xl:my-32 rounded-xl bg-black border border-zinc-300 shadow-2xl"
            >
              <div className="relative rounded-lg bg-white">
                <div
                  className="flex items-center justify-between p-4 border-b rounded-t border-zinc-700"
                  style={{
                    backgroundColor: "hsla(0,0%,100%,1)",
                    backgroundImage: `radial-gradient(at 36% 91%, hsla(323,84%,91%,1) 0px, transparent 50%),
                      radial-gradient(at 19% 20%, hsla(345,100%,96%,1) 0px, transparent 50%),
                      radial-gradient(at 98% 82%, hsla(321,100%,95%,1) 0px, transparent 50%),
                      radial-gradient(at 72% 21%, hsla(100,0%,100%,1) 0px, transparent 50%),
                      radial-gradient(at 10% 63%, hsla(276,0%,100%,1) 0px, transparent 50%),
                      radial-gradient(at 97% 34%, hsla(272,67%,80%,1) 0px, transparent 50%),
                      radial-gradient(at 64% 75%, hsla(288,59%,89%,1) 0px, transparent 50%)`,
                  }}
                >
                  <span></span>
                  {!isMobile ? (
                    <h3 className="text-3xl text-center font-sanslight tracking-tight text-black">
                      BEFORE YOU BOOK
                    </h3>
                  ) : (
                    <h3
                      className="text-center font-sanslight tracking-tighter text-black"
                      style={{
                        fontSize: "1.8rem",
                        lineHeight: "2.95rem",
                      }}
                    >
                      BEFORE YOU BOOK
                    </h3>
                  )}

                  <button
                    type="button"
                    onClick={closeModal}
                    className="text-zinc-400 bg-transparent hover:backdrop-blur-md hover:bg-white/70 hover:text-black rounded-lg text-sm p-1.5 inline-flex items-center"
                  >
                    <svg
                      className="w-7 h-7"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        fillRule="evenodd"
                        d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                        clipRule="evenodd"
                      ></path>
                    </svg>
                  </button>
                </div>

                <div className="px-4 py-5 sm:px-6 text-black">
                  {!isMobile ? (
                    <div className="flex justify-between items-center mb-5">
                      <h2
                        className="font-sanslight tracking-tight text-3xl font-bold mb-1"
                      >
                        Are You a Candidate?
                      </h2>
                      <p className="font-sans w-full text-zinc-500 italic text-sm lg:max-w-3xl text-right">
                        Please be advised that we have a 24-hour cancellation
                        policy. If you need to cancel or reschedule your
                        appointment, please do so at least 24 hours in advance.
                        Failure to do so will result in a 50% charge of the
                        scheduled service.
                      </p>
                    </div>
                  ) : (
                    <>
                      <p className="w-full text-zinc-500 italic text-sm lg:max-w-3xl text-center mb-5 px-8">
                        Please be advised that we have a 24-hour cancellation
                        policy. If you need to cancel or reschedule your
                        appointment, please do so at least 24 hours in advance.
                        Failure to do so will result in a 50% charge of the
                        scheduled service.
                      </p>
                      <h2 className="font-sanslight tracking-tight text-3xl font-bold mb-4 text-center">
                        Are You a Candidate?
                      </h2>
                    </>
                  )}
                  <hr className="w-full mt-5 mb-5 border-zinc-700" />
                  <div className={'px-2'}>
                    <p className="font-sans mb-4">
                      Permanent makeup, also known as micro-pigmentation, is a
                      cosmetic tattooing technique that involves the implantation
                      of pigment into the skin to create long-lasting,
                      semi-permanent makeup effects. The duration of permanent
                      makeup can vary from several months to years, depending on
                      the area of the body, the client's skin type, and aftercare.
                    </p>

                    <p className="font-sans mb-4">
                      Unfortunately, not everyone is a candidate for permanent
                      makeup. The following list contains contraindications that
                      disqualify you from receiving permanent makeup:
                    </p>

                    <ul className="font-sans list-disc list-inside mb-8">
                      <li>Under 18 years of age</li>
                      <li>Currently pregnant or breastfeeding</li>
                      <li>
                        Health concerns: sickness (cold, virus, infection, etc.),
                        cancer/chemotherapy, heart conditions, diabetes (consult
                        for doctor's approval), skin disease, uncontrolled
                        thyroid, healing disorders, hemophilia
                      </li>
                      <li>
                        Use of Accutane in the last year or Retin-A in the last 6
                        months
                      </li>
                      <li>
                        Hypertrophic scarring, keloids, skin irritations (rash,
                        sunburn, acne), psoriasis, or eczema near the treated area
                      </li>
                      <li>
                        Have HIV, Hepatitis, or any other infectious or viral
                        diseases
                      </li>
                    </ul>
                  </div>

                  <hr className="w-full mt-7 mb-4 border-zinc-700" />
                  {!isMobile ? (
                    <h2
                      className="font-sanslight tracking-tight text-3xl font-bold mb-2"
                    >
                      Permanent Makeup Preparation
                    </h2>
                  ) : (
                    <h2
                      className="text-center font-sanslight tracking-tight text-3xl font-bold mb-4"
                    >
                      Permanent Makeup Preparation
                    </h2>
                  )}
                  <hr className="w-full mt-6 md:mt-5 mb-4 border-zinc-700" />
                  <div className="px-2">
                    <p className="font-sans mb-4">
                      All permanent makeup appointments must be approved by the
                      artist before scheduling to ensure you are a good candidate.
                    </p>

                    <p className="font-sans mb-4">
                      If you have previous permanent makeup, please schedule an
                      in-person consultation to have your old work assessed and
                      ensure it can be corrected. If you are unable to schedule an
                      in-person consultation (preferred), please send in clear
                      photos with no makeup or filters on of your previous
                      permanent makeup.
                    </p>

                    <p className="font-sans mb-4">
                      Follow these guidelines to prepare for your permanent makeup
                      appointment:
                    </p>

                    <ul className="font-sans list-disc list-inside mb-6">
                      <li>
                        No botox or fillers 3 weeks prior to your appointment
                      </li>
                      <li>
                        Discontinue all blood thinners (fish oil,
                        anti-inflammatory medications, allergy medication,
                        alcohol, etc.) 48 hours prior to your appointment
                      </li>
                      <li>No caffeine 24 hours prior to your appointment</li>
                      <li>
                        No chemical peels, laser skin resurfacing, retinols, or
                        other intensive skincare treatments/ingredients for at
                        least 4 weeks prior to your appointment
                      </li>
                    </ul>

                    <p className="font-sans mb-4 font-extrabold">
                      LIP BLUSH ONLY:
                    </p>

                    <p className="font-sans mb-4">
                      If you have the simplex virus herpes, the lip blush
                      procedure can awaken an outbreak following the treatment. It
                      is highly recommended to take an antiviral medication for 5
                      days leading up to the day of the treatment, and then 5 days
                      after or as advised by your doctor.
                    </p>

                    <p className="font-sans mb-0">
                      Do not get lip injections for 4 weeks before and after this
                      procedure.
                    </p>
                  </div>
                </div>

                <div className="flex justify-center items-center pt-6 pb-7 space-x-2 rounded-b border-t shadow-in border-zinc-700">
                  <button
                    onClick={closeModal}
                    className="font-sanslight tracking-tight font-extrabold flex items-center justify-center bg-white focus:outline-none focus:ring-2 focus:ring-offset-2 rounded-lg text-black text-xl px-5 py-3 border-t border-b border-pink-300 hover:text-pink-600 transition ease-in-out hover:shadow-inner hover:shadow-pink-300"
                    type="button"
                  >
                    I UNDERSTAND
                    <svg
                      className="w-4 h-4 ml-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default BookingModal;
