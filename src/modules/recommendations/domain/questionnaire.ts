export const recommendationQuestions = [
  {
    id: "need",
    prompt: "Què necessites ara?",
    options: [
      { id: "relax", label: "Relaxar-me i deixar anar tensions" },
      { id: "facial", label: "Cuidar la pell de la cara" },
      { id: "cos", label: "Cuidar el cos" },
      { id: "regal", label: "Fer un regal" },
    ],
  },
  {
    id: "skin",
    prompt: "Com és la teva pell?",
    options: [
      { id: "seca", label: "Seca" },
      { id: "mixta", label: "Mixta" },
      { id: "sensible", label: "Sensible" },
      { id: "greixosa", label: "Greixosa" },
    ],
  },
  {
    id: "moment",
    prompt: "En quin moment ets?",
    options: [
      { id: "diari", label: "Rutina de cada dia" },
      { id: "benestar", label: "Vull una sessió al centre" },
      { id: "embaràs", label: "Estic embarassada" },
      { id: "regal", label: "És per a una altra persona" },
    ],
  },
  {
    id: "budget",
    prompt: "Quin pressupost tens en ment?",
    options: [
      { id: "low", label: "Fins a 40 €" },
      { id: "mid", label: "Entre 40 € i 80 €" },
      { id: "high", label: "Més de 80 €" },
    ],
  },
] as const

export type RecommendationAnswers = {
  need: string
  skin: string
  moment: string
  budget: string
}
