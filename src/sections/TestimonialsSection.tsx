"use client";

import React from "react";
import { motion } from "framer-motion";
import { TestimonialCard } from "@/components/card/TestimonialCard";
import { useLanguage } from "@/context/LanguageContext";
import { NoiseTexture } from "@/components/magicui/NoiseTexture";

interface Localized { id: string; en: string }

interface Testimonial {
  id: string;
  name: Localized;
  quote: Localized;
}

// Transcribed from patient/partner WhatsApp messages. Names anonymised (first name + initial, or role).

const LOCAL_TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    name: { id: "Pasien A", en: "Patient A" },
    quote: {
      id: "Halo Drishti. Ibu saya sudah selesai operasi dan besok kembali ke Jakarta. Terima kasih banyak atas bantuannya ya 👍👍👍\n\nLayanan yang bagus. Saya akan merekomendasikan ke banyak teman.",
      en: "Hi drishti. My mother already finished surgery and going back to jakarta tomorrow. Thanks so much for your help ya 👍👍👍\n\nGreat service. I will recommend you to many friends",
    },
  },
  {
    id: "2",
    name: { id: "Pasien B", en: "Patient B" },
    quote: {
      id: "Drish, aku baru selesai. Perawatnya sangat baik - semuanya berjalan lancar. Sama sekali tidak sakit saat jarum dimasukkan ☺️ Aku juga merasa lebih baik dari sebelumnya. Terima kasih banyak sekali lagi.",
      en: "Drish, I just got done. The nurse was very good - everything was so seamless. No pain at all when inserting the needle ☺️ I feel better than before too. Thank you so so much once again",
    },
  },
  {
    id: "3",
    name: { id: "Pasien C", en: "Patient C" },
    quote: {
      id: "Halo Drishti, kami sudah sampai rumah beberapa waktu lalu.\n\nSekali lagi, terima kasih banyak atas semua bantuan yang Anda berikan kepada kami🙏🙏. Ini sangat berarti dan saya sangat menghargainya. Jaga diri ya.😊",
      en: "Hi Drishti, we got home a while back.\n\nOnce again, thanks a lot for all the help that you extended to us🙏🙏. It means a lot and I deeply appreciate it. Take care.😊",
    },
  },
  {
    id: "4",
    name: { id: "Pasien D", en: "Patient D" },
    quote: {
      id: "Terima kasih saja tidak cukup untuk mengungkapkan betapa bersyukurnya kami atas dukungan, perhatian, dan fasilitas yang diberikan LYFLINE kepada kami di kenyamanan rumah kami. Perhatian terhadap detail dan kesediaan melayani lebih dari yang diharapkan adalah hal yang kami hargai dari lubuk hati kami yang terdalam.\n\nMereka mengurus semua kebutuhan kami, menanggung beban stres kami, dan menyelesaikan semuanya dengan begitu lancar. Terima kasih banyak telah datang menolong kami, berkali-kali meyakinkan bahwa semuanya akan baik-baik saja, dan bersikap begitu profesional. Mereka benar-benar penyelamat hidup kami.",
      en: "Thank you wouldn’t be sufficient to express just how grateful we are for the support, care and facilities provided to us by LYFLINE in the comfort of our home. The attention to detail and going above and beyond for their clients is something we appreciate from the bottom of our hearts.\n\nThey took care of all our needs, shouldered the stress on our behalf and got everything sorted out for us so seamlessly. Thank you so much for coming to our rescue, assuring us time and again that everything would be fine and being so professional. They were truly our lifelines.",
    },
  },
  {
    id: "5",
    name: { id: "Pasien E", en: "Patient E" },
    quote: {
      id: "Saya sudah berkali-kali menggunakan LYFLINE dan sangat puas dengan layanannya, respons yang cepat, harga yang sangat baik, dan lainnya.\n\nSungguh senang memiliki LYFLINE sebagai dukungan penyelamat hidup kami.\n\nTerima kasih banyak atas dedikasi tanpa henti Anda dalam bekerja!",
      en: "I have used LYFLINE for so many times now and I am very satisfied with their services, prompt response, excellent price and more.\n\nReally so glad that I got LYFLINE as our lifeline support.\n\nThank you so much for your endless devotion towards your work!",
    },
  },
  {
    id: "6",
    name: { id: "Pasien F", en: "Patient F" },
    quote: {
      id: "LYFLINE menjadi penyelamat hidup saya di masa sulit dan menantang saat melawan COVID19. Ketika meninggalkan rumah bukan hanya mustahil tetapi juga menakutkan, LYFLINE memahami dengan baik ketakutan saya yang tak terucap. Tes antigen, tes PCR, tes darah, dokter yang datang ke rumah, tabung oksigen, apa pun yang saya minta dalam waktu singkat diwujudkan oleh LYFLINE.\n\nTerima kasih selalu.",
      en: "LYFLINE, turned & became my lifeline during my difficult & challenging time battling COVID19. When leaving home was not only impossible but dreadful, LYFLINE understood well my unspoken fear. Antigen test, PCR test, blood test, In-house doctor, oxygen tanks, whatever I asked for in short notice was made possible by LYFLINE.\n\nThank you always.",
    },
  },
  {
    id: "7",
    name: { id: "Pasien G", en: "Patient G" },
    quote: {
      id: "Kami sangat menghargai layanan luar biasa yang kami terima selama masa COVID keluarga kami. Terima kasih atas kecepatan Anda, karena membuatnya mudah dan bebas repot bagi kami, serta melakukan yang terbaik meski setiap hari sangat kewalahan. Dalam situasi seperti itu, orang membutuhkan kenyamanan mengetahui atau menghubungi orang yang tepat untuk tes mereka, dan bagi kami itu pasti LYFLINE. Terima kasih sekali lagi, semoga sukses selalu untuk kalian!",
      en: "We totally appreciate the excellent service we received throughout our family’s COVID situation. Thank you for your promptness, for making it easy and hassle free for us, doing your best despite being so swamped every single day. At such situations, people need that comfort of knowing or contacting the right person you need, for their tests done, and for us its definitely LYFLINE. Thank you once again, wishing you guys all the very best!",
    },
  },
  {
    id: "8",
    name: { id: "Pasien H", en: "Patient H" },
    quote: {
      id: "Layanan kesehatan paling efisien, tepercaya, tercepat, dan responsif di Jakarta! Sungguh!\n\nAkan selalu mempercayai LYFLINE untuk memenuhi kebutuhan dan layanan medis kami.",
      en: "The most efficient, trusted, fastest and responsive healthcare service in Jakarta! Literally!\n\nWill always trust LYFLINE to provide our medical needs and services.",
    },
  },
  {
    id: "9",
    name: { id: "Pasien I", en: "Patient I" },
    quote: {
      id: "LYFLINE luar biasa! Ayah saya ingin mencari dokter di Jepang, ternyata situs web rumah sakit di Jepang tidak tersedia dalam bahasa Inggris. Kami kesulitan dan begitulah kami meminta bantuan LYFLINE. Dalam beberapa hari, informasi (sertifikat, biografi, rumah sakit, dll.) tentang dokter diberikan. Akhirnya kami memilih spesialis yang kami merasa nyaman, dan mereka membantu kami di setiap tahap proses. Bahkan setelah ayah saya pulih, mereka terus menanyakan kabar kami jika kami membutuhkan sesuatu selama pemulihan, hal yang menurut saya tidak dimiliki layanan medis lain. Mereka membuat keluarga saya merasa diperhatikan dan nyaman. LYFLINE benar-benar penyelamat hidup!",
      en: "LYFLINE is amazing! My dad wanted to find a doctor in Japan, apparently hospital websites in Japan are not in English. We were having a hard time and thats how we got LYFLINE to help us. Within days information (certificate, biography, hospitals etc) of doctors were given. We finally made a choice for a specialist we are comfortable with and they helped us along every stage of the process. Even after my dad healed, they constantly check up on us if we needed anything else during recovery, this is something I believe other medical services lack. They made my family feel taken care off and comfortable. LYFLINE is truly a life saver!",
    },
  },
  {
    id: "10",
    name: { id: "Pasien J", en: "Patient J" },
    quote: {
      id: "Kemarin aman, prosesnya lancar. Dengan dokternya aman, penjelasannya baik dan jelas. Puji Tuhan hasilnya juga baik-baik aja.",
      en: "Yesterday went fine, the process was smooth. The doctor was good, the explanation was kind and clear. Thank God the results are fine too.",
    },
  },
  {
    id: "11",
    name: { id: "Pasien K", en: "Patient K" },
    quote: {
      id: "I also want to say thank you to Drishti Melwani for organizing my appointment at Bumrungrad Hospital Bangkok. All smooth and highly recommend.",
      en: "I also want to say thank you to Drishti Melwani for organizing my appointment at Bumrungrad Hospital Bangkok. All smooth and highly recommend.",
    },
  },
  {
    id: "12",
    name: { id: "Pasien L", en: "Patient L" },
    quote: {
      id: "Thank you so much Drish and LYFLINE team for helping for my family, everything. God bless always.",
      en: "Thank you so much Drish and LYFLINE team for helping for my family, everything. God bless always.",
    },
  },
  {
    id: "13",
    name: { id: "Pasien M", en: "Patient M" },
    quote: {
      id: "I just came back from Penang yesterday. Of course using LYFLINE to book the service in Adventist hospital. Pretty smooth process.\n\nI will recommend this to my friends.\n\nThanks for helping us streamline the process. As a first timer, sometimes it could be overwhelming to med check in overseas. You guys surely ease the process!!",
      en: "I just came back from Penang yesterday. Of course using LYFLINE to book the service in Adventist hospital. Pretty smooth process.\n\nI will recommend this to my friends.\n\nThanks for helping us streamline the process. As a first timer, sometimes it could be overwhelming to med check in overseas. You guys surely ease the process!!",
    },
  },
  {
    id: "14",
    name: { id: "Pasien N", en: "Patient N" },
    quote: {
      id: "Sangat bagus, terima kasih Drish, puji Tuhan. Belum 100% sembuh, tapi sudah banyak sekali perbaikan.\n\nTerima kasih banyak sekali.",
      en: "Very good Drish, thank God. Not 100% fine yet, but there is already a lot of improvement.\n\nThank you so so much.",
    },
  },
  {
    id: "15",
    name: { id: "Pasien O", en: "Patient O" },
    quote: {
      id: "Halo pagi. Baik kok, prosesnya juga lancar dan cepat. Thank you so much for helping us kak.",
      en: "Good morning. It went well, the process was also smooth and fast. Thank you so much for helping us.",
    },
  },
  {
    id: "16",
    name: { id: "Pasien P", en: "Patient P" },
    quote: {
      id: "Baik, dokternya bagus menjelaskan dan cepat pastinya.",
      en: "Good, the doctor explains well and is surely fast.",
    },
  },
  {
    id: "17",
    name: { id: "Pasien Q", en: "Patient Q" },
    quote: {
      id: "THANK YOU LYFLINE (Drishti & Murti) for your dedication, responsiveness & professionalism in supporting me & my clients, especially during the critical time when the clients needed urgent & quick assistance from finding the right doctors/specialists, comfortable accomodation, and even some follow up to hospitals.\n\nYour reliability and heartfelt commitment is highly appreciated. It is a privilege to work alongside someone who delivers excellence with such integrity and care ❤️",
      en: "THANK YOU LYFLINE (Drishti & Murti) for your dedication, responsiveness & professionalism in supporting me & my clients, especially during the critical time when the clients needed urgent & quick assistance from finding the right doctors/specialists, comfortable accomodation, and even some follow up to hospitals.\n\nYour reliability and heartfelt commitment is highly appreciated. It is a privilege to work alongside someone who delivers excellence with such integrity and care ❤️",
    },
  },
];

