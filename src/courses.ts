import type { CourseSection } from "./content"

const p = (fr: string, en: string) => ({ t: "p" as const, fr, en })
const math = (fr: string, en = fr) => ({ t: "math" as const, fr, en })
const fig = (id: "pair" | "pants" | "star" | "bridges" | "letter") => ({ t: "fig" as const, id })

export const fluxCourse: CourseSection[] = [
  {
    heading: { fr: "Loi 1. Primauté topologique", en: "Law 1. Topological primacy" },
    bits: [
      p(
        "Le temps étant un flux moteur irréversible que le système subit, l’optimisation de la circulation de l’information repose en premier lieu sur la structuration topologique de l’espace — orifices, ponts et connexité — avant toute optimisation métrique ou paramétrique.",
        "Time is an irreversible driving flux the system undergoes, so optimising how information circulates rests first on the topological structure of space — orifices, bridges and connectedness — before any metric or parametric optimisation.",
      ),
      p(
        "L’espace est une coupe instantanée du flux. Si le temps est le flux orienté qui pousse et génère le réel, alors en coupant ce flux à un instant t donné, on obtient un ensemble figé de tout ce qui existe à ce moment précis. Cet ensemble est l’espace. L’espace n’a pas besoin d’être défini par des coordonnées ou une géométrie : c’est la classe d’équivalence de la simultanéité, tout ce qui partage le même t dans le flux.",
        "Space is an instantaneous cut of the flux. If time is the oriented flux that pushes and generates what is real, then cutting that flux at a given instant t yields a frozen set of everything that exists at that precise moment. That set is space. Space does not need to be defined by coordinates or a geometry: it is the equivalence class of simultaneity, everything that shares the same t in the flux.",
      ),
      p(
        "Tout ce qui existe dans le temps appartient à l’espace. Le flux temporel ne peut pas agir hors de l’espace. Dès qu’un élément subit la poussée du temps, dès qu’il s’actualise, il appartient de fait à l’ensemble Espace. Que cet élément soit un point (0D), un orifice (D−1) ou un objet complexe de dimension D, sa dimension n’est qu’une propriété locale. Son appartenance à l’espace vient uniquement du fait qu’il est porté par le flux temporel au même instant t.",
        "Everything that exists in time belongs to space. The temporal flux cannot act outside space. As soon as an element undergoes the push of time, as soon as it becomes actual, it belongs to the set Space. Whether that element is a point (0D), an orifice (D−1) or a complex object of dimension D, its dimension is only a local property. Its belonging to space comes only from being carried by the temporal flux at the same instant t.",
      ),
      p(
        "Le temps est le flux orienté irréversible qui génère le passage d’un instant à l’autre. L’espace est l’ensemble global de tout ce qui existe simultanément à un instant t de ce flux, quelle que soit sa dimension D. La topologie, Card(T) = n − 1 + P, est la loi de structure interne : comment les éléments de cet espace sont reliés entre eux, et comment le flux temporel peut circuler de l’instant t à l’instant t+1.",
        "Time is the irreversible oriented flux that generates the passage from one instant to the next. Space is the global set of everything that exists simultaneously at an instant t of that flux, whatever its dimension D. The topology, Card(T) = n − 1 + P, is the law of internal structure: how the elements of that space are linked, and how the temporal flux can circulate from instant t to instant t+1.",
      ),
    ],
  },
  {
    heading: { fr: "Tron et orifice", en: "Tron and orifice" },
    bits: [
      p(
        "Un tron est une liaison entre deux orifices, sans croiser un autre tron. Plusieurs trons peuvent avoir un orifice en commun.",
        "A tron is a link between two orifices, without crossing another tron. Several trons may share one orifice.",
      ),
      fig("pair"),
      math("\\text{Tron} = T,\\quad \\text{orifice} = O"),
      p(
        "On peut dire qu’on a un T quand on a une liaison entre deux O différents, sans croiser un autre T.",
        "There is a T when there is a link between two distinct O, without crossing another T.",
      ),
      fig("pants"),
      math(
        "T_{1} = O_{1} + O_{2} \\quad \\text{ou} \\quad \\{O_{1}, O_{2}\\}",
        "T_{1} = O_{1} + O_{2} \\quad \\text{or} \\quad \\{O_{1}, O_{2}\\}",
      ),
      math(
        "T_{2} = O_{1} + O_{3} \\quad \\text{ou} \\quad \\{O_{1}, O_{3}\\}",
        "T_{2} = O_{1} + O_{3} \\quad \\text{or} \\quad \\{O_{1}, O_{3}\\}",
      ),
      math(
        "\\sum T \\text{ dans l'objet} = T_{1} + T_{2} \\quad \\text{ou} \\quad \\{T_{1}, T_{2}\\}",
        "\\sum T \\text{ in the object} = T_{1} + T_{2} \\quad \\text{or} \\quad \\{T_{1}, T_{2}\\}",
      ),
    ],
  },
  {
    heading: { fr: "Famille 1", en: "Family 1" },
    bits: [
      p(
        "On peut définir une famille d’objets dont tous les trons passent par un orifice O₁. D’où :",
        "One can define a family of objects in which every tron passes through one orifice O₁. Hence:",
      ),
      math("T = { {O₁, O₂}, {O₁, O₃}, …, {O₁, Oₘ} }"),
      p(
        "T est l’ensemble des trons.",
        "T is the set of trons.",
      ),
      p(
        "Corollaire. Pour tout objet de cette famille à m orifices, le cardinal de l’ensemble des trons est",
        "Corollary. For every object of this family with m orifices, the cardinality of the set of trons is",
      ),
      math("Card(T) = m − 1"),
      fig("star"),
    ],
  },
  {
    heading: { fr: "Famille 2. Le pont", en: "Family 2. The bridge" },
    bits: [
      p(
        "Si on note m₁ les orifices d’un côté du pont, formant m₁ − 1 trons, et m₂ les orifices de l’autre côté, formant m₂ − 1 trons, l’objet a m = m₁ + m₂ orifices, chaque orifice ayant un rôle fixe.",
        "If m₁ is the number of orifices on one side of the bridge, forming m₁ − 1 trons, and m₂ the number of orifices on the other side, forming m₂ − 1 trons, the object has m = m₁ + m₂ orifices, each orifice having a fixed role.",
      ),
      p(
        "On peut définir une famille d’objets où il y a un pont entre plusieurs trons, avec au moins un tron de chaque côté du pont.",
        "One can define a family of objects in which there is a bridge between several trons, with at least one tron on each side of the bridge.",
      ),
      fig("bridges"),
      p(
        "Si on impose un sens de circulation unique d’un flux entre les deux orifices d’un tron, alors chaque orifice Oᵢ ne peut avoir qu’un seul rôle fixe : soit entrée, départ du flux, soit sortie, arrivée du flux.",
        "If one imposes a single sense of circulation of a flux between the two orifices of a tron, then each orifice Oᵢ can have only one fixed role: either entry, where the flux leaves, or exit, where the flux arrives.",
      ),
      p(
        "On ne peut tracer qu’un seul tron-pont, Tpont. Il relie les deux côtés sans inverser le sens du flux, et sans croiser un autre tron.",
        "Only one bridge-tron can be drawn, Tpont. It joins the two sides without reversing the sense of the flux, and without crossing another tron.",
      ),
      math(
        "T_{\\mathrm{pont}} = (O_{\\mathrm{entrée}} \\to O_{\\mathrm{sortie}})",
        "T_{\\mathrm{pont}} = (O_{\\mathrm{entry}} \\to O_{\\mathrm{exit}})",
      ),
      p(
        "Corollaire. En additionnant les trons de chaque côté et le pont unique, l’ensemble des trons T a pour cardinal",
        "Corollary. Adding the trons on each side and the single bridge, the set of trons T has cardinality",
      ),
      math("Card(T) = (m₁ − 1) + (m₂ − 1) + 1 = m₁ + m₂ − 1 = m − 1"),
      p(
        "Le cardinal est invariant par changement d’orientation du flux.",
        "The cardinality is invariant under a change of orientation of the flux.",
      ),
    ],
  },
  {
    heading: { fr: "Généralisation. Famille 2 par récurrence", en: "Generalisation. Family 2 by induction" },
    bits: [
      p(
        "Tout objet de la famille 2 formé par l’assemblage de k membres de la famille 1, reliés successivement par k − 1 ponts uniques, sans boucle fermée, vérifie Card(T) = n − 1, quel que soit l’entier k ≥ 1.",
        "Every family-2 object formed by assembling k members of family 1, joined in succession by k − 1 unique bridges, with no closed loop, satisfies Card(T) = n − 1, for every integer k ≥ 1.",
      ),
      p(
        "Soit P(k) : un objet composé de k membres de la famille 1, reliés par k − 1 ponts, possède n orifices et Card(T) = n − 1.",
        "Let P(k): an object made of k members of family 1, joined by k − 1 bridges, has n orifices and Card(T) = n − 1.",
      ),
      p(
        "Initialisation, k = 1. Pour un membre de la famille 1 sans pont, on a Card(T) = m − 1. Donc P(1) est vraie.",
        "Base, k = 1. For a member of family 1 with no bridge, Card(T) = m − 1. So P(1) holds.",
      ),
      p(
        "Hérédité. Supposons P(k) vraie pour un assemblage fixé de k membres de la famille 1, avec Nₖ orifices et Nₖ − 1 trons. On relie à cet ensemble un (k+1)-ième membre de la famille 1, possédant m orifices et donc m − 1 trons, à l’aide d’un seul tron-pont Tpont = (Oentrée → Osortie), conformément à la règle de circulation du flux. Le nouvel objet possède",
        "Inductive step. Assume P(k) holds for a fixed assembly of k members of family 1, with Nₖ orifices and Nₖ − 1 trons. Join to this set a (k+1)-th member of family 1, having m orifices and therefore m − 1 trons, by a single bridge-tron Tpont = (Oentry → Oexit), following the circulation rule of the flux. The new object has",
      ),
      math("Nₖ₊₁ = Nₖ + m"),
      p(
        "En additionnant les trons existants, ceux du nouveau bloc et le pont unique, le cardinal total de l’ensemble des trons devient",
        "Adding the existing trons, those of the new block and the single bridge, the total cardinality of the set of trons becomes",
      ),
      math("Card(Tₖ₊₁) = (Nₖ − 1) + (m − 1) + 1 = Nₖ + m − 1 = Nₖ₊₁ − 1"),
      p(
        "P(k+1) est donc vraie.",
        "So P(k+1) holds.",
      ),
      p(
        "Conclusion. Par récurrence, Card(T) = n − 1 est vraie pour tout assemblage connexe sans boucle, quel que soit le nombre de ponts.",
        "Conclusion. By induction, Card(T) = n − 1 holds for every connected assembly without a loop, whatever the number of bridges.",
      ),
    ],
  },
  {
    heading: { fr: "Famille 3", en: "Family 3" },
    bits: [
      p(
        "On définit la famille 3 comme l’ensemble des objets obtenus en partant d’un objet de la famille 1, à m orifices et m − 1 trons, auquel on ajoute P ponts internes reliant deux branches déjà connectées entre elles, créant ainsi P boucles fermées.",
        "Family 3 is the set of objects obtained by starting from a family-1 object, with m orifices and m − 1 trons, and adding P internal bridges that join two branches already connected to each other, thus creating P closed loops.",
      ),
      fig("letter"),
      p(
        "Application de la règle du flux. D’après la propriété de circulation unique établie pour la famille 2, chaque orifice conserve un rôle fixe, entrée ou sortie. L’ajout d’un pont interne ne peut donc être traversé que dans un seul sens, sans inverser le flux et sans croiser un autre tron.",
        "Application of the flux rule. By the unique-circulation property established for family 2, each orifice keeps a fixed role, entry or exit. An added internal bridge can therefore be crossed in only one sense, without reversing the flux and without crossing another tron.",
      ),
      p(
        "Chaque pont interne génère ainsi un seul tron supplémentaire, Tpont = (Oentrée → Osortie), tout en conservant le réseau existant de m orifices.",
        "Each internal bridge thus generates a single extra tron, Tpont = (Oentry → Oexit), while keeping the existing network of m orifices.",
      ),
      p(
        "Pour tout objet de la famille 3 possédant m orifices et P ponts internes, boucles fermées, le cardinal de l’ensemble des trons est",
        "For every family-3 object with m orifices and P internal bridges, closed loops, the cardinality of the set of trons is",
      ),
      math("Card(T) = m − 1 + P"),
      p(
        "Exemple. Sur le dessin, m = 3 orifices et P = 1. D’où",
        "Example. On the drawing, m = 3 orifices and P = 1. Hence",
      ),
      math("Card(T) = 3 − 1 + 1 = 3"),
    ],
  },
  {
    heading: { fr: "Axiome de la capacité du pont", en: "Bridge-capacity axiom" },
    bits: [
      p(
        "Un pont est la liaison entre deux orifices. Ces deux orifices peuvent appartenir à deux trons différents, T₁ et T₂. On les note OP₁ et OP₂.",
        "A bridge is the link between two orifices. Those two orifices may belong to two different trons, T₁ and T₂. Call them OP₁ and OP₂.",
      ),
      p(
        "Axiome. Un pont ne peut être traversé que par un flux élémentaire unique, quel que soit le sens de circulation.",
        "Axiom. A bridge can be crossed only by a single elementary flux, whatever the sense of circulation.",
      ),
      p(
        "Lemme des flux, unicité du tron-pont. Lorsqu’un pont relie deux côtés contenant respectivement un nombre quelconque N₁ et N₂ de trons, il existe un et un seul tron-pont TP valide traversant le pont, quelle que soit l’orientation initiale des flux.",
        "Flux lemma, uniqueness of the bridge-tron. When a bridge joins two sides containing respectively any numbers N₁ and N₂ of trons, there exists one and only one valid bridge-tron TP crossing the bridge, whatever the initial orientation of the fluxes.",
      ),
      p(
        "Réduction locale. Par définition, le pont ne raccorde localement que deux trons précis : T₁ du côté 1, et T₂ du côté 2. Quelle que soit l’orientation globale de leurs flux, chacun de ces trons possède une entrée et une sortie. Il existe donc toujours au moins une entrée E d’un côté et une sortie S de l’autre, permettant de former un tron-pont",
        "Local reduction. By definition, the bridge locally joins only two precise trons: T₁ on side 1, and T₂ on side 2. Whatever the global orientation of their fluxes, each of these trons has an entry and an exit. There is therefore always at least one entry E on one side and one exit S on the other, which form a bridge-tron",
      ),
      math("TP = E → OP₁ → OP₂ → S"),
      p(
        "ou le même chemin dans le sens inverse.",
        "or the same path in the reverse sense.",
      ),
      p(
        "Unicité. Dès qu’un tel tron-pont TP est établi, l’axiome de capacité du pont sature le conduit et interdit à tout autre flux d’y circuler. Cela exclut toute liaison supplémentaire issue de T₁, de T₂, ou de tout autre tron des deux côtés.",
        "Uniqueness. Once such a bridge-tron TP is established, the capacity axiom saturates the conduit and forbids any other flux from circulating there. That excludes any further link coming from T₁, from T₂, or from any other tron on either side.",
      ),
      p(
        "Quels que soient N₁ et N₂, l’ajout d’un pont génère exactement un unique tron-pont TP.",
        "Whatever N₁ and N₂, adding a bridge generates exactly one unique bridge-tron TP.",
      ),
      p(
        "Un tron est toute liaison orientée élémentaire valide reliant une entrée E à une sortie S.",
        "A tron is any valid elementary oriented link joining an entry E to an exit S.",
      ),
    ],
  },
  {
    heading: { fr: "Extension multidimensionnelle", en: "Multidimensional extension" },
    bits: [
      p(
        "L’ensemble de cette théorie — familles 1, 2, 3 et le lemme des flux — est invariant par changement de dimension, pour D ≥ 2.",
        "The whole of this theory — families 1, 2, 3 and the flux lemma — is invariant under a change of dimension, for D ≥ 2.",
      ),
      p(
        "Définition d’un orifice en dimension D. Pour un objet géométrique de dimension D, un orifice Oᵢ est une ouverture de dimension D−1 permettant l’entrée ou la sortie du flux : un segment en 2D, un disque en 3D, une sphère en 4D.",
        "Definition of an orifice in dimension D. For a geometric object of dimension D, an orifice Oᵢ is an opening of dimension D−1 through which the flux enters or leaves: a segment in 2D, a disk in 3D, a sphere in 4D.",
      ),
      p(
        "Conservation des axiomes. Un tron reste une liaison orientée élémentaire entre deux orifices de dimension D−1. Un pont reste un hyper-conduit élémentaire soumis au même axiome de capacité unique.",
        "The axioms are kept. A tron remains an elementary oriented link between two orifices of dimension D−1. A bridge remains an elementary hyper-conduit subject to the same unique-capacity axiom.",
      ),
      p(
        "Théorème, toute dimension D. La nature géométrique de l’orifice n’affectant pas la structure topologique des liaisons, pour tout objet connexe de dimension D possédant n orifices et P ponts internes, le cardinal de l’ensemble des trons reste",
        "Theorem, any dimension D. The geometric nature of the orifice does not affect the topological structure of the links, so for every connected object of dimension D with n orifices and P internal bridges, the cardinality of the set of trons remains",
      ),
      math("Card(T) = n − 1 + P"),
    ],
  },
]

