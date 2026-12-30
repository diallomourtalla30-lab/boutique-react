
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
import { useState } from "react";
import { Entete } from "./components/Entete.tsx";
import { Catalogue } from "./components/Catalogue.tsx";
import { Panier } from "./components/Panier.tsx";
import { catalogue } from "./catalogue.ts";
import { ajouterAuPanier, nombreArticles, retirerDuPanier } from "./panier.ts";
import type { LignePanier, Produit } from "./types.ts";

function App() {
  const [panier, setPanier] = useState<LignePanier[]>([]);

  function ajouter(produit: Produit): void {
    setPanier(ajouterAuPanier(panier, produit));
  }

  function retirer(idProduit: number): void {
    setPanier(retirerDuPanier(panier, idProduit));
  }

  return (
    <>
      <Entete nombreArticles={nombreArticles(panier)} />
      <main className="page">
        <section>
          <Catalogue produits={catalogue} onAjouter={ajouter} />
        </section>
        <Panier lignes={panier} onRetirer={retirer} />
      </main>
    </>
  );
}

export default App;