import { Grid } from "@pillar-ui/core";
import { useTranslations } from "next-intl";
import { ReviewCard } from "@/app/_components/reviews";
import { REVIEWS } from "@/constants/reviews";
import FamilySection from "../section";

/**
 * Real reviews from the Sanad Care Google Business Profile, reproduced
 * verbatim with author and source link (same data as the home page section).
 */
const Testimonials = () => {
  const t = useTranslations("family.page.section6");

  return (
    <FamilySection
      id="family-testimonials"
      title={t("title")}
      lead={t("subtitle")}
      cols={{ default: "1fr", lg: "minmax(0, 1.2fr) minmax(0, 1fr)" }}
    >
      <Grid cols={{ default: "1fr", sm: "1fr 1fr" }} gap="5">
        {REVIEWS.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </Grid>
    </FamilySection>
  );
};

export default Testimonials;
