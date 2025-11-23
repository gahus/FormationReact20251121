import type { FC } from "react";
import "./CartouchePanier.css";
import type { Panier } from "./types/panier";

type CartouchePanierprops = {
  panier: Panier;
  handleRemoveProduit: (idProduitToRemove: number) => void;
};

/* Composant vignette produit */
const CartouchePanier: FC<CartouchePanierprops> = ({
  panier,
  handleRemoveProduit,
}) => {
  return (
    <div className="cartouchepanier">
      <div>Mon Panier:{panier.length}</div>
      <div>{JSON.stringify(panier)}</div>
      <button onClick={() => handleRemoveProduit(0)}>Vider</button>
    </div>
  );
};

export default CartouchePanier;
