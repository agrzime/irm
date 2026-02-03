
import React from 'react';
import BrainIcon from './icons/BrainIcon';
import SpineIcon from './icons/SpineIcon';
import HeadIcon from './icons/HeadIcon';
import ShoulderIcon from './icons/ShoulderIcon';
import KneeIcon from './icons/KneeIcon';
import HeartIcon from './icons/HeartIcon';
import AbdomenIcon from './icons/AbdomenIcon';
import PelvisIcon from './icons/PelvisIcon';
import VascularIcon from './icons/VascularIcon';

interface AnatomySelectorProps {
  onSelect: (regionName: string) => void;
}

const examCategories = [
    {
        category: "Système Nerveux Central (SNC) & Encéphale",
        icon: BrainIcon,
        exams: [
            "IRM cérébrale (ou encéphalique)",
            "IRM des tempes (ou lobes temporaux)",
            "IRM hypophyse (ou sella turcica)",
            "IRM des nerfs crâniens",
            "IRM des amygdales cérébelleuses",
            "IRM des ventricules cérébraux",
            "Angio-IRM cérébrale (ARM)",
        ],
    },
    {
        category: "Rachis et Moelle Épinière",
        icon: SpineIcon,
        exams: [
            "IRM cervicale",
            "IRM dorsale (ou thoracique)",
            "IRM lombaire",
            "IRM du sacrum et du coccyx",
            "IRM de la charnière cervico-occipitale",
            "Myélo-IRM",
        ],
    },
    {
        category: "ORL et Cou",
        icon: HeadIcon,
        exams: [
            "IRM des rochers (ou os temporaux)",
            "IRM des cavités sinusiennes (ou des sinus)",
            "IRM du cavum (ou rhinopharynx)",
            "IRM des glandes salivaires",
            "IRM du cou (ou des parties molles du cou)",
            "IRM du massif facial",
        ],
    },
    {
        category: "Musculo-squelettique (Membre Supérieur)",
        icon: ShoulderIcon,
        exams: [
            "IRM de l'épaule",
            "IRM du coude",
            "IRM du poignet",
            "IRM de la main et des doigts",
            "IRM du bras (humérus)",
        ],
    },
     {
        category: "Musculo-squelettique (Membre Inférieur)",
        icon: KneeIcon,
        exams: [
            "IRM de la hanche",
            "IRM du genou",
            "IRM de la cheville",
            "IRM du pied",
            "IRM de la cuisse (fémur)",
        ],
    },
    {
        category: "Thorax et Médiastin",
        icon: HeartIcon,
        exams: [
            "IRM mammaire",
            "IRM cardiaque (ou IRM myocardique)",
            "IRM du médiastin",
            "Angio-IRM thoracique",
            "IRM pleuro-pulmonaire",
        ],
    },
    {
        category: "Abdomen",
        icon: AbdomenIcon,
        exams: [
            "IRM hépatique (ou du foie)",
            "IRM pancréatique",
            "IRM rénale (ou des surrénales)",
            "Cholangio-IRM (ou CPRM)",
            "Entéro-IRM (intestin grêle)",
        ],
    },
    {
        category: "Pelvis (Bassin)",
        icon: PelvisIcon,
        exams: [
            "IRM pelvienne",
            "IRM gynécologique (utérus, ovaires, endométriose)",
            "IRM prostatique",
            "IRM vésicale (de la vessie)",
            "IRM du périnée ou du plancher pelvien",
            "IRM du rectum",
        ],
    },
    {
        category: "Spécialités & Vasculaire",
        icon: VascularIcon,
        exams: [
            "Angio-IRM des troncs supra-aortiques (TSA)",
            "Angio-IRM aortique",
            "Angio-IRM des artères rénales",
            "Angio-IRM des membres inférieurs",
            "IRM corps entier (Whole-body)",
            "Spectro-IRM",
        ],
    },
];


const AnatomySelector: React.FC<AnatomySelectorProps> = ({ onSelect }) => {
  return (
    <div>
      <h2 className="text-3xl font-bold text-center mb-2 text-slate-100">
        Sélectionner un Examen
      </h2>
      <p className="text-center text-slate-400 mb-10 max-w-3xl mx-auto">
        Choisissez une catégorie puis un examen spécifique pour afficher le protocole IRM détaillé correspondant.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {examCategories.map(({ category, exams, icon: Icon }) => (
          <div key={category} className="bg-slate-800 rounded-lg p-5 shadow-lg flex flex-col ring-1 ring-slate-700">
            <div className="flex items-center mb-4 border-b border-slate-600 pb-3">
              <Icon className="h-6 w-6 mr-3 text-cyan-400 flex-shrink-0" />
              <h3 className="text-lg font-semibold text-cyan-400">
                {category}
              </h3>
            </div>
            <ul className="space-y-1">
              {exams.map((exam) => (
                <li key={exam}>
                  <button
                    onClick={() => onSelect(exam)}
                    className="w-full text-left p-2.5 rounded-md text-slate-300 hover:bg-slate-700/50 hover:text-cyan-300 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 text-sm"
                  >
                    {exam}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AnatomySelector;
