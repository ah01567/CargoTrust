export type AdminRow = Record<string, string | number>;

export const revenueData = [
  { mois: "Jan", revenus: 12000, colis: 2180, agences: 31 },
  { mois: "Fév", revenus: 15000, colis: 2460, agences: 34 },
  { mois: "Mar", revenus: 18000, colis: 2780, agences: 37 },
  { mois: "Avr", revenus: 16000, colis: 3010, agences: 40 },
  { mois: "Mai", revenus: 21000, colis: 3390, agences: 44 },
  { mois: "Juin", revenus: 23500, colis: 3842, agences: 47 },
];

export const countryData = [
  { nom: "Maroc", colis: 1840, agences: 18, revenus: 9200 },
  { nom: "France", colis: 920, agences: 12, revenus: 6100 },
  { nom: "Espagne", colis: 540, agences: 7, revenus: 3500 },
  { nom: "Belgique", colis: 310, agences: 4, revenus: 2700 },
  { nom: "Pays-Bas", colis: 232, agences: 3, revenus: 2000 },
];

export const agencies: AdminRow[] = [
  { nom: "TransMaghreb Express", pays: "Maroc", ville: "Casablanca", proprietaire: "Karim Benali", abonnement: "Actif", statut: "Actif", badge: "Vérifié", creation: "02/06/2026" },
  { nom: "AlphaFret International", pays: "France", ville: "Paris", proprietaire: "Sophie Moreau", abonnement: "Actif", statut: "Actif", badge: "Vérifié", creation: "28/05/2026" },
  { nom: "IberiaCargo", pays: "Espagne", ville: "Madrid", proprietaire: "Luis García", abonnement: "Actif", statut: "Actif", badge: "Non vérifié", creation: "19/05/2026" },
  { nom: "BelgoColis", pays: "Belgique", ville: "Bruxelles", proprietaire: "Marc Dubois", abonnement: "Expiré", statut: "Expiré", badge: "Non vérifié", creation: "08/04/2026" },
  { nom: "NordFret", pays: "Pays-Bas", ville: "Amsterdam", proprietaire: "Jan van der Berg", abonnement: "Actif", statut: "Actif", badge: "Vérifié", creation: "15/03/2026" },
  { nom: "SudExpress", pays: "Maroc", ville: "Marrakech", proprietaire: "Fatima Zahra", abonnement: "Suspendu", statut: "Suspendu", badge: "Non vérifié", creation: "12/03/2026" },
  { nom: "MedTransit", pays: "Italie", ville: "Milan", proprietaire: "Giorgio Rossi", abonnement: "Actif", statut: "Actif", badge: "Vérifié", creation: "04/03/2026" },
  { nom: "AtlasShipping", pays: "Maroc", ville: "Tanger", proprietaire: "Youssef Alami", abonnement: "Actif", statut: "Actif", badge: "Vérifié", creation: "01/01/2026" },
  { nom: "EuroCargo Direct", pays: "Allemagne", ville: "Berlin", proprietaire: "Klaus Müller", abonnement: "Actif", statut: "Actif", badge: "Non vérifié", creation: "18/12/2025" },
  { nom: "RapidFret Maroc", pays: "Maroc", ville: "Rabat", proprietaire: "Hamid Idrissi", abonnement: "Expiré", statut: "Expiré", badge: "Non vérifié", creation: "03/10/2025" },
];

