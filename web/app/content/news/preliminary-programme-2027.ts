import { newsPostSchema, type NewsPost } from "../types";

// Hand-maintained (not generated, not on the legacy site): announcement of the preliminary
// programme of the 2027 festival (2026-11-26), linking to its section on the Festival 2027 page
// (the anchor "programme" there). English written for the site from the choir's programme
// document; Greek: my translation, to be reviewed by the choir.
const data: NewsPost = {
  slug: "preliminary-programme-2027",
  title: {
    en: "The preliminary programme of the 45th International Choral Festival of Preveza",
    el: "Το προκαταρκτικό πρόγραμμα του 45ου Διεθνούς Χορωδιακού Φεστιβάλ Πρέβεζας",
  },
  date: "2026-11-26",
  hero: "/img/fest-logo.webp",
  gallery: [],
  body: {
    en: [
      "**The preliminary programme of the 45th International Choral Festival and the 31st International Choral Competition of Preveza (8–11 July 2027) has been announced.**",
      "The choirs arrive on Wednesday 7 and Thursday 8 July. On Thursday evening, after street performances around the city, all participating choirs parade to the “Giannis Ritsos” Open Garden Theatre for the Opening Ceremony.",
      "The competition sessions take place on Friday 9 and Saturday 10 July at the Cultural Centre of the Holy Metropolis of Preveza, with street performances and concerts at various locations throughout the city every evening.",
      "On Sunday 11 July, the Closing Ceremony at the Ancient Odeon of Nikopolis brings the festival to a close with the announcement of the results and performances by the award-winning choirs in each category.",
      "[See the preliminary programme](@/festival/2027#programme)",
      "The programme is subject to change. The final detailed programme, including confirmed times, venues and competition schedules, will be announced in due course.",
    ],
    el: [
      "**Ανακοινώθηκε το προκαταρκτικό πρόγραμμα του 45ου Διεθνούς Χορωδιακού Φεστιβάλ και του 31ου Διεθνούς Χορωδιακού Διαγωνισμού Πρέβεζας (8–11 Ιουλίου 2027).**",
      "Οι χορωδίες φθάνουν την Τετάρτη 7 και την Πέμπτη 8 Ιουλίου. Την Πέμπτη το βράδυ, μετά τις εμφανίσεις σε διάφορα σημεία της πόλης, όλες οι συμμετέχουσες χορωδίες παρελαύνουν προς το Θέατρο Κήπου «Γιάννης Ρίτσος» για την Τελετή Έναρξης.",
      "Ο διαγωνισμός διεξάγεται την Παρασκευή 9 και το Σάββατο 10 Ιουλίου στο Πνευματικό Κέντρο της Ιεράς Μητροπόλεως Πρεβέζης, με εμφανίσεις και συναυλίες σε διάφορα σημεία της πόλης κάθε βράδυ.",
      "Την Κυριακή 11 Ιουλίου, η Τελετή Λήξης στο Ρωμαϊκό Ωδείο της Αρχαίας Νικόπολης ολοκληρώνει το φεστιβάλ με την ανακοίνωση των αποτελεσμάτων και τις εμφανίσεις των βραβευμένων χορωδιών κάθε κατηγορίας.",
      "[Δείτε το προκαταρκτικό πρόγραμμα](@/festival/2027#programme)",
      "Το πρόγραμμα ενδέχεται να αλλάξει. Το τελικό αναλυτικό πρόγραμμα, με τις οριστικές ώρες, τους χώρους και το πρόγραμμα του διαγωνισμού, θα ανακοινωθεί έγκαιρα.",
    ],
  },
};

export default newsPostSchema.parse(data);
