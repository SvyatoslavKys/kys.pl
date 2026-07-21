export const services = [
  {
    title: "Strona wizytówka",
    description:
      "Zwięzła i profesjonalna obecność w sieci dla firmy, która chce budzić zaufanie od pierwszego kliknięcia.",
    features: ["Oferta i kontakt", "Wersja mobilna", "Podstawowe SEO"],
    dotClass: "bg-coral",
  },
  {
    title: "Landing page",
    description:
      "Jedna skoncentrowana strona pod konkretną usługę, kampanię lub produkt — zaprojektowana, żeby prowadzić do działania.",
    features: ["Przemyślana struktura", "Formularz zapytań", "Analityka ruchu"],
    dotClass: "bg-cobalt",
  },
  {
    title: "Strona dla lokalu",
    description:
      "Menu, galeria, godziny otwarcia i prosty kontakt lub rezerwacja w jednym wygodnym miejscu.",
    features: ["Menu lub katalog", "Mapa i godziny", "Zapytania o rezerwację"],
    dotClass: "bg-[#91b72e]",
  },
] as const;

export const steps = [
  {
    title: "Krótka rozmowa",
    description:
      "Poznaję firmę, odbiorców i cel strony. Ustalamy, co jest naprawdę potrzebne w pierwszej wersji.",
  },
  {
    title: "Plan i kierunek",
    description:
      "Przygotowuję zakres, strukturę treści i kierunek wizualny, żeby obie strony wiedziały, co powstaje.",
  },
  {
    title: "Projekt i kod",
    description:
      "Buduję stronę etapami, pokazuję postępy i zbieram uwagi. Każdy widok dopracowuję także na telefonie.",
  },
  {
    title: "Start i opieka",
    description:
      "Publikuję stronę, sprawdzam formularze i wydajność, a po starcie pomagam w pierwszych aktualizacjach.",
  },
] as const;

export const exampleProjects = [
  {
    slug: "oliva",
    title: "Oliva",
    category: "Restauracja",
    summary: "Menu sezonowe, historia lokalu i szybkie zapytanie o stolik.",
    result: "Koncepcja demonstracyjna",
    accent: "forest",
  },
  {
    slug: "flora",
    title: "Flora",
    category: "Pracownia kwiatowa",
    summary: "Oferta bukietów i prosty katalog, który dobrze wygląda na telefonie.",
    result: "Koncepcja demonstracyjna",
    accent: "pink",
  },
  {
    slug: "forma",
    title: "Forma",
    category: "Studio wnętrz",
    summary: "Spokojne portfolio usług z wyraźnym formularzem pierwszego kontaktu.",
    result: "Koncepcja demonstracyjna",
    accent: "blue",
  },
] as const;
