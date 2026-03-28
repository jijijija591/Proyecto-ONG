import { useState } from "react";

interface Props {
	image?: string;
	title: string;
	description: string;
	fecha?: Date;
	ubicacion?: string;
	modalidad?: "Presencial" | "Remoto" | "Hibrido";
	tipo?: "Tiempo completo" | "Medio tiempo" | "Practicas" | "Temporal" | "MIxto";
	requirements?: string[];
	mode?: string[];
	onClick?: () => void;
}

export default function CardEmpleo({ image, title, description, fecha, ubicacion, modalidad, tipo, requirements, mode, onClick, }: Props) {
	const [isOpen, setIsOpen] = useState(false);

	const handleShare = async (e: React.MouseEvent) => {
		e.stopPropagation();
		const shareData = {
			title,
			text: description,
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
		<>
			{isOpen && (
				<div
					className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
					onClick={() => setIsOpen(false)}
				/>
			)}
			<section className={`fixed bottom-0 left-0 w-full z-50 transform transition-all duration-300 bg-white p-5 rounded-t-xl flex flex-col items-start self-stretch overflow-auto border-pink-300 border-t-2 h-96 md:hidden  gap-2.5 ${isOpen ? "-translate-y-0" : "translate-y-full"}`} onClick={(e) => e.stopPropagation()}>
				<div className="flexa flex-col items-start self-stretch">
					<h2 className="font-heading3 text-pink-700">{title}</h2>
					<div className="flex items-center gap-4 self-stretch">
						<a href={`https://wa.me/+51908915284?text=Hola estoy interesado/a por el puesto de trabajo de "${title}" aquí está mi información:`} target="_blank" className="flex px-4 py-2.5 flex-col justify-center items-center gap-2.5 bg-seconday-2 rounded">
							Postularme
						</a>
						<button onClick={handleShare} className="flex p-2 flex-col justify-center items-center gap-2.5 bg-seconday-2 rounded-full">
							<img loading="lazy" src="/icons/Share.svg" alt="compartir" width={32} height={32} className="w-4 h-4" />
						</button>
					</div>
				</div>

				<div className="flex flex-col items-center gap-2.5 flex-[0 1 1] self-stretch">
					<div className="flex items-start content-start gap-2 self-stretch flex-wrap underline text-pink-900">
						<p className="font-xs flex items-center gap-1"><img loading="lazy" src="/icons/Location.svg" alt="fecha" width={32} height={32} className=" h-3 w-3 lg:h-4 lg:w-4 2xl:w-6 xl:h-6" />{ubicacion}</p>
						<p className=" font-xs flex items-center gap-1"><img loading="lazy" src="/icons/Casa.svg" alt="fecha" width={32} height={32} className=" h-3 w-3 lg:h-4 lg:w-4 2xl:w-6 xl:h-6" />{modalidad}</p>
						<p className=" font-xs flex items-center gap-1"><img loading="lazy" src="/icons/Time.svg" alt="fecha" width={32} height={32} className=" h-3 w-3 lg:h-4 lg:w-4 2xl:w-6 xl:h-6" />{tipo}</p>
					</div>
					<div className="text-neutral-950 font-xs">
						<p>{description}</p>
						{
							requirements && (
								<>
									<p className=" font-bold mt-4">Requisitos:</p>
									<ul>
										{requirements.map((req, i) => (
											<li className=" list-inside list-disc" key={i}>{req}</li>
										))}
									</ul>
								</>
							)
						}
						{
							mode && (
								<>
									<p className=" font-bold mt-4">Modalidad:</p>
									<ul>
										{mode.map((mode, i) => (
											<li className=" list-inside list-disc" key={i}>{mode}</li>
										))}
									</ul>
								</>
							)
						}
					</div>
				</div>
			</section>

			<div
				onClick={() => {
					if (window.innerWidth < 768) {
						setIsOpen(true);
					} else {
						onClick?.();
					}
				}}
				className="flex items-stretch rounded-xl border-t border-r border-l border-b-8 border-pink-300 w-full box-border lg:gap-2 cursor-pointer duration-200 hover:border-pink-400 hover:border-b-[10px] group">
				<img src={image} loading="lazy" alt="empleo" width={1289} height={720} className="object-cover self-stretch w-20 xl:w-32 rounded-tl-lg rounded-bl-lg" />
				<div className="flex p-2 flex-col justify-center items-start gap-1 flex-1">
					<div className="flex flex-col items-start gap-1 w-full">
						<p className="text-pink-700 group-hover:text-pink-800 font-xs font-bold">{title}</p>
						<p className="w-full text-neutral-950 font-xs overflow-hidden line-clamp-2 xl:line-clamp-3" style={{ overflowWrap: "anywhere" }}>
							{description}
						</p>
						<div className="flex items-center content-center gap-1 lg:gap-2 self-stretch flex-wrap text-pink-900">
							<p className="font-xs flex items-center gap-1 underline"><img loading="lazy" src="/icons/Location.svg" alt="fecha" width={32} height={32} className=" h-3 w-3 lg:h-4 lg:w-4 2xl:w-6 xl:h-6" />{ubicacion}</p>
							<p className=" font-xs flex items-center gap-1 underline"><img loading="lazy" src="/icons/Casa.svg" alt="fecha" width={32} height={32} className=" h-3 w-3 lg:h-4 lg:w-4 2xl:w-6 xl:h-6" />{modalidad}</p>
							<p className=" font-xs flex items-center gap-1 underline"><img loading="lazy" src="/icons/Time.svg" alt="fecha" width={32} height={32} className=" h-3 w-3 lg:h-4 lg:w-4 2xl:w-6 xl:h-6" />{tipo}</p>
							<p className="font-xs flex items-center gap-1  font-bold">Más información</p>
						</div>
					</div>
				</div>
			</div>
		</>
	);
}