export const users: AdminRow[] = [
  { nom: "Youssef Alami", email: "youssef@atlasshipping.com", role: "Propriétaire", agence: "AtlasShipping", statut: "Actif", connexion: "Il y a 2h" },
  { nom: "Fatima Zahra", email: "fz@sudexpress.com", role: "Propriétaire", agence: "SudExpress", statut: "Suspendu", connexion: "Il y a 3 jours" },
  { nom: "Mehdi Raji", email: "mehdi@atlasshipping.com", role: "Manager", agence: "AtlasShipping", statut: "Actif", connexion: "Il y a 5h" },
  { nom: "Sophie Moreau", email: "sophie@alphafret.fr", role: "Propriétaire", agence: "AlphaFret", statut: "Actif", connexion: "Il y a 1h" },
  { nom: "Karim Tazi", email: "ktazi@atlasshipping.com", role: "Employé", agence: "AtlasShipping", statut: "Actif", connexion: "Aujourd'hui" },
  { nom: "Jan van der Berg", email: "jan@nordfret.nl", role: "Propriétaire", agence: "NordFret", statut: "Actif", connexion: "Il y a 1 jour" },
  { nom: "Luis García", email: "luis@iberiacargo.es", role: "Propriétaire", agence: "IberiaCargo", statut: "Actif", connexion: "Il y a 4h" },
  { nom: "Ahmed Chauffeur", email: "ahmed@chauffeur.com", role: "Chauffeur", agence: "AtlasShipping", statut: "Actif", connexion: "Il y a 30min" },
];

export const subscriptions: AdminRow[] = [
  { agence: "AtlasShipping", plan: "Founding Agencies", prix: "500 DH/mois", debut: "01/01/2026", expiration: "31/12/2026", statut: "Actif" },
  { agence: "AlphaFret", plan: "Founding Agencies", prix: "500 DH/mois", debut: "15/02/2026", expiration: "14/02/2027", statut: "Actif" },
  { agence: "BelgoColis", plan: "Founding Agencies", prix: "500 DH/mois", debut: "01/11/2025", expiration: "31/01/2026", statut: "Expiré" },
  { agence: "NordFret", plan: "Founding Agencies", prix: "500 DH/mois", debut: "01/03/2026", expiration: "28/02/2027", statut: "Actif" },
  { agence: "SudExpress", plan: "Founding Agencies", prix: "500 DH/mois", debut: "01/01/2026", expiration: "31/03/2026", statut: "Suspendu" },
  { agence: "RapidFret", plan: "Founding Agencies", prix: "500 DH/mois", debut: "01/10/2025", expiration: "31/12/2025", statut: "Expiré" },
];

export const payments: AdminRow[] = [
  { reference: "PAY-001", agence: "AtlasShipping", montant: "500 DH", type: "Abonnement", mode: "Virement", date: "01/06/2026", statut: "Payé" },
  { reference: "PAY-002", agence: "AlphaFret", montant: "500 DH", type: "Abonnement", mode: "Espèces", date: "01/06/2026", statut: "Payé" },
  { reference: "PAY-003", agence: "NordFret", montant: "500 DH", type: "Abonnement", mode: "Virement", date: "01/06/2026", statut: "Payé" },
  { reference: "PAY-004", agence: "IberiaCargo", montant: "500 DH", type: "Abonnement", mode: "Chèque", date: "01/05/2026", statut: "Payé" },
  { reference: "PAY-005", agence: "BelgoColis", montant: "500 DH", type: "Abonnement", mode: "Virement", date: "01/01/2026", statut: "En attente" },
  { reference: "PAY-006", agence: "MedTransit", montant: "500 DH", type: "Abonnement", mode: "Espèces", date: "01/06/2026", statut: "Payé" },
  { reference: "PAY-007", agence: "SudExpress", montant: "500 DH", type: "Abonnement", mode: "Virement", date: "01/03/2026", statut: "Échoué" },
  { reference: "PAY-008", agence: "AtlasShipping", montant: "1 200 DH", type: "Setup", mode: "Espèces", date: "15/01/2026", statut: "Payé" },
];

