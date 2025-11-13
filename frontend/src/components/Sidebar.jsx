import React from "react";
import { Link } from "react-router-dom";

function Sidebar() {
  const sidebarStyle = {
    width: "250px",
    background: "#f0f2f5",
    padding: "20px",
    height: "100vh",
    boxSizing: "border-box",
  };

  const sectionStyle = {
    marginBottom: "20px",
  };

  const linkStyle = {
    display: "block",
    margin: "5px 0",
    textDecoration: "none",
    color: "#333",
  };

  return (
    <div style={sidebarStyle}>
      <h2>ERP Menu</h2>

      <div style={sectionStyle}>
        <h3>Général</h3>
        <Link to="/dashboard" style={linkStyle}>Dashboard</Link>
        <Link to="/reports" style={linkStyle}>Rapports & Statistiques</Link>
      </div>

      <div style={sectionStyle}>
        <h3>Ventes</h3>
        <Link to="/sales/quotes" style={linkStyle}>Devis</Link>
        <Link to="/sales/invoices" style={linkStyle}>Factures</Link>
        <Link to="/sales/delivery-notes" style={linkStyle}>Bons de livraison</Link>
        <Link to="/sales/customer-orders" style={linkStyle}>Commande client</Link>
        <Link to="/sales/stock-out" style={linkStyle}>Bon de sortie</Link>
        <Link to="/sales/credit-notes" style={linkStyle}>Avoir</Link>
      </div>

      <div style={sectionStyle}>
        <h3>Achats</h3>
        <Link to="/purchases/supplier-orders" style={linkStyle}>Commande fournisseur</Link>
        <Link to="/purchases/invoices" style={linkStyle}>Facture d'achat</Link>
        <Link to="/purchases/receipts" style={linkStyle}>Bon de réception</Link>
        <Link to="/purchases/credit-notes" style={linkStyle}>Avoir fournisseur</Link>
        <Link to="/purchases/payments" style={linkStyle}>Paiements</Link>
      </div>

      <div style={sectionStyle}>
        <h3>Trésorerie</h3>
        <Link to="/cash/overview" style={linkStyle}>Aperçu</Link>
        <Link to="/cash/accounts" style={linkStyle}>Comptes</Link>
        <Link to="/cash/transactions" style={linkStyle}>Transactions</Link>
        <Link to="/cash/cheques" style={linkStyle}>Chèques & Traites</Link>
      </div>

      <div style={sectionStyle}>
        <h3>Clients & Fournisseurs</h3>
        <Link to="/clients" style={linkStyle}>Clients</Link>
        <Link to="/suppliers" style={linkStyle}>Fournisseurs</Link>
      </div>

      <div style={sectionStyle}>
        <h3>Produits & Stock</h3>
        <Link to="/products" style={linkStyle}>Produits & Services</Link>
        <Link to="/stock/inventory" style={linkStyle}>Inventaire</Link>
        <Link to="/stock/movements" style={linkStyle}>Mouvements de stock</Link>
        <Link to="/stock/in" style={linkStyle}>Bon d'entrée</Link>
        <Link to="/stock/out" style={linkStyle}>Bon de retrait</Link>
        <Link to="/stock/transfer" style={linkStyle}>Bon de transfert</Link>
        <Link to="/stock/others" style={linkStyle}>Autres</Link>
      </div>

      <div style={sectionStyle}>
        <h3>Paramètres</h3>
        <Link to="/settings/profile" style={linkStyle}>Profil</Link>
        <Link to="/settings/company" style={linkStyle}>Entreprise</Link>
        <Link to="/settings/subscription" style={linkStyle}>Abonnement</Link>
        <Link to="/settings/users" style={linkStyle}>Gestion des utilisateurs</Link>
        <Link to="/settings/taxes" style={linkStyle}>Taxes</Link>
        <Link to="/settings/bank-accounts" style={linkStyle}>Comptes bancaires</Link>
        <Link to="/settings/price-lists" style={linkStyle}>Listes de prix</Link>
        <Link to="/settings/categories-brands" style={linkStyle}>Catégories et marques</Link>
        <Link to="/settings/projects" style={linkStyle}>Projets</Link>
        <Link to="/settings/doc-numbering" style={linkStyle}>Numérotation des documents</Link>
        <Link to="/settings/custom-fields" style={linkStyle}>Champs personnalisés</Link>
        <Link to="/settings/stock-rules" style={linkStyle}>Règles de stock</Link>
        <Link to="/settings/warehouses" style={linkStyle}>Entrepôts</Link>
      </div>
    </div>
  );
}

export default Sidebar;
