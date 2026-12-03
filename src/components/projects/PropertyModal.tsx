import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { LocationIcon } from "../icons";
import type { PropertyDetails } from "../../data/properties";
import ImageReveal from "../defaults/ImageReveal";
import MotionIn from "../defaults/MotionIn";

type PropertyModalProps = {
  property: PropertyDetails;
  onClose: () => void;
};

const PropertyModal = ({ property, onClose }: PropertyModalProps) => {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [selectedOption, setSelectedOption] = useState(0);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [property, onClose]);

  const purchaseOptions = property.options;
  const selectedPurchase = purchaseOptions[selectedOption];

  return createPortal(
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6"
      role="presentation"
    >
      <button
        type="button"
        aria-label="Close property details"
        onClick={onClose}
        className="modal-backdrop-enter absolute inset-0 bg-black/65 backdrop-blur-sm"
      />

      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="property-modal-title"
        className="modal-panel-enter relative z-10 max-h-[92vh] w-full overflow-y-auto rounded-3xl bg-white shadow-2xl sm:max-w-5xl"
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close property details"
          className="micro-button absolute right-4 top-4 z-20 grid h-11 w-11 place-items-center rounded-full bg-white text-2xl shadow-lg"
        >
          ×
        </button>

        <div className="flex flex-col lg:min-h-[680px] lg:flex-row">
          <div className="bg-[#E6D7E9] px-6 py-10 sm:px-9 sm:py-12 lg:w-[38%] lg:px-10 lg:py-16">
            <MotionIn effect="down"><p className="text-sm font-semibold uppercase tracking-[0.16em] text-purple-20">{property.category}</p></MotionIn>
            <MotionIn effect="zoom" delay={0.08}><h2 className="lexend mt-3 text-[30px] font-semibold leading-tight lg:text-[36px]">{property.title}</h2></MotionIn>
            <MotionIn effect="up" delay={0.16}><p className="mt-5 border-l-2 border-orange-20 pl-4 leading-7">
              {property.desc}
            </p></MotionIn>
            <div className="flex items-center gap-3 py-5">
              <LocationIcon />
              <p>{property.location}</p>
            </div>
            <ImageReveal direction="left">
              <img
                src={property.img}
                alt={property.title}
                className="h-[220px] w-full rounded-2xl object-cover"
              />
            </ImageReveal>
            <MotionIn effect="up" delay={0.1} className="mt-6 space-y-2 rounded-2xl bg-purple-20 p-5 text-white shadow-lg">
              <p className="text-xs font-semibold uppercase tracking-wider">Total plot price</p>
              <p className="text-2xl font-semibold">{selectedPurchase.price}</p>
              <p>Starting deposit {selectedPurchase.deposit}</p>
            </MotionIn>

            <fieldset className="mt-7 space-y-3">
              <legend className="mb-3 font-semibold">Available purchase options</legend>
              {purchaseOptions.map((option, index) => (
                <label key={`${option.plotSize}-${index}`} className={`flex cursor-pointer items-center justify-between gap-4 rounded-xl border px-4 py-3 transition-colors focus-within:outline focus-within:outline-2 focus-within:outline-purple-20 ${selectedOption === index ? "border-purple-20 bg-white" : "border-purple-20/15 bg-white/45 hover:bg-white/75"}`}>
                  <span>
                    <span className="font-semibold">{option.plotSize}</span>
                  </span>
                  <span className="text-right text-sm font-semibold">{option.price}</span>
                  <input type="radio" name="purchaseOption" value={index} checked={selectedOption === index} onChange={() => setSelectedOption(index)} className="sr-only" />
                </label>
              ))}
            </fieldset>
          </div>

          <div className="flex flex-col bg-white px-6 py-10 sm:px-10 sm:py-12 lg:w-[62%] lg:px-14 lg:py-16">
            <div>
              <MotionIn effect="zoom" delay={0.08}><h3 className="lexend mt-3 text-[26px] font-semibold sm:text-[32px]">Property overview</h3></MotionIn>
              <MotionIn effect="up" delay={0.16}><p className="mt-6 text-[16px] leading-8 text-[#484848] sm:text-[18px]">{property.overview}</p></MotionIn>
            </div>

            {property.sections.map(({ title, paragraphs, items }) => (
              <section key={title} className="mt-8 space-y-3 border-t border-black/10 pt-6">
                <h3 className="lexend text-xl font-bold text-purple-20">{title}</h3>
                {paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {items && (
                  <ul className="list-disc space-y-1 pl-5">
                    {items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                )}
              </section>
            ))}

            {property.returns?.map(({ crop, duration, estimates }) => (
              <div key={crop} className="mt-8 overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <caption className="pb-3 text-left font-semibold text-purple-20">
                    {crop} return estimates ({duration})
                  </caption>
                  <thead className="bg-[#F6F1FD]">
                    <tr>
                      <th scope="col" className="p-2">Plot size</th>
                      <th scope="col" className="p-2">Realistic</th>
                      <th scope="col" className="p-2">Optimistic</th>
                    </tr>
                  </thead>
                  <tbody>
                    {estimates.map(({ size, realistic, optimistic }) => (
                      <tr key={size} className="border-b border-black/10">
                        <th scope="row" className="p-2 font-medium">{size}</th>
                        <td className="p-2">{realistic}</td>
                        <td className="p-2">{optimistic}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))}

            {property.faqs && (
              <section className="mt-8 space-y-3 border-t border-black/10 pt-6">
                <h3 className="lexend text-xl font-bold text-purple-20">Frequently asked questions</h3>
                {property.faqs.map(({ question, answer }) => (
                  <details key={question} className="rounded-lg bg-[#F6F1FD] p-3">
                    <summary className="cursor-pointer font-semibold">{question}</summary>
                    <p className="mt-2">{answer}</p>
                  </details>
                ))}
              </section>
            )}

            <div className="mt-10">
              <Link to={`/contact?estate=${property.id}`} onClick={onClose} className="micro-button inline-flex items-center justify-center rounded-xl bg-orange-20 px-6 py-3.5 font-semibold text-black hover:bg-orange-20/90">
                Enquire about this estate
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>,
    document.body,
  );
};

export default PropertyModal;
