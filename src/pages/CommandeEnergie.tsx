import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';

export const CommandeEnergie = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { installation, consumer } = location.state || {};

  const handleBackToDashboard = () => {
    navigate('/consumer-dashboard');
  };

  if (!installation || !consumer) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold mb-2">Données manquantes</h2>
          <p className="text-gray-600 mb-4">Impossible de charger les informations de commande</p>
          <Button onClick={handleBackToDashboard} className="bg-[#92C55E] text-white">
            Retour au tableau de bord
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="h-[40vh] bg-gradient-to-b from-[#1D4C3C] to-[#92C55E] rounded-b-[320px] flex items-center justify-center relative">
        <div className="text-center">
          <img 
            src={import.meta.env.BASE_URL + "Fichier 1@2x 5 (1).png"}
            alt="Kinjo Logo" 
            className="w-16 h-16 mx-auto mb-4 invert"
          />
          <h1 className="text-4xl font-parkisans font-bold text-white mb-2">Commandez votre énergie</h1>
        </div>
      </div>
      
      <div className="max-w-2xl mx-auto px-4 -mt-8 relative z-10">
        <Card className="p-6 bg-white rounded-2xl shadow-lg">
          <div className="text-center space-y-6">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            
            <h2 className="text-2xl font-semibold text-gray-800">
              Votre sélection a été ajoutée au panier
            </h2>
            
            <div className="bg-green-50 p-4 rounded-lg text-left">
              <h3 className="font-semibold text-green-800 mb-3">Détails de votre commande :</h3>
              <div className="space-y-2 text-sm text-green-700">
                <p><span className="font-medium">Producteur :</span> {installation.producteurs?.contact_prenom} {installation.producteurs?.contact_nom}</p>
                <p><span className="font-medium">Puissance :</span> {installation.puissance} kWc</p>
                <p><span className="font-medium">Tarif :</span> {installation.tarif_base} ct€/kWh</p>
                <p><span className="font-medium">Statut :</span> Ajouté au panier</p>
              </div>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-blue-800 text-sm">
                📋 <strong>Prochaines étapes :</strong><br/>
                Cette page sera développée ultérieurement pour inclure le processus de commande complet.
              </p>
            </div>

            <div className="space-y-3 pt-4">
              <Button
                onClick={handleBackToDashboard}
                className="w-full bg-[#92C55E] text-white rounded-xl h-12 hover:bg-[#83b150]"
              >
                Retour au tableau de bord
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};