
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
import { Entete } from "./components/Entete.tsx";
import { Catalogue } from "./components/Catalogue.tsx";
import { catalogue } from "./catalogue.ts";

function App() {
  return (
    <>
      <Entete nombreArticles={0} />
      <main className="page">
        <section>
          <Catalogue produits={catalogue} />
        </section>
        <aside className="panier">
          <h2>Mon panier</h2>
        </aside>
      </main>
    </>
  );
}

export default App;