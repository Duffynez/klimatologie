// Kotva skupiny v rozcestníku odvozená z jejího názvu: „Led a sníh“ dává „led-a-snih“.
// Stejnou funkci používá rozcestník pro `id` nadpisu i štítek článku pro odkaz na skupinu.
export function groupAnchor(title: string) {
  return title
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