export const TestimonialsSection: React.FC = () => {
  const { lang } = useLanguage();

  // Sextuple duplicate for seamless infinite marquee loop on wider viewports without gaps on the right
  const repeatedTestimonials = [
    ...LOCAL_TESTIMONIALS,
    ...LOCAL_TESTIMONIALS,
    ...LOCAL_TESTIMONIALS,
    ...LOCAL_TESTIMONIALS,
    ...LOCAL_TESTIMONIALS,
    ...LOCAL_TESTIMONIALS,
  ];

  return (
    <section className="w-full py-16 bg-linear-to-b from-[#E23737] to-accent text-white relative overflow-hidden flex flex-col justify-start items-center gap-0">

      {/* Noise Texture Background */}
      <NoiseTexture noiseOpacity={0.2} />

      {/* Decorative Brand Watermarks */}
      <span
        style={{
          maskImage: 'url("/icons/assets/lyflineQuarterCircle.svg")',
          WebkitMaskImage: 'url("/icons/assets/lyflineQuarterCircle.svg")',
        }}
        className="absolute top-0 left-0 size-[120px] pointer-events-none select-none bg-[#F33C3C] mask-contain mask-no-repeat mask-center shrink-0 z-0"
        aria-hidden="true"
      />

      <span
        style={{
          maskImage: 'url("/icons/assets/lyflineHeart.svg")',
          WebkitMaskImage: 'url("/icons/assets/lyflineHeart.svg")',
        }}
        className="absolute bottom-0 right-0 size-[150px] pointer-events-none select-none bg-[#F33C3C] mask-contain mask-no-repeat mask-center shrink-0 z-0"
        aria-hidden="true"
      />

      {/* Header Container */}
      <motion.div
        className="w-full max-w-[1152px] px-6 xl:px-0 flex flex-col justify-start items-start gap-1 z-10"
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
        viewport={{ once: true, margin: "-60px" }}
      >
        <div className="flex flex-col justify-start items-start gap-1">
          <div className="self-stretch justify-start text-white/70 text-sm font-normal font-poppins uppercase tracking-wider">
            {lang === "en" ? "WHAT THEY SAY ABOUT US" : "APA YANG MEREKA KATAKAN TENTANG KAMI"}
          </div>
        </div>
        <div className="inline-flex justify-start items-center gap-3">
          <span
            style={{
              maskImage: 'url("/icons/assets/lyflineHeart.svg")',
              WebkitMaskImage: 'url("/icons/assets/lyflineHeart.svg")',
            }}
            className="size-6 bg-white mask-contain mask-no-repeat mask-center shrink-0"
            aria-hidden="true"
          />
          <h2 className="justify-start text-white text-3xl font-medium font-poppins">
            {lang === "en" ? "Impactful Stories" : "Cerita Berdampak"}
          </h2>
        </div>
      </motion.div>

      {/* Infinite scrolling ticker wrapper */}
      <div className="w-full overflow-hidden pt-6 pb-10 relative z-10 flex justify-center items-center">
        {/* Inject infinite marquee keyframes inline */}
        <style>{`
          @keyframes marqueeLeftToRight {
            0% {
              transform: translateX(-16.6667%);
            }
            100% {
              transform: translateX(0%);
            }
          }
          .animate-marquee-ltr {
            animation: marqueeLeftToRight 50s linear infinite;
          }
          .animate-marquee-ltr:hover {
            animation-play-state: paused;
          }
        `}</style>

        {/* Ticker Track */}
        <div className="flex gap-6 w-max animate-marquee-ltr px-6">
          {repeatedTestimonials.map((testimonial, idx) => (
            <TestimonialCard
              key={`${testimonial.id}-${idx}`}
              quote={testimonial.quote[lang]}
              name={testimonial.name[lang]}
            />
          ))}
        </div>
      </div>

    </section>
  );
};

