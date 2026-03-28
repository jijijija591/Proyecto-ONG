import { useState } from "react"
import { fade } from 'astro:transitions';

export default function Nav() {
	const [isMenuOpen, setIsMenuOpen] = useState(false);

	return (
		<>
			<section className={`grid grid-cols-7 lg:hidden sm:grid-cols-10 w-full h-full duration-300 ease-in-out fixed z-50 ${isMenuOpen ? 'right-0' : 'right-full '}`} >

				<div className=" col-span-6 sm:col-span-5 h-full p-2.5 bg-seconday-2 flex-col justify-start items-start gap-4 inline-flex overflow-hiddenh">
					<div className="flex justify-between items-center self-stretch">
						<a href="/">
							<img onClick={() => setIsMenuOpen(false)} src="/logos/logo negro.png" alt="logo" className=" w-9 h-10" />
						</a>
						<div className="flex justify-center items-center gap-4">
							<a href="https://www.facebook.com/share/12AhWcB2KFK/">
								<img src="/logos/Facebook.svg" alt="facebook" className=" w-[22px] h-[22px]" />
							</a>
							<a href="https://www.instagram.com/ongmujereducacionespoder/">
								<img src="/logos/Instagram.svg" alt="instagram" className=" w-[22px] h-[22px]" />
							</a>
							<a href="https://www.tiktok.com/@ong.mujeresp">
								<img src="/logos/Tik Tok.svg" alt="tik tok" className=" w-[22px] h-[22px]" />
							</a>
							<a href="https://wa.me/51908915284">
								<img src="/logos/Whatsapp.svg" alt="whatsapp" className=" w-[22px] h-[22px]" />
							</a>
						</div>
					</div>
					<hr className="bg-neutral-950 h-0.5 w-full" />
					<div className="flex flex-col items-start gap-4 flex-[1 0 0] self-stretch h-full">
						<a onClick={() => setIsMenuOpen(false)} href={`/conocenos/`} className="font-sm font-bold self-stretch " >Conócenos</a>
						<a onClick={() => setIsMenuOpen(false)} href={`/que-hacemos/`} className="font-sm font-bold self-stretch ">¿Qué hacemos?</a>
						<a onClick={() => setIsMenuOpen(false)} href={`/testimonios/`} className="font-sm font-bold self-stretch ">Testimonios</a>
						<a onClick={() => setIsMenuOpen(false)} href={`/empleos/`} className="font-sm font-bold self-stretch ">Encuentra un empleo</a>
						<a onClick={() => setIsMenuOpen(false)} href={`/contacto/`} className="font-sm font-bold self-stretch ">Contáctanos</a>
						<a onClick={() => setIsMenuOpen(false)} href="/campus/" className="font-sm font-bold self-stretch text-[#C2185B]">Campus Virtual</a>
					</div>
					<hr className="bg-neutral-950 h-0.5 w-full" />
					<div className="flex flex-col items-start gap-4 flex-[1 0 0] self-stretch">
						<div className='flex items-baseline gap-1 xl:gap-2.5'>
							<p className='font-sm font-bold'>Llámanos</p>
							<div className='flex items-center gap-1'>
								<a href='https://wa.me/51908915284' className='flex p-1 lg:p-1.5 xl:p-2 justify-center items-center gap-2.5 font-xs bg-neutral-950 rounded text-neutral-50'>+51 908 915 284</a>
								<img src='/icons/QR Code.svg' alt='codigo qr' className='w-5 h-5 lg:w-7 lg:h-7 xl:w-9 xl:h-9' />
							</div>
						</div>
						<div className="flex justify-between items-start self-stretch">
							<span className="font-xs font-bold">Términos y condiciones</span>
							<span className="font-xs font-bold">Política de datos</span>
						</div>
						<span className="font-xs text-center self-stretch font-bold">
							Copyright © 2024 Mujer - Educación es Poder
						</span>
					</div>
				</div>

				<div className={`w-full bg-neutral-950 sm:col-span-5 ${isMenuOpen ? 'opacity-35 duration-1000 delay-100' : ' opacity-0 duration-0 delay-0'} `} onClick={() => setIsMenuOpen(false)}></div>
			</section>

			<nav className='w-full bg-neutral-50 flex px-2.5 md:px-10 py-2.5 justify-between items-center self-stretch'>
				<div>
					<button onClick={() => setIsMenuOpen(!isMenuOpen)} className='lg:hidden'>
						<img src='/icons/Menu.svg' alt='logo' className='w-8 h-8 lg:hidden' />
					</button>
				</div>
				<a href='/'>
					<img src='/logos/Logo.png' alt='logo' className='w-8 h-8 lg:w-[72px] lg:h-[72px] xl:w-28 xl:h-[115px]' />
				</a>
				<div className='hidden lg:flex items-center px-2.5 justify-center gap-4 2xl:gap-10 flex-1 font-sm font-bold'>
					<a href='/conocenos/'>Conócenos</a>
					<a href="/que-hacemos/">¿Qué hacemos?</a>
					<a href="/testimonios/">Testimonios</a>
					<a href="/empleos/">Encuentra un empleo</a>
					<a href="/contacto/">Contáctanos</a>
					<a href="/campus/" className="bg-[#C2185B] hover:bg-[#880E4F] text-white px-4 py-1.5 rounded-full transition-colors duration-200 whitespace-nowrap">Campus Virtual</a>
				</div>
				<div className='hidden lg:flex items-center lg:gap-5 xl:gap-3.5 2xl:gap-5'>
					<a href="https://www.facebook.com/share/12AhWcB2KFK/">
						<img src='/logos/Facebook.svg' alt='facebook' className='lg:w-8 lg:h-8 xl:w-10 xl:h-10' />
					</a>
					<a href="https://www.instagram.com/ongmujereducacionespoder/">
						<img src='/logos/Instagram.svg' alt='instagram' className='lg:w-8 lg:h-8 xl:w-10 xl:h-10' />
					</a>
					<a href="https://www.tiktok.com/@ong.mujeresp">
						<img src='/logos/Tik Tok.svg' alt='tik tok' className='lg:w-8 lg:h-8 xl:w-10 xl:h-10' />
					</a>
					<a href="https://wa.me/51908915284">
						<img src='/logos/Whatsapp.svg' alt='whatsapp' className='lg:w-8 lg:h-8 xl:w-10 xl:h-10' />
					</a>
				</div>
			</nav>

		</>
	)
}