export const squaresCourse: CourseSection[] = [
  {
    heading: { fr: "Somme des carrés", en: "Sum of squares" },
    bits: [
      math("S(n) = 1 + 4 + 9 + 16 + 25 + 36 + 49 + 64 + 81 + 100 + … + n²"),
      math("1 + 4 + 9 + 16 + 25 + 36 + 49 + 64 + 81 + 100 = 385 = k"),
      math("9 + 1 = 10"),
      math("16 + 4 = 20"),
      math("64 + 36 = 100"),
      math("81 + 49 = 130"),
      math("25 + 100 = 125"),
      math("11² = 10² + 2 × 1 × 10 + 1² = 121"),
      math("12² = 10² + 2 × 2 × 10 + 2² = 144"),
      math("20² = 10² + 2 × 10 × 10 + 10² = 400"),
      math("11² + … + 20² = 10 × 10² + 2 × (1 + 2 + … + 10) × 10 + k"),
      math("21² = 20² + 2 × 1 × 20 + 1² = 441"),
      math("21² + … + 30² = 10 × 20² + 2 × (1 + 2 + … + 10) × 20 + k"),
      math("21² + … + 30² = 10 × (2 × 10)² + 2 × (1 + 2 + … + 10) × 2 × 10 + k"),
      math("31² + … + 40² = 10 × (3 × 10)² + 2 × (1 + 2 + … + 10) × 3 × 10 + k"),
      math(
        "\\text{jusqu'à}\\quad 10 \\times ((n-1)\\times 10)^{2} + 2 \\times (1+2+\\ldots+10)\\times (n-1)\\times 10 + k",
        "\\text{up to}\\quad 10 \\times ((n-1)\\times 10)^{2} + 2 \\times (1+2+\\ldots+10)\\times (n-1)\\times 10 + k",
      ),
      math("1 + 2 + … + 10 = 110"),
      math("S = n × k + 110 × Σ_{j=1}^{n−1} (10 j) + 10 × Σ_{j=1}^{n−1} (10 j)²"),
      math("Σ_{j=1}^{n−1} (10 j) = 10 + 20 + … + (n − 1) × 10"),
      math("= \\dfrac{(n-1)\\times 10n}{2} = \\dfrac{10n^{2}-10n}{2} = 5(n^{2}-n)"),
      math("Σ_{j=1}^{n−1} (10 j)² = 100 × Σ_{j=1}^{n−1} j²"),
      math("S = n × k + 110 × 5 (n² − n) + 1000 × Σ_{j=1}^{n−1} j²"),
      math("k = 385,    n = N / 10"),
      math("S = 385 × N / 10 + 110 × 5 (N² / 100 − N / 10) + 1000 × Σ_{j=1}^{n−1} j²"),
      math("S(n) = 385 n + 110 × 5 (n² − n) + 1000 × Σ_{j=1}^{n−1} j²"),
      math("S(n) = 550 n² − 165 n + 1000 × Σ_{j=1}^{n−1} j²"),
      math("S(mn) = n × S(m) + m² × m × [m (n − 1) n / 2] + S(n − 1) × m³"),
      math("S(mn) = n × S(m) + m² × (m + 1) × [(n − 1) n / 2] + S(n − 1) × m³"),
      math("S(n) = 1² + 2² + … + n²"),
      math("S(n − 1) = 1² + 2² + … + (n − 1)²"),
      math("S(n) = S(n − 1) + n²"),
      math("S(n − 1) = S(n) − n²"),
      math("n = 10,    S(10) = 385"),
      math("S(9) = 1 + 4 + 9 + 16 + 25 + 36 + 49 + 64 + 81 = 285"),
      math("385 − 100 = 285"),
      math("m = 2,    S(2) = 5"),
      math("S(2n) = n × S(2) + 2² × 3 × n (n − 1) / 2 + 2³ × S(n − 1)"),
      math("= 5 n + 6 n (n − 1) + 8 × (S(n) − n²)"),
      math("= 5 n + 6 n² − 6 n + 8 S(n) − 8 n²"),
      math("= 8 S(n) − 2 n² − n"),
      math("\\text{on pose } n \\to m", "\\text{set } n \\to m"),
      math("S(2m) = 8 S(m) − 2 m² − m"),
      math(
        "\\text{pour } n = 2,\\quad S(n-1) = S(1) = 1",
        "\\text{for } n = 2,\\quad S(n-1) = S(1) = 1",
      ),
      math("S(2m) = 2 × S(m) + m² × (m + 1) × 1 + m³ × 1"),
      math("= 2 S(m) + m³ + m² + m³"),
      math("= 2 m³ + m² + 2 S(m)"),
      math("8 S(m) − 2 m² − m = 2 m³ + m² + 2 S(m)"),
      math("6 S(m) = 2 m³ + 3 m² + m"),
      math("2 m³ + 3 m² + m = m (m + 1) (2 m + 1)"),
      math("S(m) = \\dfrac{m(m+1)(2m+1)}{6}"),
    ],
  },
]