export const parcels: AdminRow[] = [
  ["CT-2026-00142", "AtlasShipping", "Mohammed Idrissi", "Paris, France", "En route", "01/06/2026"],
  ["CT-2026-00141", "AlphaFret", "Jean Dupont", "Casablanca, Maroc", "Livré", "30/05/2026"],
  ["CT-2026-00140", "AtlasShipping", "Amina Chaoui", "Madrid, Espagne", "À la frontière", "29/05/2026"],
  ["CT-2026-00139", "NordFret", "Khalid Bennis", "Amsterdam, Pays-Bas", "En dépôt", "28/05/2026"],
  ["CT-2026-00138", "IberiaCargo", "Carlos Ruiz", "Tanger, Maroc", "Chargé camion", "27/05/2026"],
  ["CT-2026-00137", "MedTransit", "Giulia Romano", "Bruxelles, Belgique", "Livré", "26/05/2026"],
  ["CT-2026-00136", "AtlasShipping", "Sara Filali", "Lyon, France", "Retardé", "25/05/2026"],
  ["CT-2026-00135", "BelgoColis", "Pierre Martin", "Rabat, Maroc", "Annulé", "24/05/2026"],
  ["CT-2026-00134", "AtlasShipping", "Nadia Berrada", "Berlin, Allemagne", "En livraison", "23/05/2026"],
  ["CT-2026-00133", "NordFret", "Yassine Tahiri", "Milan, Italie", "Livré", "22/05/2026"],
].map(([numero, agence, expediteur, destination, statut, date]) => ({ numero, agence, expediteur, destination, statut, date }));

export const complaints: AdminRow[] = [
  ["REC-001", "CT-2026-00136", "Sara Filali", "AtlasShipping", "Colis retardé", "Ouverte", "02/06/2026"],
  ["REC-002", "CT-2026-00141", "Jean Dupont", "AlphaFret", "Colis endommagé", "En cours", "31/05/2026"],
  ["REC-003", "CT-2026-00138", "Carlos Ruiz", "IberiaCargo", "Mauvaise destination", "Résolue", "28/05/2026"],
  ["REC-004", "CT-2026-00134", "Nadia Berrada", "AtlasShipping", "Colis perdu", "Ouverte", "25/05/2026"],
  ["REC-005", "CT-2026-00133", "Yassine Tahiri", "NordFret", "Délai non respecté", "Résolue", "22/05/2026"],
].map(([reference, colis, client, agence, motif, statut, date]) => ({ reference, colis, client, agence, motif, statut, date }));

export const countries: AdminRow[] = [
  { nom: "Maroc", code: "MA", agences: 18, statut: "Actif" }, { nom: "France", code: "FR", agences: 12, statut: "Actif" },
  { nom: "Espagne", code: "ES", agences: 7, statut: "Actif" }, { nom: "Belgique", code: "BE", agences: 4, statut: "Actif" },
  { nom: "Pays-Bas", code: "NL", agences: 3, statut: "Actif" }, { nom: "Italie", code: "IT", agences: 2, statut: "Actif" },
  { nom: "Allemagne", code: "DE", agences: 1, statut: "Actif" },
];

export const cities: AdminRow[] = [
  ["Casablanca", "Maroc", 8], ["Tanger", "Maroc", 4], ["Paris", "France", 5], ["Madrid", "Espagne", 3],
  ["Bruxelles", "Belgique", 2], ["Amsterdam", "Pays-Bas", 2], ["Rabat", "Maroc", 3], ["Marrakech", "Maroc", 2],
  ["Milan", "Italie", 1], ["Berlin", "Allemagne", 1],
].map(([ville, pays, agences]) => ({ ville, pays, agences, statut: "Actif" }));

export const routes: AdminRow[] = [
  ["Maroc → France", 22, 1240], ["France → Maroc", 18, 980], ["Maroc → Espagne", 14, 620],
  ["Espagne → Maroc", 10, 540], ["Maroc → Belgique", 8, 310], ["Maroc → Pays-Bas", 6, 232],
].map(([route, agences, colis]) => ({ route, agences, colis, statut: "Actif" }));

export const capacities: AdminRow[] = [
  ["AtlasShipping", "Tanger", "Paris", "10/06/2026", "800 kg", "8 DH/kg", "Disponible"],
  ["AlphaFret", "Paris", "Casablanca", "12/06/2026", "500 kg", "10 DH/kg", "Disponible"],
  ["NordFret", "Amsterdam", "Rabat", "15/06/2026", "1200 kg", "7 DH/kg", "Réservé"],
  ["IberiaCargo", "Madrid", "Tanger", "08/06/2026", "300 kg", "9 DH/kg", "Complet"],
  ["MedTransit", "Milan", "Casablanca", "20/06/2026", "600 kg", "11 DH/kg", "Disponible"],
].map(([agence, depart, destination, date, capacite, prix, statut]) => ({ agence, depart, destination, date, capacite, prix, statut }));

