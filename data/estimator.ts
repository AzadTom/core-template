export type EstimateFieldId = "piece" | "length" | "wood" | "finish";
export type EstimateSelections = Record<EstimateFieldId, string>;
type EstimateOption = { value: string; label: string; factor: number };
type EstimateField = {
  id: EstimateFieldId;
  label: string;
  options: readonly EstimateOption[];
};

export const defaultSelections: EstimateSelections = {
  piece: "built-in",
  length: "10",
  wood: "white-oak",
  finish: "clear-matte",
};

export const estimateFields: readonly EstimateField[] = [
  {
    id: "piece",
    label: "Piece",
    options: [
      { value: "built-in", label: "built-in", factor: 490 },
      { value: "closet", label: "closet", factor: 380 },
      { value: "kitchen", label: "kitchen cabinetry", factor: 620 },
      { value: "bookshelf", label: "bookshelf", factor: 420 },
      { value: "banquette", label: "bar or banquette", factor: 560 },
      { value: "reception", label: "reception desk", factor: 700 },
    ],
  },
  {
    id: "length",
    label: "Length",
    options: [6, 8, 10, 12, 16, 20].map((feet) => ({
      value: String(feet),
      label: `${feet} linear ft`,
      factor: feet,
    })),
  },
  {
    id: "wood",
    label: "Wood",
    options: [
      { value: "white-oak", label: "white oak", factor: 1 },
      { value: "walnut", label: "walnut", factor: 1.35 },
      { value: "maple", label: "maple", factor: 0.92 },
      { value: "ash", label: "ash", factor: 0.95 },
      { value: "poplar", label: "painted poplar", factor: 0.8 },
    ],
  },
  {
    id: "finish",
    label: "Finish",
    options: [
      { value: "clear-matte", label: "clear matte", factor: 1 },
      { value: "hardwax", label: "hardwax oil", factor: 1.08 },
      { value: "satin", label: "satin lacquer", factor: 1.05 },
      { value: "painted", label: "painted", factor: 1.12 },
    ],
  },
];

export function selectedOption({ options }: EstimateField, value: string) {
  return options.find((option) => option.value === value) ?? options[0];
}

const dollars = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export function estimateRange(selections: EstimateSelections) {
  const total = estimateFields.reduce(
    (product, field) =>
      product * selectedOption(field, selections[field.id]).factor,
    1,
  );
  const format = (amount: number) =>
    dollars.format(Math.round(amount / 100) * 100);
  return `${format((total * 6) / 7)} – ${format((total * 8) / 7)}`;
}