export const cubesCourse: CourseSection[] = [
  {
    heading: { fr: "Somme des cubes", en: "Sum of cubes" },
    bits: [
      math("S(n) = Σ_{k=0}^{n} k³ = 1 + 8 + 27 + 64 + 125 + 216 + 343 + 512"),
      math("+ 729 + 1000 + … + n³"),
      math("Σ k ∈ [1, 10] = 3025"),
      math("(a + b)³ = a³ + 3 a² b + 3 a b² + b³"),
      math("Σ k ∈ [11, 20]"),
      math("(10 + r)³ = 10³ + 3 × 10² × r + 3 × 10 × r² + r³"),
      math("20 = (10 + 10)³ = 10³ + 3 × 10² × 10 + 3 × 10 × 10² + 10³"),
      math("21 = (20 + 1)³ = 20³ + 3 × 20² × 1 + 3 × 20 × 1² + 1³"),
      math("30 = (20 + 10)³ = 20³ + 3 × 20² × 10 + 3 × 20 × 10² + 10³"),
      math("(n − 1) = ((n − 1) + 10)³ = (n − 1)³ + 3 (n − 1)² × 10 + 3 (n − 1) × 10² + 10³"),
      math("P = 55"),
      math("N = 385"),
      math("11 → 20 = 10 × 1³ × 10³ + 3 × 1² × 10² × P + 3 × 10 × 1 × N + S(10)"),
      math("21 → 30 = 10 × 2³ × 10³ + 3 × 2² × 10² × P + 3 × 10 × 2 × N + S(10)"),
      math("S(n) = n S(10) + 10 × 10³ × Σ_{j=1}^{n−1} j³ + 3 × 10² × P × Σ_{j=1}^{n−1} j² + 3 × 10 × N × Σ_{j=1}^{n−1} j"),
      math(
        "= n\\,S(10) + 10000\\,S(n-1) + 16500\\times\\dfrac{(n-1)n(2n-1)}{6} + 11550\\times\\dfrac{(n-1)n}{2}",
      ),
      math("3025 = S(10)"),
      math("\\text{on pose } n = m", "\\text{set } n = m"),
      math("S(m) = 3025 m + m⁴ S(n − 1) + 165 m² (n − 1) n (2 n − 1) / 6 + 1155 m n (n − 1) / 2"),
      math("S(mn) = n × S(m) + 3 m² N [m (n − 1) n / 2] + 165 m² [m (n − 1) (2 n − 1) / 6] + m⁴ S(n − 1)"),
      math("S(mn) = n × S(m) + 3 m N [m (n − 1) n / 2] + 3 m² × P [m (n − 1) (2 n − 1) / 6] + m⁴ S(n − 1)"),
      math("3 × 10² × P = 3 × 100 × 55 = 16500"),
      math("3 × 10 × N = 3 × 10 × 385 = 11550"),
      math("\\sum_{j=1}^{n-1} j^{2} = \\dfrac{(n-1)n(2n-1)}{6}"),
      math("\\sum_{j=1}^{n-1} j = \\dfrac{(n-1)n}{2}"),
      math("10 × 10³ = 10000"),
      math(
        "\\text{pour } m = 2,\\quad S(2) = 1^{3} + 2^{3} = 9",
        "\\text{for } m = 2,\\quad S(2) = 1^{3} + 2^{3} = 9",
      ),
      math("S(2n) = n S(2) + 3 × 2² [ 2 (2 + n) / 6 ] [ n (n − 1) / 2 ]"),
      math("+ 2 × 2² [ 2 (2 + n) / 2 ] [ n (n − 1) (2 n − 1) / 6 ] + 2⁴ S(n − 1)"),
      math("= 9 n + 3 × 5 [ n (n − 1) ] + 12 × 3 [ n (n − 1) (2 n − 1) ] + 16 S(n − 1)"),
      math("= 9 n + 15 n (n − 1) + 6 n (n − 1) (2 n − 1) + 16 S(n − 1)"),
      math("= 9 n + 15 n² − 15 n + 6 (2 n³ − 3 n² + n) + 16 S(n − 1)"),
      math("= 9 n + 15 n² − 15 n + 12 n³ − 18 n² + 6 n + 16 S(n − 1)"),
      math("= 12 n³ − 3 n² + 16 ( S(n) − n³ )"),
      math("= −4 n³ − 3 n² + 16 S(n)"),
      math("\\text{on pose } n \\to m", "\\text{set } n \\to m"),
      math("S(2m) = −4 m³ − 3 m² + 16 S(m)"),
      math(
        "\\text{pour } m = 2,\\quad S(n-1) = S(1) = 1",
        "\\text{for } m = 2,\\quad S(n-1) = S(1) = 1",
      ),
      math("S(2m) = 2 S(m) + 3 m [ m (m + 1) (2 m + 1) / 6 ] [ m (m − 1) / 2 ]"),
      math("+ 3 m² [ m (m + 1) / 2 ] [ m (m − 1) (2 m − 1) / 6 ] + m⁴ S(1)"),
      math("= 2 S(m) + 3 m (2 m³ + 3 m² + m) / 6 + 3 m² (m⁴ + m³) / 2 + m⁴"),
      math("= 2 S(m) + m (2 m³ + 3 m² + m) / 2 + 3 (m⁴ + m³) / 2 + m⁴"),
      math("= 2 S(m) + (2 m⁴ + 3 m³ + m²) / 2 + (3 m⁴ + 3 m³) / 2 + m⁴"),
      math("= 2 S(m) + m⁴ + (3/2) m³ + (1/2) m² + (3/2) m⁴ + (3/2) m³ + m⁴"),
      math("= 2 S(m) + (7/2) m⁴ + 3 m³ + (1/2) m²"),
      math("S(2m) \\text{ a deux écritures}", "S(2m) \\text{ has two writings}"),
      math("−4 m³ − 3 m² + 16 S(m) = 2 S(m) + (7/2) m⁴ + 3 m³ + (1/2) m²"),
      math("14 S(m) = (7/2) m⁴ + 7 m³ + (7/2) m²"),
      math("S(m) = (1/14) ( (7/2) m⁴ + 7 m³ + (7/2) m² )"),
      math("= m⁴ / 4 + m³ / 2 + m² / 4"),
      math("= (m² / 4) (m² + 2 m + 1)"),
      math("= (m² / 4) (m + 1)²"),
      math("= \\left[\\dfrac{m(m+1)}{2}\\right]^{2}"),
    ],
  },
]

