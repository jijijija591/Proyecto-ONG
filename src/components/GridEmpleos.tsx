import React, { useState } from 'react';
import CardEmpleo from './CardEmpleo';
import { EmpleoData } from '@/assets/DataEmpleo';

interface Empleo {
  id: number;
  image: string;
  title: string;
  description: string;
  fecha: string;
  ubicacion: string;
  modalidad?: "Presencial" | "Remoto" | "Hibrido";
  tipo?: "Tiempo completo" | "Medio tiempo" | "Practicas" | "Temporal" | "MIxto";
  requirements: string[];
  mode: string[];
}

export default function GridEmpleos() {
  const [selectedJob, setSelectedJob] = useState<Empleo | null>(EmpleoData.length > 0 ? EmpleoData[0] : null);

  const handleShare = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const shareData = {
      title: selectedJob?.title,
      text: selectedJob?.description,
      url: window.location.href,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText("Mira este trabajo que encontré de " + shareData.title + shareData.text + shareData.url);
        alert("Enlace copiado al portapapeles");
      } else {
        alert("Compartir no es soportado en este navegador");
      }
    } catch (error) {
      console.error("Error al compartir:", error);
    }
  };

  return (
    <div className="md:flex md:h-screen gap-2.5 2xl:gap-8 ">
      <div className="md:w-1/2 flex flex-col gap-4 lg:gap-8 overflow-y-auto h-screen">
        {EmpleoData.map((empleo) => (
          <CardEmpleo
            key={empleo.id}
            image={empleo.image}
            title={empleo.title}
            description={empleo.description}
            fecha={new Date(empleo.fecha)}
            ubicacion={empleo.ubicacion}
            modalidad={empleo.modalidad}
            tipo={empleo.tipo}
            requirements={empleo.requirements}
            mode={empleo.mode}
            onClick={() => setSelectedJob(empleo)}
          />
        ))}
      </div>

      <div className="hidden md:flex md:w-1/2 bg-white md:flex-col items-start gap-4 flex-[1 0 0] border-2 border-pink-300 rounded xl:rounded-md overflow-y-auto">
        {selectedJob ? (
          <>
            <img src={selectedJob.image} alt={selectedJob.title} className='w-full h-40 object-cover' />
            <div className='flex flex-col items-start self-stretch md:px-5 2xl:px-8'>
              <h2 className='font-heading3 text-pink-700 md:mb-2'>{selectedJob.title}</h2>
              <div className=' flex items-center gap-4 self-stretch'>
                <a href={`https://wa.me/+51908915284?text=Hola estoy interesado/a por el puesto de trabajo de "${selectedJob.title}" aquí está mi información:`} target='_blank' className=' flex px-4 py-2.5 flex-col justify-center items-center gap-2.5 font-xs font-bold bg-seconday-2 rounded'>
                  Postularme
                </a>
                <div onClick={handleShare} className='flex p-2 lg:p-2.5 flex-col justify-center items-center gap-2.5 bg-seconday-2 rounded-full'>
                  <img src='/icons/Share.svg' alt='compartir' width={32} height={32} className='w-4 h-4' />
                </div>
              </div>
            </div>
            <div className='flex flex-col items-start gap-2.5 flex-[1 s0 0] self-stretch md:px-5 2xl:px-8 pb-6'>
              <div className="flex items-start content-start gap-2 self-stretch flex-wrap text-pink-900 underline">
                <p className="font-xs flex items-center gap-1"><img src="/icons/Location.svg" alt="fecha" width={32} height={32} className="h-6 w-6" />{selectedJob.ubicacion}</p>
                <p className=" font-xs flex items-center gap-1"><img src="/icons/Casa.svg" alt="fecha" width={32} height={32} className="h-6 w-6" />{selectedJob.modalidad}</p>
                <p className=" font-xs flex items-center gap-1"><img src="/icons/Time.svg" alt="fecha" width={32} height={32} className="h-6 w-6" />{selectedJob.tipo}</p>
              </div>
              <p className='font-xs'>{selectedJob.description}</p>
              {
                selectedJob.requirements && (
                  <>
                    <p className='font-bold mt-4 font-xs'>Requisitos:</p>
                    <ul>
                      {selectedJob.requirements.map((req, i) => (
                        <li className='list-inside list-disc font-xs' key={i}>{req}</li>
                      ))}
                    </ul>
                  </>
                )
              }
              {
                selectedJob.mode && (
                  <>
                    <p className='font-bold mt-4 font-xs'>Modalidad:</p>
                    <ul>
                      {selectedJob.mode.map((mode, i) => (
                        <li className='list-inside list-disc font-xs' key={i}>{mode}</li>
                      ))}
                    </ul>
                  </>
                )
              }
            </div>
          </>
        ) : (
          <p>Selecciona un empleo</p>
        )}
      </div>
    </div>
  );
}