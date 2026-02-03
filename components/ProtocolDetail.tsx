
import React from 'react';
import { Protocol, Sequence } from '../types';

interface ProtocolDetailProps {
  protocol: Protocol;
  onBack: () => void;
}

const InfoCard: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="bg-slate-800 rounded-lg p-6 shadow-lg">
        <h3 className="text-lg font-semibold text-cyan-400 mb-3 border-b border-slate-700 pb-2">{title}</h3>
        {children}
    </div>
);

const SequenceTable: React.FC<{ sequences: Sequence[] }> = ({ sequences }) => (
    <div className="overflow-x-auto">
        <table className="w-full text-sm text-left text-slate-400">
            <thead className="text-xs text-cyan-400 uppercase bg-slate-700/50">
                <tr>
                    <th scope="col" className="px-6 py-3">Nom</th>
                    <th scope="col" className="px-6 py-3">Plan</th>
                    <th scope="col" className="px-6 py-3">Type</th>
                    <th scope="col" className="px-6 py-3">Paramètres (TR/TE/Thick)</th>
                    <th scope="col" className="px-6 py-3">Détails</th>
                </tr>
            </thead>
            <tbody>
                {sequences.map((seq, index) => (
                    <tr key={index} className="bg-slate-800 border-b border-slate-700 hover:bg-slate-700/50">
                        <th scope="row" className="px-6 py-4 font-medium text-slate-100 whitespace-nowrap">{seq.nom}</th>
                        <td className="px-6 py-4">{seq.plan}</td>
                        <td className="px-6 py-4">{seq.type}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                            {seq.parametres.TR} / {seq.parametres.TE} / {seq.parametres['Epaisseur de coupe']}
                        </td>
                        <td className="px-6 py-4">{seq.details}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
);


const ProtocolDetail: React.FC<ProtocolDetailProps> = ({ protocol, onBack }) => {
  return (
    <div className="animate-fade-in">
      <button
        onClick={onBack}
        className="mb-6 bg-slate-700 hover:bg-cyan-500 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300 flex items-center"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
        </svg>
        Retour à la sélection
      </button>

      <h2 className="text-4xl font-extrabold text-white mb-8 border-b-2 border-cyan-500 pb-4">{protocol.nom}</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <InfoCard title="Indications Cliniques">
            <ul className="list-disc list-inside space-y-2 text-slate-300">
                {protocol.indicationsCliniques.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
        </InfoCard>
         <InfoCard title="Préparation du Patient">
            <ul className="list-disc list-inside space-y-2 text-slate-300">
                {protocol.preparationPatient.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
        </InfoCard>
      </div>

      <div className="mb-8">
        <InfoCard title="Positionnement du Patient">
            <div className="space-y-2 text-slate-300">
                <p><strong>Position :</strong> {protocol.positionnementPatient.position}</p>
                <p><strong>Antenne :</strong> {protocol.positionnementPatient.antenne}</p>
                <p><strong>Centrage :</strong> {protocol.positionnementPatient.centrage}</p>
            </div>
        </InfoCard>
      </div>
      
      <div>
        <h3 className="text-2xl font-bold text-white mb-4">Séquences</h3>
         <div className="bg-slate-800 rounded-lg p-1 shadow-lg overflow-hidden">
            <SequenceTable sequences={protocol.sequences} />
         </div>
      </div>
    </div>
  );
};

export default ProtocolDetail;