export const oddSquaresCourse: CourseSection[] = [
  {
    heading: { fr: "Somme des carrés impairs", en: "Sum of odd squares" },
    bits: [
      math("S = 1² + 3² + 5² + 7² + 9² + 11² + 13² + 15² + 17² + 19² + …"),
      math("1² = 1"),
      math("3² = 9"),
      math("5² = 25"),
      math("7² = 49"),
      math("9² = 81"),
      math("1² + 3² + 5² + 7² + 9² = 1 + 9 + 25 + 49 + 81 = 165"),
      math("S(10) = 165"),
      math("1 + 3 + 5 + 7 + 9 = 25"),
      math("11² = 10² + 2 × 1 × 10 + 1² = 121"),
      math("13² = 10² + 2 × 3 × 10 + 3² = 169"),
      math("15² = 10² + 2 × 5 × 10 + 5² = 225"),
      math("17² = 10² + 2 × 7 × 10 + 7² = 289"),
      math("19² = 10² + 2 × 9 × 10 + 9² = 361"),
      math("11² + 13² + 15² + 17² + 19² = 5 × 10² + 2 × (1 + 3 + 5 + 7 + 9) × 10 + S(10)"),
      math("21² = 20² + 2 × 1 × 20 + 1² = 441"),
      math("23² = 20² + 2 × 3 × 20 + 3² = 529"),
      math("29² = 20² + 2 × 9 × 20 + 9² = 841"),
      math("21² + 23² + 25² + 27² + 29² = 5 × (2 × 10)² + 2 × (1 + 3 + 5 + 7 + 9) × (2 × 10) + S(10)"),
      math("31² + 33² + … + 39² = 5 × (3 × 10)² + 2 × (1 + 3 + 5 + 7 + 9) × (3 × 10) + S(10)"),
      math(
        "\\text{jusqu'à}\\quad 5 \\times ((n-1)\\times 10)^{2} + 2 \\times (1+3+5+7+9)\\times ((n-1)\\times 10) + S(10)",
        "\\text{up to}\\quad 5 \\times ((n-1)\\times 10)^{2} + 2 \\times (1+3+5+7+9)\\times ((n-1)\\times 10) + S(10)",
      ),
      math("S(n) = n S(10) + 2 Σ_{j=1}^{n−1} [ j × 10 × (1 + 3 + 5 + 7 + 9) ] + 5 Σ_{i=1}^{n−1} i² × 10²"),
      math("\\sum_{j=1}^{n-1} j = \\dfrac{n(n-1)}{2}"),
      math("\\sum_{i=1}^{n-1} i^{2} = \\dfrac{n(n-1)(2n-1)}{6}"),
      math("2 × 10 × 25 × Σ j = 500 × n (n − 1) / 2 = 250 n (n − 1)"),
      math("5 × 10² × Σ i² = 500 × n (n − 1) (2 n − 1) / 6"),
      math("= n S(10) + n (n − 1) × 10 × 25 + 5 [ n (n − 1) (2 n − 1) / 6 ] × 10²"),
      math("= n S(10) + 10 × 25 (n (n − 1)) + (5 / 6) (n² − n) (2 n − 1) × 10²"),
      math("= n S(10) + 10 × 25 (n² − n) + 10² × (5 / 6) (2 n³ − 3 n² + n)"),
      math("= n S(10) + 10 × 25 (n² − 10 × 25 × n) + (200 / 3) n³ − (500 / 2) n² + (500 / 6) n"),
      math("= 165 n + 250 n² − 250 n"),
      math("+ (500 / 3) n³ − (500 / 2) n² + (500 / 6) n"),
      math("= (500 / 3) n³ + n² ( (500 − 500) / 2 ) + n ( (510 + 200) / 6 )"),
      math("= \\dfrac{500}{3}n^{3} + \\dfrac{25}{3}n"),
      math("\\Rightarrow \\dfrac{5}{3}(100n^{3}+n)"),
      math("\\Rightarrow n\\left(\\dfrac{200}{3}n^{2}\\right) = \\dfrac{5}{3}"),
      math("\\Rightarrow \\dfrac{5}{3}n(100n^{2}-1)"),
      math("\\text{on pose } n = \\dfrac{N}{10}", "\\text{set } n = \\dfrac{N}{10}"),
      math("S(n) = N"),
      math(
        "S(N) = \\dfrac{5}{3}\\times\\dfrac{N}{10}\\times\\left(\\dfrac{100N^{2}}{100}-1\\right) = \\dfrac{N(4N^{2}-1)}{3}",
      ),
      math("S(N) = \\dfrac{N(2N-1)(2N+1)}{3}"),
    ],
  },
]
