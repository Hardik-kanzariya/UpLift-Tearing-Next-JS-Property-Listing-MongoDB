import { z } from "zod";

/* ================= ERROR MESSAGES ================= */
export const PropertyErrorMessages = {
  TITLE_REQUIRED: "Title is required",
  DESCRIPTION_REQUIRED: "Description is required",
  ADDRESS_REQUIRED: "Address is required",

  PRICE_REQUIRED: "Price is required",
  PRICE_INVALID: "Price must be a valid number",

  LAT_REQUIRED: "Latitude is required",
  LAT_INVALID: "Latitude must be a valid number",

  LONG_REQUIRED: "Longitude is required",
  LONG_INVALID: "Longitude must be a valid number",
};

/* ================= BASIC FIELD SCHEMAS ================= */
const TitleSchema = z
  .string()
  .min(3, { message: PropertyErrorMessages.TITLE_REQUIRED });

const DescriptionSchema = z
  .string()
  .min(5, { message: PropertyErrorMessages.DESCRIPTION_REQUIRED });

const AddressSchema = z
  .string()
  .min(5, { message: PropertyErrorMessages.ADDRESS_REQUIRED });

const PriceSchema = z
  .string()
  .min(1, { message: PropertyErrorMessages.PRICE_REQUIRED })
  .refine((val) => !isNaN(Number(val)), {
    message: PropertyErrorMessages.PRICE_INVALID,
  });

const LatitudeSchema = z
  .string()
  .min(1, { message: PropertyErrorMessages.LAT_REQUIRED })
  .refine((val) => !isNaN(Number(val)), {
    message: PropertyErrorMessages.LAT_INVALID,
  });

const LongitudeSchema = z
  .string()
  .min(1, { message: PropertyErrorMessages.LONG_REQUIRED })
  .refine((val) => !isNaN(Number(val)), {
    message: PropertyErrorMessages.LONG_INVALID,
  });

/* ================= ADD PROPERTY ================= */
export const AddPropertySchema = z.object({
  title: TitleSchema,
  description: DescriptionSchema,
  address: AddressSchema,
  price: PriceSchema,
  lat: LatitudeSchema,
  long: LongitudeSchema,
});

export type AddPropertyType = z.infer<typeof AddPropertySchema>;

/* ================= UPDATE PROPERTY ================= */
export const UpdatePropertySchema = z.object({
  title: TitleSchema.optional(),
  description: DescriptionSchema.optional(),
  address: AddressSchema.optional(),
  price: PriceSchema.optional(),
  lat: LatitudeSchema.optional(),
  long: LongitudeSchema.optional(),
});

export type UpdatePropertyType = z.infer<typeof UpdatePropertySchema>;
