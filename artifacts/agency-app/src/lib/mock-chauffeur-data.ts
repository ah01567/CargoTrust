export type ChauffeurStatus =
  | "Colis enregistré"
  | "Colis reçu à l'agence"
  | "En dépôt"
  | "Chargé camion"
  | "En route"
  | "À la frontière"
  | "Arrivé au pays de destination"
  | "En livraison"
  | "Livré"
  | "Retardé"
  | "Annulé";

export type ChauffeurParcel = {
  id: string;
  number: string;
  senderName: string;
  destinationCity: string;
  destinationCountry: string;
  status: ChauffeurStatus;
  history: Array<{
    status: ChauffeurStatus;
    at: string;
  }>;
};

export const chauffeurName = "Mohamed Razi";

export const chauffeurTrip = {
  id: "TR-2026-0041",
  departureCity: "Casablanca",
  destinationCity: "Paris",
  departureDate: "2026-05-15T08:00:00.000Z",
};

export const chauffeurAllowedStatuses: ChauffeurStatus[] = [
  "Chargé camion",
  "En route",
  "À la frontière",
  "Arrivé au pays de destination",
];

export const chauffeurParcels: ChauffeurParcel[] = [
  {
    id: "ct-58392",
    number: "CT-2026-58392",
    senderName: "Karim B.",
    destinationCity: "Paris",
    destinationCountry: "France",
    status: "En route",
    history: [
      { status: "Colis enregistré", at: "2026-05-13T09:15:00.000Z" },
      { status: "Colis reçu à l'agence", at: "2026-05-13T10:30:00.000Z" },
      { status: "Chargé camion", at: "2026-05-15T07:45:00.000Z" },
      { status: "En route", at: "2026-05-15T08:10:00.000Z" },
    ],
  },
  {
    id: "ct-58389",
    number: "CT-2026-58389",
    senderName: "Nadia L.",
    destinationCity: "Paris",
    destinationCountry: "France",
    status: "Chargé camion",
    history: [
      { status: "Colis enregistré", at: "2026-05-10T16:40:00.000Z" },
      { status: "En dépôt", at: "2026-05-11T08:20:00.000Z" },
      { status: "Chargé camion", at: "2026-05-15T07:50:00.000Z" },
    ],
  },
  {
    id: "ct-58387",
    number: "CT-2026-58387",
    senderName: "Salma B.",
    destinationCity: "Lyon",
    destinationCountry: "France",
    status: "À la frontière",
    history: [
      { status: "Colis enregistré", at: "2026-05-09T12:10:00.000Z" },
      { status: "Chargé camion", at: "2026-05-15T07:55:00.000Z" },
      { status: "En route", at: "2026-05-15T08:12:00.000Z" },
      { status: "À la frontière", at: "2026-05-16T01:35:00.000Z" },
    ],
  },
  {
    id: "ct-58381",
    number: "CT-2026-58381",
    senderName: "Amine R.",
    destinationCity: "Marseille",
    destinationCountry: "France",
    status: "Arrivé au pays de destination",
    history: [
      { status: "Colis enregistré", at: "2026-05-08T13:00:00.000Z" },
      { status: "Chargé camion", at: "2026-05-15T07:30:00.000Z" },
      { status: "En route", at: "2026-05-15T08:00:00.000Z" },
      { status: "À la frontière", at: "2026-05-16T02:10:00.000Z" },
      { status: "Arrivé au pays de destination", at: "2026-05-16T11:20:00.000Z" },
    ],
  },
  {
    id: "ct-58376",
    number: "CT-2026-58376",
    senderName: "Hajar M.",
    destinationCity: "Paris",
    destinationCountry: "France",
    status: "Livré",
    history: [
      { status: "Colis enregistré", at: "2026-05-06T10:25:00.000Z" },
      { status: "Chargé camion", at: "2026-05-12T07:15:00.000Z" },
      { status: "En route", at: "2026-05-12T08:05:00.000Z" },
      { status: "Arrivé au pays de destination", at: "2026-05-13T09:45:00.000Z" },
      { status: "Livré", at: "2026-05-13T15:30:00.000Z" },
    ],
  },
];

export function findChauffeurParcel(value: string) {
  const normalized = value.trim().toLowerCase();
  return chauffeurParcels.find(
    (parcel) => parcel.number.toLowerCase() === normalized || parcel.id.toLowerCase() === normalized,
  );
}

export function getChauffeurStats() {
  return {
    loaded: chauffeurParcels.filter((parcel) => parcel.status === "Chargé camion").length,
    enRoute: chauffeurParcels.filter((parcel) =>
      ["En route", "À la frontière", "Arrivé au pays de destination"].includes(parcel.status),
    ).length,
    delivered: chauffeurParcels.filter((parcel) => parcel.status === "Livré").length,
  };
}

export function getStatusTone(status: ChauffeurStatus) {
  if (status === "Livré") return "bg-emerald-50 text-emerald-700 border-emerald-100";
  if (status === "Retardé" || status === "Annulé") return "bg-red-50 text-red-700 border-red-100";
  if (status === "En route" || status === "À la frontière") return "bg-blue-50 text-blue-700 border-blue-100";
  if (status === "Arrivé au pays de destination") return "bg-purple-50 text-purple-700 border-purple-100";
  return "bg-amber-50 text-amber-700 border-amber-100";
}
