/*
  # Politiques RLS pour la table contrats

  1. Sécurité
    - Activer RLS sur la table contrats
    - Permettre aux utilisateurs de créer des contrats
    - Permettre aux utilisateurs de lire leurs propres contrats
    - Accès complet pour le service role

  2. Politiques
    - Service role : accès complet
    - Consommateurs : peuvent créer et lire leurs contrats
    - Producteurs : peuvent lire les contrats de leurs installations
*/

-- Activer RLS sur la table contrats
ALTER TABLE contrats ENABLE ROW LEVEL SECURITY;

-- 1. Service role peut tout faire
CREATE POLICY "Service role full access contrats"
  ON contrats
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

-- 2. Les consommateurs peuvent créer des contrats
CREATE POLICY "Consommateurs can create contrats"
  ON contrats
  FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM consommateurs c
      WHERE c.id = contrats.consommateur_id
      AND c.user_id = auth.uid()
    )
  );

-- 3. Les consommateurs peuvent lire leurs propres contrats
CREATE POLICY "Consommateurs can read own contrats"
  ON contrats
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM consommateurs c
      WHERE c.id = contrats.consommateur_id
      AND c.user_id = auth.uid()
    )
  );

-- 4. Les producteurs peuvent lire les contrats de leurs installations
CREATE POLICY "Producteurs can read their installation contrats"
  ON contrats
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM installations i
      JOIN producteurs p ON p.id = i.producteur_id
      WHERE i.id = contrats.installation_id
      AND p.user_id = auth.uid()
    )
  );

-- 5. Les consommateurs peuvent mettre à jour leurs contrats
CREATE POLICY "Consommateurs can update own contrats"
  ON contrats
  FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM consommateurs c
      WHERE c.id = contrats.consommateur_id
      AND c.user_id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM consommateurs c
      WHERE c.id = contrats.consommateur_id
      AND c.user_id = auth.uid()
    )
  );

-- 6. Permettre l'insertion pendant le processus d'inscription (anon)
CREATE POLICY "Allow contrats creation during signup"
  ON contrats
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Ajouter des index pour améliorer les performances
CREATE INDEX IF NOT EXISTS idx_contrats_consommateur_id ON contrats(consommateur_id);
CREATE INDEX IF NOT EXISTS idx_contrats_producteur_id ON contrats(producteur_id);
CREATE INDEX IF NOT EXISTS idx_contrats_installation_id ON contrats(installation_id);
CREATE INDEX IF NOT EXISTS idx_contrats_statut ON contrats(statut);