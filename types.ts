
export interface Sequence {
  nom: string;
  type: string;
  plan: string;
  parametres: {
    TR: string;
    TE: string;
    'Epaisseur de coupe': string;
    'Champ de vision (FOV)': string;
    Matrice: string;
  };
  details: string;
}

export interface Protocol {
  nom: string;
  indicationsCliniques: string[];
  preparationPatient: string[];
  positionnementPatient: {
    position: string;
    antenne: string;
    centrage: string;
  };
  sequences: Sequence[];
}
