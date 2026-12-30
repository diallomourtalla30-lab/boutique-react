
// import { Entete } from "./components/Entete.tsx";
// import { CarteProduit } from "./components/CarteProduit.tsx";
// import { catalogue } from "./catalogue.ts";

// function App() {
//   return (
//     <>
//       <Entete nombreArticles={0} />
//       <CarteProduit produit={catalogue[0]} />
//     </>
//   );
// }

// export default App;

// import { Entete } from "./components/Entete.tsx";
// import { Catalogue } from "./components/Catalogue.tsx";
// import { catalogue } from "./catalogue.ts";

// function App() {
//   return (
//     <>
//       <Entete nombreArticles={0} />
//       <Catalogue produits={catalogue} />
//     </>
//   );
// }

// export default App;
// import { Entete } from "./components/Entete.tsx";
// import { Catalogue } from "./components/Catalogue.tsx";
// import { catalogue } from "./catalogue.ts";

// function App() {
//   return (
//     <>
//       <Entete nombreArticles={0} />
//       <main className="page">
//         <section>
//           <Catalogue produits={catalogue} />
//         </section>
//         <aside className="panier">
//           <h2>Mon panier</h2>
//         </aside>
//       </main>
//     </>
//   );
// }

// export default App;
// import { useState } from "react";
// import { Entete } from "./components/Entete.tsx";
// import { Catalogue } from "./components/Catalogue.tsx";
// import { catalogue } from "./catalogue.ts";
// import { ajouterAuPanier, nombreArticles } from "./panier.ts";
// import type { LignePanier, Produit } from "./types.ts";

// function App() {
//   const [panier, setPanier] = useState<LignePanier[]>([]);

//   function ajouter(produit: Produit): void {
//     setPanier(ajouterAuPanier(panier, produit));
//   }

//   return (
//     <>
//       <Entete nombreArticles={nombreArticles(panier)} />
//       <main className="page">
//         <section>
//           <Catalogue produits={catalogue} onAjouter={ajouter} />
//         </section>
//         <aside className="panier">
//           <h2>Mon panier</h2>
//         </aside>
//       </main>
//     </>
//   );
// }

// export default App;
// import { useState } from "react";
// import { Entete } from "./components/Entete.tsx";
// import { Catalogue } from "./components/Catalogue.tsx";
// import { Panier } from "./components/Panier.tsx";
// import { catalogue } from "./catalogue.ts";
// import { ajouterAuPanier, nombreArticles, retirerDuPanier } from "./panier.ts";
// import type { LignePanier, Produit } from "./types.ts";

// function App() {
//   const [panier, setPanier] = useState<LignePanier[]>([]);

//   function ajouter(produit: Produit): void {
//     setPanier(ajouterAuPanier(panier, produit));
//   }

//   function retirer(idProduit: number): void {
//     setPanier(retirerDuPanier(panier, idProduit));
//   }

//   return (
//     <>
//       <Entete nombreArticles={nombreArticles(panier)} />
//       <main className="page">
//         <section>
//           <Catalogue produits={catalogue} onAjouter={ajouter} />
//         </section>
//         <Panier lignes={panier} onRetirer={retirer} />
//       </main>
//     </>
//   );
// }

// export default App;
// import { useState } from "react";
// import { Entete } from "./components/Entete.tsx";
// import { Catalogue } from "./components/Catalogue.tsx";
// import { Panier } from "./components/Panier.tsx";
// import { catalogue } from "./catalogue.ts";
// import { ajouterAuPanier, nombreArticles, retirerDuPanier } from "./panier.ts";
// import { estFiltreCategorie, filtrerProduits } from "./outils.ts";
// import type { FiltreCategorie, LignePanier, Produit } from "./types.ts";

// function App() {
//   const [panier, setPanier] = useState<LignePanier[]>([]);
//   const [recherche, setRecherche] = useState("");
//   const [categorie, setCategorie] = useState<FiltreCategorie>("toutes");

//   function ajouter(produit: Produit): void {
//     setPanier(ajouterAuPanier(panier, produit));
//   }

//   function retirer(idProduit: number): void {
//     setPanier(retirerDuPanier(panier, idProduit));
//   }

//   const produitsAffiches = filtrerProduits(catalogue, recherche, categorie);

//   return (
//     <>
//       <Entete nombreArticles={nombreArticles(panier)} />
//       <main className="page">
//         <section>
//           <div className="filtres">
//             <input
//               type="search"
//               placeholder="Rechercher un produit"
//               value={recherche}
//               onChange={(evenement) => setRecherche(evenement.target.value)}
//             />
//             <select
//               value={categorie}
//               onChange={(evenement) => {
//                 if (estFiltreCategorie(evenement.target.value)) {
//                   setCategorie(evenement.target.value);
//                 }
//               }}
//             >
//               <option value="toutes">Toutes les catégories</option>
//               <option value="vetements">Vêtements</option>
//               <option value="chaussures">Chaussures</option>
//               <option value="accessoires">Accessoires</option>
//               <option value="maison">Maison</option>
//             </select>
//           </div>
//           <Catalogue produits={produitsAffiches} onAjouter={ajouter} />
//         </section>
//         <Panier lignes={panier} onRetirer={retirer} />
//       </main>
//     </>
//   );
// }

// export default App;
import { useState } from "react";
import { Entete } from "./components/Entete.tsx";
import { BarreFiltres } from "./components/BarreFiltres.tsx";
import { Catalogue } from "./components/Catalogue.tsx";
import { Panier } from "./components/Panier.tsx";
import { catalogue } from "./catalogue.ts";
import { ajouterAuPanier, nombreArticles, retirerDuPanier } from "./panier.ts";
import { filtrerProduits } from "./outils.ts";
import type { FiltreCategorie, LignePanier, Produit } from "./types.ts";

function App() {
  const [panier, setPanier] = useState<LignePanier[]>([]);
  const [recherche, setRecherche] = useState("");
  const [categorie, setCategorie] = useState<FiltreCategorie>("toutes");

  function ajouter(produit: Produit): void {
    setPanier(ajouterAuPanier(panier, produit));
  }

  function retirer(idProduit: number): void {
    setPanier(retirerDuPanier(panier, idProduit));
  }

  const produitsAffiches = filtrerProduits(catalogue, recherche, categorie);

  return (
    <>
      <Entete nombreArticles={nombreArticles(panier)} />
      <main className="page">
        <section>
          <BarreFiltres
            recherche={recherche}
            categorie={categorie}
            onRechercheChange={setRecherche}
            onCategorieChange={setCategorie}
          />
          <Catalogue produits={produitsAffiches} onAjouter={ajouter} />
        </section>
        <Panier lignes={panier} onRetirer={retirer} />
      </main>
    </>
  );
}

export default App;