"use client";
import { getImagePath } from "@/lib/utils/imagePath";
import { Icon } from "@iconify/react/dist/iconify.js";
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";

const Banner = () => {
  const [isOpen, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const openModal = () => {
    setOpen(true);
  };

  const closeModal = () => {
    setOpen(false);
  };

  const handleGetStarted = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/run-python', {
        method: 'POST',
      });
      if (!res.ok) {
        throw new Error('Failed to run script');
      }
      const data = await res.json();
      const output = data.output;
      // Navigate to output page with the result as a search parameter
      router.push(`/output?result=${encodeURIComponent(output)}`);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative pb-0" id="home-section">
      <div className="bg-banner-image absolute w-full h-full top-0 blur-390"></div>
      <div className="overflow-hidden">
        <div className="container lg:pt-20 pt-10 relative">
          <div className="relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 my-16 items-center">
              <div className="lg:col-span-7 mb-16">
                <h1 className="mb-5 lg:text-start text-center sm:leading-snug leading-tight capitalize">
                  STO India Organization <br /> Budget Tool
                </h1>
                <p className="text-white font-normal mb-10 max-w-[70%] lg:text-start text-center lg:mx-0 mx-auto capitalize">
                  Welcome to the Office Budget Tool. This tool is designed to help you plan and monitor your office expenditures in a streamlined and organized way. It provides a clear breakdown of monthly and yearly costs, supports forecasting, and helps you stay within your financial goals.
                </p>
                <div className="flex align-middle justify-center lg:justify-start">
                  <button
                    onClick={handleGetStarted}
                    disabled={loading}
                    className="text-xl font-semibold text-white py-4 px-6 lg:px-12 bg-gradient-to-r from-primary to-secondary hover:from-secondary hover:to-primary rounded-xl mr-6 cursor-pointer"
                  >
                    {loading ? 'Running...' : 'Get Started'}
                  </button>
                  <button
                    onClick={openModal}
                    className="bg-transparent flex justify-center items-center text-white cursor-pointer"
                  >
                    {/* Your existing content */}
                  </button>
                </div>
              </div>
              <div className="lg:col-span-5 lg:-m-48 -m-20 overflow-hidden">
                <Image
                  src={getImagePath("/images/banner/banner.jpg")}
                  alt="nothing"
                  width={1013}
                  height={760}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      {isOpen && (
        <div className="fixed top-0 left-0 w-full h-full bg-black/50 flex items-center justify-center z-50">
          <div className="bg-gradient-to-br from-primary to-secondary rounded-lg sm:m-0 m-4">
            <div className="overlay flex items-center justify-between border-b border-solid border-border p-5 z-50 backdrop-blur-sm">
              <h3 className="text-white">How It Works</h3>
              <button onClick={closeModal} className="inline-block dark:invert">
                <Icon
                  icon="tabler:circle-x"
                  className="text-2xl text-white hover:cursor-pointer hover:text-primary"
                />
              </button>
            </div>
            <iframe
              height="400"
              className="p-4 md:w-[50rem] w-full"
              src="https://www.youtube.com/embed/xAAEiykov1w?si=7Keuu5t0oJzZ67Q-"
              title="How Our Product Works"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
    </section>
  );
};

export default Banner;