export const collaborations: AdminRow[] = [
  ["AlphaFret", "AtlasShipping", "Paris → Tanger", "05/06/2026", "Accepté"],
  ["NordFret", "IberiaCargo", "Amsterdam → Madrid", "03/06/2026", "En attente"],
  ["MedTransit", "AlphaFret", "Milan → Paris", "01/06/2026", "Refusé"],
  ["BelgoColis", "NordFret", "Bruxelles → Amsterdam", "28/05/2026", "Terminé"],
  ["AtlasShipping", "MedTransit", "Tanger → Milan", "25/05/2026", "Terminé"],
].map(([demandeuse, hote, route, date, statut]) => ({ demandeuse, hote, route, date, statut }));

export const notifications: AdminRow[] = [
  { titre: "Nouvelle version CargoShare", message: "La réservation de capacité bénéficie désormais d'un suivi enrichi.", destinataires: "Toutes les agences", date: "03/06/2026", statut: "Envoyée" },
  { titre: "Maintenance planifiée", message: "Une maintenance aura lieu dimanche entre 02h00 et 03h00.", destinataires: "Agences actives", date: "28/05/2026", statut: "Envoyée" },
  { titre: "Rappel de conformité", message: "Merci de vérifier les documents légaux de votre agence.", destinataires: "12 agences", date: "18/05/2026", statut: "Envoyée" },
];

export const trustScores: AdminRow[] = [
  ["AtlasShipping", 94, 42, "1,2 %", "97 %", "Vérifié"], ["AlphaFret", 91, 36, "1,8 %", "95 %", "Vérifié"],
  ["NordFret", 88, 29, "2,1 %", "93 %", "Vérifié"], ["IberiaCargo", 76, 18, "4,8 %", "84 %", "Non vérifié"],
  ["BelgoColis", 61, 9, "8,2 %", "72 %", "Non vérifié"],
].map(([agence, score, collaborations, reclamations, ponctualite, badge]) => ({ agence, score, collaborations, reclamations, ponctualite, badge }));

export const auditLogs: AdminRow[] = [
  ["05/06/2026 09:42", "Amine El Mansouri", "Suspension agence", "SudExpress", "196.70.12.41"],
  ["05/06/2026 08:15", "Nadia Admin", "Modification abonnement", "AtlasShipping", "105.73.22.18"],
  ["04/06/2026 17:31", "Amine El Mansouri", "Suppression utilisateur", "user-284", "196.70.12.41"],
  ["04/06/2026 15:08", "Support CargoTrust", "Changement statut colis", "CT-2026-00136", "41.248.31.9"],
  ["04/06/2026 11:52", "Nadia Admin", "Attribution badge", "NordFret", "105.73.22.18"],
  ["03/06/2026 16:20", "Support CargoTrust", "Clôture réclamation", "REC-003", "41.248.31.9"],
  ["03/06/2026 10:04", "Amine El Mansouri", "Création agence", "TransMaghreb Express", "196.70.12.41"],
  ["02/06/2026 18:44", "Nadia Admin", "Annonce envoyée", "Toutes les agences", "105.73.22.18"],
].map(([date, utilisateur, action, entite, ip]) => ({ date, utilisateur, action, entite, ip }));

export const conversations = [
  { agence: "AlphaFret ↔ AtlasShipping", route: "Paris → Tanger", preview: "La capacité de 500 kg est confirmée pour vendredi.", date: "Il y a 12 min" },
  { agence: "NordFret ↔ IberiaCargo", route: "Amsterdam → Madrid", preview: "Pouvez-vous transmettre les documents douaniers ?", date: "Il y a 2h" },
  { agence: "MedTransit ↔ AlphaFret", route: "Milan → Paris", preview: "Merci, le litige a été transmis au support.", date: "Hier" },
];
