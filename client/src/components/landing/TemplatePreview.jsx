import React from "react";

import BookingTemplateOne from "../../templates/booking/BookingTemplateOne";
import BookingTemplateTwo from "../../templates/booking/BookingTemplateTwo";
import BookingTemplateThree from "../../templates/booking/BookingTemplateThree";
import ProductTemplateOne from "../../templates/product/ProductTemplateOne";
import ProductTemplateTwo from "../../templates/product/ProductTemplateTwo";
import ProductTemplateThree from "../../templates/product/ProductTemplateThree";
import FoodTemplateOne from "../../templates/food/FoodTemplateOne";
import FoodTemplateTwo from "../../templates/food/FoodTemplateTwo";
import FoodTemplateThree from "../../templates/food/FoodTemplateThree";

import { LANDING_MOCK_BY_TYPE } from "./landingMockContent";

const TEMPLATE_MAP = {
  booking: [
    { component: BookingTemplateOne },
    { component: BookingTemplateTwo },
    { component: BookingTemplateThree },
  ],
  product: [
    { component: ProductTemplateOne },
    { component: ProductTemplateTwo },
    { component: ProductTemplateThree },
  ],
  food: [
    { component: FoodTemplateOne },
    { component: FoodTemplateTwo },
    { component: FoodTemplateThree },
  ],
};

/**
 * Renders a real template with mock content for the landing explainer.
 * templateType: "booking" | "product" | "food"
 * templateVariant: 0 | 1 | 2 (which of the three templates)
 * assemblyPhase: 0 = header+hero, 1 = +whyUs, 2 = +process, 3 = +services, 4 = +footer (all visible)
 */
export default function TemplatePreview({
  templateType = "booking",
  templateVariant = 0,
  assemblyPhase = 4,
}) {
  const type = TEMPLATE_MAP[templateType] ? templateType : "booking";
  const variants = TEMPLATE_MAP[type];
  const index = Math.min(Math.max(0, templateVariant), variants.length - 1);
  const TemplateComponent = variants[index].component;
  const content = LANDING_MOCK_BY_TYPE[type];

  const heroImageUrl = content?.hero?.imageUrl || "";

  return (
    <div
      className="template-preview template-preview--landing"
      data-assembly-phase={assemblyPhase}
      data-hero-image={heroImageUrl ? "true" : undefined}
      style={
        heroImageUrl
          ? { "--hero-image-url": `url(${heroImageUrl})` }
          : undefined
      }
    >
      <TemplateComponent content={content} />
    </div>
  );
}
