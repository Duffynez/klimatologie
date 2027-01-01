// Kotva skupiny v rozcestníku odvozená z jejího názvu: „Sníh a led“ dává „snih-a-led“.
// Stejnou funkci používá rozcestník pro `id` nadpisu i štítek článku pro odkaz na skupinu.
export function groupAnchor(title: string) {
  return title
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
