import { useState, type ChangeEvent } from "react";
import produitsData from "../data/produits.json";
import "./App.css";
import CartouchePanier from "./CartouchePanier";
import VignetteProduit from "./VignetteProduit";
import type { LigneArticle, Panier } from "./types/panier";
import { range } from "./utils";

function App() {
  // taille de page
  // num Page
  //useState pour gérer ce qui est lié à l'affichage
  const [nbProduitPage, setNbproduitpage] = useState<number>(10);
  const [numPage, setNumPage] = useState<number>(1);
  const [panier, setPanier] = useState<Panier>([]);

  // data recalculées à chaque re-rendering déclenché par un changement de state
  const firstIndexProduit = (numPage - 1) * nbProduitPage;
  const lastIndexProduit = numPage * nbProduitPage;
  const nbPage = Math.ceil(produitsData.length / nbProduitPage);
  //const pages;

  const produitsDisplay = produitsData.slice(
    firstIndexProduit,
    lastIndexProduit
  );

  // log de l'état
  console.log(
    `Display produits page=${numPage} de ${firstIndexProduit} à ${lastIndexProduit}`
  );

  const handleChangeNbproduitPage = (e: ChangeEvent<HTMLSelectElement>) => {
    const newNbproduitPage = Number(e.target.value);
    setNbproduitpage(newNbproduitPage);
    setNumPage(1);
    console.log(
      `Changement du nb de produits par page ${newNbproduitPage} ${nbProduitPage}`
    );
  };

  const handleChangementPage = (numPage: number) => {
    setNumPage(numPage);
  };

  const handleAddProduit = (idProduit: number, quantite: number) => {
    // NE PAS FAIRE : modifier sur place un object ou array
    setPanier((panier) => [
      ...panier,
      { idProduit: idProduit, quantite: quantite },
    ]);
  };

  const handleRemoveProduit = (idProduitToRemove: number) => {
    setPanier((panier) =>
      panier.filter(({ idProduit }) => idProduit != idProduitToRemove)
    );
  };

  return (
    <div>
      <div className="entete">
        <a href="https://www.leclercdrive.fr" target="_blank">
          <img
            src="https://www.leclercdrive.fr/_res/release/_imgLoc/fr-FR/icone-drive-orange.svg"
            className="logo"
            alt="Courses E.Leclerc"
          />
          <p>COURSES</p>
        </a>
        <div className="panier">
          Panier: Nb:{panier.length}{" "}
          {panier.map((ligne: LigneArticle) => (
            <div>
              ({ligne.idProduit},{ligne.quantite})
            </div>
          ))}
        </div>
        <CartouchePanier
          panier={panier}
          handleRemoveProduit={handleRemoveProduit}
        />
      </div>
      <div className="taillePage">
        <select value={nbProduitPage} onChange={handleChangeNbproduitPage}>
          <option value={10}>10</option>
          <option value={25}>25</option>
          <option value={50}>50</option>
        </select>
      </div>
      <div className="navigation">
        Numero de page: {numPage}
        Naviguer:
        <div className="choix">
          {range(nbPage, 1).map((numPage) => (
            <button
              onClick={() => handleChangementPage(numPage)}
              key={`page_${numPage}`}
            >
              {numPage}
            </button>
          ))}
        </div>
      </div>
      <div className="listeProduit">
        {produitsDisplay.map((p, index) => (
          <VignetteProduit
            key={`vgntprod${index}`}
            produit={p}
            handlAddProduit={handleAddProduit}
            handleRemoveProduit={handleRemoveProduit}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
