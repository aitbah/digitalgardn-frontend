import { CommandesPage } from "@/pages/commandes/CommandesPage";

/**
 * Definit la route des commandes pour tout utilisateur authentifie
 */
export const commandesRoutes = {
  path: "commandes",
  children: [
    {
      index: true,
      element: <CommandesPage />,
    },
  ],
};
